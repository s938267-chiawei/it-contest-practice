import sys, json, time, os
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8099/'
ALL = '--all' in sys.argv
SHOT = '/tmp/shots2/'; os.makedirs(SHOT, exist_ok=True)
errors = []
res = {}

def login(page, u, pw):
    page.goto(BASE + '#login'); page.wait_for_selector('#lf')
    page.fill('#lu', u); page.fill('#lp', pw); page.click('#lf button'); time.sleep(0.8)

def logout(page):
    page.click('text=登出'); time.sleep(0.6)

def pid(page, title):
    return page.evaluate("t=>PROBLEMS.find(p=>p.title===t).id", title)

def confirm_modal(page):
    page.wait_for_selector('.modal'); page.locator('.modal .mf button').last.click(); time.sleep(0.2)

def solve_with_solution(page, i):
    page.goto(BASE + f'#problem-{i}'); page.wait_for_selector('#bSol', timeout=15000)
    page.click('#bSol'); confirm_modal(page); time.sleep(0.3)
    page.click('#bSubmit'); page.wait_for_selector('#tab-result .res-head', timeout=60000)
    return page.inner_text('#tab-result .res-head').replace('\n', ' ')

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    page = b.new_context(viewport={'width': 1366, 'height': 820}).new_page()
    page.on('console', lambda m: m.type == 'error' and 'ERR_FAILED' not in m.text and errors.append(m.text))
    page.on('pageerror', lambda e: errors.append('PAGEERR ' + str(e)))
    page.route('**fonts.googleapis.com**', lambda r: r.abort())

    # 訪客
    page.goto(BASE); page.wait_for_selector('.pcard'); time.sleep(0.3)
    res['guest_title'] = page.title()
    res['guest_cards'] = page.locator('.pcard').count()
    page.screenshot(path=SHOT + '01_guest_list.png')
    i = pid(page, '王牌教練')
    page.goto(BASE + f'#problem-{i}'); time.sleep(0.6)
    res['guest_has_blockly'] = page.locator('.blocklyMainBackground').count()
    res['guest_tests_visible'] = page.evaluate("t=>PROBLEMS.find(p=>p.title===t).tests.length", '王牌教練')
    page.screenshot(path=SHOT + '02_guest_problem.png')
    page.locator('.right button:has-text("登入")').click(); page.wait_for_selector('#lf')
    # 教師：設定與一鍵解答
    page.fill('#lu', 'teacher'); page.fill('#lp', 'teacher123'); page.click('#lf button'); time.sleep(1)
    res['return_to'] = page.evaluate('location.hash')
    if ALL:
        n = page.evaluate('PROBLEMS.length'); bad = []
        for k in range(1, n + 1):
            r = solve_with_solution(page, k)
            if '全部通過' not in r: bad.append((k, r))
        res['all_solutions'] = f'{n - len(bad)}/{n} AC'; res['bad'] = bad
    else:
        for t in ['王牌教練', '熱浪區間', '闖關遊戲', '圓柱體積計算', '字串反轉']:
            res['sol_' + t] = solve_with_solution(page, pid(page, t))
    page.screenshot(path=SHOT + '03_teacher_solution.png')
    page.goto(BASE + '#settings'); page.wait_for_selector('#saveSolm')
    page.check('input[value=after_ac]'); page.click('#saveSolm'); time.sleep(0.4)
    page.screenshot(path=SHOT + '04_settings.png', full_page=True)
    page.goto(BASE + '#t-students'); page.wait_for_selector('#batch')
    page.fill('#batch', 's02,陳美美,1234,五甲'); page.click('#bBatch'); time.sleep(0.6)
    if page.locator('.modal').count(): page.locator('.modal .mf button').click()
    logout(page)

    # 學生：通過後才能看解答
    login(page, 's02', '1234')
    i = pid(page, '兩數相加')
    page.goto(BASE + f'#problem-{i}'); page.wait_for_selector('#bSol'); time.sleep(0.5)
    res['student_sol_disabled_before'] = page.is_disabled('#bSol')
    page.evaluate("""()=>{ const w=Blockly.getMainWorkspace(); w.clear(); Blockly.serialization.workspaces.load({blocks:{languageVersion:0,blocks:[{type:'io_print',x:30,y:30,inputs:{TEXT:{block:{type:'math_arithmetic',fields:{OP:'ADD'},inputs:{A:{block:{type:'io_read_number'}},B:{block:{type:'io_read_number'}}}}}}}]}},w); }""")
    page.click('#bSubmit'); page.wait_for_selector('#tab-result .res-head', timeout=30000)
    res['student_submit'] = page.inner_text('#tab-result .res-head').replace('\n', ' ')
    page.goto(BASE + '#problems'); time.sleep(0.4); page.goto(BASE + f'#problem-{i}'); page.wait_for_selector('#bSol'); time.sleep(0.6)
    res['student_sol_disabled_after'] = page.is_disabled('#bSol')
    page.click('#bSol'); confirm_modal(page); time.sleep(0.5)
    res['student_sol_blocks'] = page.inner_text('#bcount')
    page.screenshot(path=SHOT + '05_student_solution.png')
    logout(page)

    login(page, 'teacher', 'teacher123')
    page.goto(BASE + '#t-overview'); page.wait_for_selector('text=學習歷程')
    page.locator('tr:has-text("s02") button:has-text("學習歷程")').click(); time.sleep(1)
    res['teacher_sees_view'] = page.locator('text=查看過的解答（1 次）').count()
    page.screenshot(path=SHOT + '06_student_detail.png', full_page=True)
    page.goto(BASE + '#t-problems'); time.sleep(0.5); page.screenshot(path=SHOT + '07_manage.png')
    page.click('#bImport'); confirm_modal(page); time.sleep(0.8)
    res['import_toast'] = page.inner_text('#toast')
    print(json.dumps(res, ensure_ascii=False, indent=1))
    print('ERRORS', errors[:10])
    b.close()
