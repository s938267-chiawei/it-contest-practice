<?php
/**
 * 資訊科技競賽練習 — 後端 API
 * 第一次被呼叫時會自動建立資料庫 data/oj.sqlite、匯入題庫 data/problems.json，
 * 並建立預設教師帳號 teacher / teacher123（登入後請立即修改密碼）。
 */
declare(strict_types=1);
error_reporting(E_ALL);
ini_set('display_errors', '0');

const DB_FILE = __DIR__ . '/data/oj.sqlite';
const PROBLEMS_FILE = __DIR__ . '/data/problems.json';
const DEFAULT_TEACHER = ['teacher', 'teacher123', '許老師'];

session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'httponly' => true, 'samesite' => 'Lax']);
session_name('BBOJSESS');
session_start();
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function out($data = null): void { echo json_encode(['ok' => true, 'data' => $data], JSON_UNESCAPED_UNICODE); exit; }
function fail(string $msg, int $code = 400): void { http_response_code($code); echo json_encode(['ok' => false, 'error' => $msg], JSON_UNESCAPED_UNICODE); exit; }
set_exception_handler(function ($e) { error_log((string)$e); fail('伺服器錯誤：' . $e->getMessage(), 500); });

function db(): PDO {
    static $pdo = null;
    if ($pdo) return $pdo;
    $new = !file_exists(DB_FILE);
    if (!is_dir(dirname(DB_FILE))) mkdir(dirname(DB_FILE), 0775, true);
    if (!is_writable(dirname(DB_FILE))) fail('data 資料夾沒有寫入權限，請將 data 資料夾權限設為可寫入（例如 chmod 775 或 777）。', 500);
    $pdo = new PDO('sqlite:' . DB_FILE, null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
    $pdo->exec('PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000;');
    $pdo->exec("
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL,
        name TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('teacher','student')), class_name TEXT NOT NULL DEFAULT '',
        must_change INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')));
      CREATE TABLE IF NOT EXISTS problems (
        id INTEGER PRIMARY KEY AUTOINCREMENT, level INTEGER NOT NULL, sort INTEGER NOT NULL DEFAULT 1, title TEXT NOT NULL,
        tag TEXT NOT NULL DEFAULT '', description TEXT NOT NULL DEFAULT '', input_desc TEXT NOT NULL DEFAULT '',
        output_desc TEXT NOT NULL DEFAULT '', hint TEXT NOT NULL DEFAULT '', tests TEXT NOT NULL DEFAULT '[]',
        created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')));
      CREATE TABLE IF NOT EXISTS settings (k TEXT PRIMARY KEY, v TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS solution_views (
        id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        problem_id INTEGER NOT NULL REFERENCES problems(id) ON DELETE CASCADE, created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')));
      CREATE TABLE IF NOT EXISTS submissions (
        id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        problem_id INTEGER NOT NULL REFERENCES problems(id) ON DELETE CASCADE, workspace TEXT, code TEXT,
        passed INTEGER NOT NULL, total INTEGER NOT NULL, status TEXT NOT NULL, blocks INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')));
      CREATE INDEX IF NOT EXISTS idx_sub_user ON submissions(user_id, created_at);
      CREATE INDEX IF NOT EXISTS idx_sub_prob ON submissions(problem_id);
      CREATE TABLE IF NOT EXISTS drafts (
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, problem_id INTEGER NOT NULL REFERENCES problems(id) ON DELETE CASCADE,
        workspace TEXT, updated_at TEXT NOT NULL DEFAULT (datetime('now','localtime')), PRIMARY KEY(user_id, problem_id));
      CREATE TABLE IF NOT EXISTS concept_progress (
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, concept TEXT NOT NULL,
        attempts INTEGER NOT NULL DEFAULT 0, passed INTEGER NOT NULL DEFAULT 0, used_answer INTEGER NOT NULL DEFAULT 0,
        first_pass_at TEXT, updated_at TEXT NOT NULL DEFAULT (datetime('now','localtime')), PRIMARY KEY(user_id, concept));
    ");
    // 舊版資料庫升級：補上新欄位
    $cols = array_column($pdo->query('PRAGMA table_info(problems)')->fetchAll(), 'name');
    foreach (['loose' => "INTEGER NOT NULL DEFAULT 0", 'solution' => "TEXT NOT NULL DEFAULT ''", 'src' => "INTEGER"] as $c => $def) {
        if (!in_array($c, $cols, true)) $pdo->exec("ALTER TABLE problems ADD COLUMN $c $def");
    }
    if ($new) {
        [$u, $p, $n] = DEFAULT_TEACHER;
        $pdo->prepare('INSERT INTO users(username,password_hash,name,role,must_change) VALUES(?,?,?,?,1)')
            ->execute([$u, password_hash($p, PASSWORD_DEFAULT), $n, 'teacher']);
        if (file_exists(PROBLEMS_FILE)) {
            $list = json_decode((string)file_get_contents(PROBLEMS_FILE), true) ?: [];
            foreach ($list as $q) insert_default_problem($pdo, $q, true);
        }
    }
    return $pdo;
}

function insert_default_problem(PDO $pdo, array $q, bool $keepId): void {
    $pdo->prepare('INSERT INTO problems(id,level,sort,title,tag,description,input_desc,output_desc,hint,tests,loose,solution,src) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)')
        ->execute([$keepId ? $q['id'] : null, $q['level'], $q['sort'], $q['title'], $q['tag'] ?? '', $q['description'], $q['input_desc'], $q['output_desc'],
                   $q['hint'] ?? '', json_encode($q['tests'], JSON_UNESCAPED_UNICODE), !empty($q['loose']) ? 1 : 0, $q['solution'] ?? '', $q['src'] ?? null]);
}
function setting(string $k, string $def): string {
    $st = db()->prepare('SELECT v FROM settings WHERE k=?'); $st->execute([$k]); $r = $st->fetch(); return $r ? $r['v'] : $def;
}
function body(): array { static $b = null; if ($b === null) { $b = json_decode((string)file_get_contents('php://input'), true) ?: []; } return $b; }
function arg(string $k, $def = null) { $b = body(); return $b[$k] ?? $def; }
function pubUser(array $u): array {
    return ['id' => (int)$u['id'], 'username' => $u['username'], 'name' => $u['name'], 'role' => $u['role'],
            'class_name' => $u['class_name'], 'created_at' => $u['created_at'], 'must_change' => (bool)$u['must_change']];
}
function current_user(): ?array {
    if (empty($_SESSION['uid'])) return null;
    $st = db()->prepare('SELECT * FROM users WHERE id=?'); $st->execute([$_SESSION['uid']]);
    return $st->fetch() ?: null;
}
function need_user(): array { $u = current_user(); if (!$u) fail('請先登入', 401); return $u; }
function need_teacher(): array { $u = need_user(); if ($u['role'] !== 'teacher') fail('權限不足', 403); return $u; }
function problemRow(array $r, bool $guest = false): array {
    $tests = json_decode($r['tests'], true) ?: [];
    if ($guest) $tests = array_values(array_filter($tests, fn($t) => !empty($t['sample'])));
    return ['id' => (int)$r['id'], 'level' => (int)$r['level'], 'sort' => (int)$r['sort'], 'title' => $r['title'], 'tag' => $r['tag'],
            'description' => $r['description'], 'input_desc' => $r['input_desc'], 'output_desc' => $r['output_desc'],
            'hint' => $r['hint'], 'loose' => (bool)$r['loose'], 'has_solution' => $r['solution'] !== '', 'tests' => $tests];
}
function conceptRow(array $r): array {
    return ['user_id' => (int)$r['user_id'], 'concept' => $r['concept'], 'attempts' => (int)$r['attempts'], 'passed' => (bool)$r['passed'],
        'used_answer' => (bool)$r['used_answer'], 'first_pass_at' => $r['first_pass_at'], 'updated_at' => $r['updated_at']];
}
function subRow(array $r): array {
    foreach (['id', 'user_id', 'problem_id', 'passed', 'total', 'blocks'] as $k) if (isset($r[$k])) $r[$k] = (int)$r[$k];
    return $r;
}
function create_student(PDO $pdo, array $r, int $i, array &$errors): bool {
    $un = trim((string)($r['username'] ?? '')); $pw = (string)($r['password'] ?? '');
    $name = trim((string)($r['name'] ?? '')) ?: $un; $cls = trim((string)($r['class_name'] ?? ''));
    if (!preg_match('/^[A-Za-z0-9_.\-]{2,30}$/', $un)) { $errors[] = "第 {$i} 筆：帳號「{$un}」格式不正確（限英文、數字、_ . -，2～30 字）"; return false; }
    if (mb_strlen($pw) < 4) { $errors[] = "第 {$i} 筆：{$un} 的密碼至少 4 個字元"; return false; }
    $st = $pdo->prepare('SELECT 1 FROM users WHERE username=?'); $st->execute([$un]);
    if ($st->fetch()) { $errors[] = "第 {$i} 筆：帳號 {$un} 已存在"; return false; }
    $pdo->prepare('INSERT INTO users(username,password_hash,name,role,class_name) VALUES(?,?,?,?,?)')
        ->execute([$un, password_hash($pw, PASSWORD_DEFAULT), mb_substr($name, 0, 50), 'student', mb_substr($cls, 0, 50)]);
    return true;
}

$action = $_GET['action'] ?? '';
if ($action === 'ping') out(['app' => 'bboj', 'version' => 1]);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail('請使用 POST', 405);
$pdo = db();

switch ($action) {
case 'me':
    $u = current_user(); out($u ? pubUser($u) : null);

case 'login':
    $st = $pdo->prepare('SELECT * FROM users WHERE username=?'); $st->execute([trim((string)arg('username', ''))]);
    $u = $st->fetch();
    if (!$u || !password_verify((string)arg('password', ''), $u['password_hash'])) { usleep(300000); fail('帳號或密碼錯誤'); }
    session_regenerate_id(true); $_SESSION['uid'] = (int)$u['id'];
    out(pubUser($u));

case 'logout':
    $_SESSION = []; session_destroy(); out();

case 'change_password':
    $u = need_user();
    if (!password_verify((string)arg('old_password', ''), $u['password_hash'])) fail('舊密碼不正確');
    $np = (string)arg('new_password', '');
    if (mb_strlen($np) < 4) fail('新密碼至少 4 個字元');
    $pdo->prepare('UPDATE users SET password_hash=?, must_change=0 WHERE id=?')->execute([password_hash($np, PASSWORD_DEFAULT), $u['id']]);
    out();

case 'problems':
    $guest = current_user() === null; // 未登入也能瀏覽題目，但只提供範例測資
    out(array_map(fn($r) => problemRow($r, $guest), $pdo->query('SELECT * FROM problems ORDER BY level, sort, id')->fetchAll()));

case 'problems_import_defaults':
    need_teacher();
    $list = file_exists(PROBLEMS_FILE) ? (json_decode((string)file_get_contents(PROBLEMS_FILE), true) ?: []) : [];
    $added = 0; $sols = 0;
    $pdo->beginTransaction();
    foreach ($list as $q) {
        $st = $pdo->prepare('SELECT id, solution FROM problems WHERE title=?'); $st->execute([$q['title']]); $ex = $st->fetch();
        if (!$ex) { insert_default_problem($pdo, $q, false); $added++; }
        elseif ($ex['solution'] === '' && !empty($q['solution'])) { $pdo->prepare('UPDATE problems SET solution=? WHERE id=?')->execute([$q['solution'], $ex['id']]); $sols++; }
    }
    $pdo->commit();
    out(['added' => $added, 'solutions' => $sols]);

case 'solution_get':
    $u = need_user(); $pid = (int)arg('problem_id');
    $st = $pdo->prepare('SELECT solution FROM problems WHERE id=?'); $st->execute([$pid]); $r = $st->fetch();
    if (!$r || $r['solution'] === '') fail('這一題沒有解答');
    if ($u['role'] !== 'teacher') {
        $mode = setting('solution_mode', 'always');
        if ($mode === 'off') fail('老師目前沒有開放一鍵解答');
        if ($mode === 'after_ac') {
            $st = $pdo->prepare("SELECT 1 FROM submissions WHERE user_id=? AND problem_id=? AND status='AC' LIMIT 1"); $st->execute([$u['id'], $pid]);
            if (!$st->fetch()) fail('通過這一題之後才能看解答');
        }
        $pdo->prepare('INSERT INTO solution_views(user_id,problem_id) VALUES(?,?)')->execute([$u['id'], $pid]);
    }
    out($r['solution']);

case 'solution_save':
    need_teacher();
    $sol = (string)arg('solution', ''); if (strlen($sol) > 2000000) fail('積木內容太大');
    $pdo->prepare('UPDATE problems SET solution=? WHERE id=?')->execute([$sol, (int)arg('problem_id')]); out();

case 'solution_views':
    need_teacher();
    $st = $pdo->prepare('SELECT problem_id, created_at FROM solution_views WHERE user_id=? ORDER BY id DESC');
    $st->execute([(int)arg('user_id')]);
    out(array_map(fn($r) => ['problem_id' => (int)$r['problem_id'], 'created_at' => $r['created_at']], $st->fetchAll()));

case 'settings_get':
    out(['solution_mode' => setting('solution_mode', 'always')]);

case 'settings_save':
    need_teacher();
    $m = (string)arg('solution_mode', 'off'); if (!in_array($m, ['off', 'after_ac', 'always'], true)) fail('設定值不正確');
    $pdo->prepare('INSERT INTO settings(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v')->execute(['solution_mode', $m]);
    out();

case 'problem_save':
    need_teacher();
    $title = trim((string)arg('title', '')); if ($title === '') fail('請輸入題目名稱');
    $level = max(1, min(5, (int)arg('level', 1)));
    $tests = arg('tests', []); if (!is_array($tests) || !$tests) fail('至少需要一組測試資料');
    $clean = array_map(fn($t) => ['in' => (string)($t['in'] ?? ''), 'out' => (string)($t['out'] ?? ''), 'sample' => !empty($t['sample'])], $tests);
    $vals = [$level, (int)arg('sort', 1), $title, arg('tag') === 'contest' ? 'contest' : '', (string)arg('description', ''), (string)arg('input_desc', ''),
             (string)arg('output_desc', ''), (string)arg('hint', ''), json_encode(array_values($clean), JSON_UNESCAPED_UNICODE), arg('loose') ? 1 : 0];
    $id = (int)arg('id', 0);
    if ($id) {
        $vals[] = $id;
        $pdo->prepare('UPDATE problems SET level=?,sort=?,title=?,tag=?,description=?,input_desc=?,output_desc=?,hint=?,tests=?,loose=? WHERE id=?')->execute($vals);
    } else {
        $pdo->prepare('INSERT INTO problems(level,sort,title,tag,description,input_desc,output_desc,hint,tests,loose) VALUES(?,?,?,?,?,?,?,?,?,?)')->execute($vals);
        $id = (int)$pdo->lastInsertId();
    }
    out(['id' => $id]);

case 'problem_delete':
    need_teacher();
    $pdo->prepare('DELETE FROM problems WHERE id=?')->execute([(int)arg('id')]); out();

case 'draft_get':
    $u = need_user();
    $st = $pdo->prepare('SELECT workspace FROM drafts WHERE user_id=? AND problem_id=?'); $st->execute([$u['id'], (int)arg('problem_id')]);
    $r = $st->fetch(); out($r ? $r['workspace'] : null);

case 'draft_save':
    $u = need_user();
    $ws = (string)arg('workspace', ''); if (strlen($ws) > 2000000) fail('積木內容太大');
    $pdo->prepare("INSERT INTO drafts(user_id,problem_id,workspace,updated_at) VALUES(?,?,?,datetime('now','localtime'))
                   ON CONFLICT(user_id,problem_id) DO UPDATE SET workspace=excluded.workspace, updated_at=excluded.updated_at")
        ->execute([$u['id'], (int)arg('problem_id'), $ws]);
    out();

case 'submit':
    $u = need_user();
    $pid = (int)arg('problem_id');
    $st = $pdo->prepare('SELECT 1 FROM problems WHERE id=?'); $st->execute([$pid]); if (!$st->fetch()) fail('找不到題目');
    $status = (string)arg('status', 'WA'); if (!in_array($status, ['AC', 'WA', 'TLE', 'RE'], true)) $status = 'WA';
    $ws = (string)arg('workspace', ''); $code = (string)arg('code', '');
    if (strlen($ws) > 2000000 || strlen($code) > 500000) fail('程式內容太大');
    $pdo->prepare('INSERT INTO submissions(user_id,problem_id,workspace,code,passed,total,status,blocks) VALUES(?,?,?,?,?,?,?,?)')
        ->execute([$u['id'], $pid, $ws, $code, (int)arg('passed', 0), (int)arg('total', 0), $status, (int)arg('blocks', 0)]);
    out(['id' => (int)$pdo->lastInsertId()]);

case 'submissions':
    $u = need_user();
    $uid = ($u['role'] === 'teacher' && arg('user_id')) ? (int)arg('user_id') : (int)$u['id'];
    $st = $pdo->prepare('SELECT id,user_id,problem_id,passed,total,status,blocks,created_at FROM submissions WHERE user_id=? ORDER BY created_at DESC, id DESC');
    $st->execute([$uid]); out(array_map('subRow', $st->fetchAll()));

case 'submission_get':
    $u = need_user();
    $st = $pdo->prepare('SELECT * FROM submissions WHERE id=?'); $st->execute([(int)arg('id')]); $s = $st->fetch();
    if (!$s || ($u['role'] !== 'teacher' && (int)$s['user_id'] !== (int)$u['id'])) fail('找不到紀錄', 404);
    out(subRow($s));

case 'concept_progress':
    $u = need_user();
    $uid = ($u['role'] === 'teacher' && arg('user_id')) ? (int)arg('user_id') : (int)$u['id'];
    $st = $pdo->prepare('SELECT * FROM concept_progress WHERE user_id=?'); $st->execute([$uid]);
    out(array_map('conceptRow', $st->fetchAll()));

case 'concept_record':
    $u = need_user();
    $c = (string)arg('concept', ''); if (!preg_match('/^[a-z]{1,20}$/', $c)) fail('概念代碼不正確');
    $check = arg('kind') === 'check'; $pass = $check && arg('passed') ? 1 : 0;
    $pdo->prepare("INSERT INTO concept_progress(user_id,concept,attempts,passed,used_answer,first_pass_at,updated_at) VALUES(?,?,?,?,?,CASE WHEN ? THEN datetime('now','localtime') END,datetime('now','localtime'))
      ON CONFLICT(user_id,concept) DO UPDATE SET attempts=attempts+excluded.attempts, passed=MAX(passed,excluded.passed), used_answer=MAX(used_answer,excluded.used_answer),
      first_pass_at=COALESCE(first_pass_at,excluded.first_pass_at), updated_at=excluded.updated_at")
        ->execute([$u['id'], $c, $check ? 1 : 0, $pass, arg('kind') === 'answer' ? 1 : 0, $pass]);
    out();

case 'concept_summary':
    need_teacher();
    out(array_map('conceptRow', $pdo->query("SELECT c.* FROM concept_progress c JOIN users u ON u.id=c.user_id WHERE u.role='student'")->fetchAll()));

case 'summary':
    need_teacher();
    $students = array_map('pubUser', $pdo->query("SELECT * FROM users WHERE role='student'")->fetchAll());
    $rows = array_map('subRow', $pdo->query("SELECT s.id,s.user_id,s.problem_id,s.passed,s.total,s.status,s.blocks,s.created_at FROM submissions s JOIN users u ON u.id=s.user_id WHERE u.role='student'")->fetchAll());
    out(['students' => $students, 'rows' => $rows]);

case 'students':
    need_teacher();
    out(array_map('pubUser', $pdo->query("SELECT * FROM users WHERE role='student' ORDER BY class_name, username")->fetchAll()));

case 'students_create':
    need_teacher();
    $rows = arg('rows', []); if (!is_array($rows)) fail('資料格式錯誤');
    if (count($rows) > 500) fail('一次最多匯入 500 筆');
    $errors = []; $n = 0;
    $pdo->beginTransaction();
    foreach (array_values($rows) as $i => $r) if (is_array($r) && create_student($pdo, $r, $i + 1, $errors)) $n++;
    $pdo->commit();
    out(['created' => $n, 'errors' => $errors]);

case 'student_update':
    need_teacher();
    $id = (int)arg('id');
    $st = $pdo->prepare("SELECT * FROM users WHERE id=? AND role='student'"); $st->execute([$id]); if (!$st->fetch()) fail('找不到學生');
    if (arg('name') !== null) $pdo->prepare('UPDATE users SET name=? WHERE id=?')->execute([mb_substr(trim((string)arg('name')), 0, 50), $id]);
    if (arg('class_name') !== null) $pdo->prepare('UPDATE users SET class_name=? WHERE id=?')->execute([mb_substr(trim((string)arg('class_name')), 0, 50), $id]);
    $pw = (string)arg('password', '');
    if ($pw !== '') { if (mb_strlen($pw) < 4) fail('密碼至少 4 個字元'); $pdo->prepare('UPDATE users SET password_hash=? WHERE id=?')->execute([password_hash($pw, PASSWORD_DEFAULT), $id]); }
    out();

case 'student_delete':
    need_teacher();
    $pdo->prepare("DELETE FROM users WHERE id=? AND role='student'")->execute([(int)arg('id')]); out();

default:
    fail('未知的操作', 404);
}
