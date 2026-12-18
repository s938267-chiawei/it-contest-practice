import sys, json, time, os
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8099/'
SHOT = '/tmp/shots3/'; os.makedirs(SHOT, exist_ok=True)
errors = []; res = {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    page = b.new_context(viewport={'width': 1366, 'height': 820}).new_page()
    page.on('console', lambda m: m.type == 'error' and 'ERR_FAILED' not in m.text and '404' not in m.text and errors.append(m.text))
    page.on('pageerror', lambda e: errors.append('PAGEERR ' + str(e)))
    page.route('**fonts.googleapis.com**', lambda r: r.abort())
    page.goto(BASE + '#login'); page.wait_for_selector('#lf')
    page.fill('#lu', 'teacher'); page.fill('#lp', 'teacher123'); page.click('#lf button'); time.sleep(1)
    res['teacher_name'] = page.inner_text('#who')
    res['add_btn'] = page.locator('text=＋ 新增學生帳號').count()
    page.screenshot(path=SHOT + '01_overview.png')
    pid = page.evaluate("PROBLEMS.find(p=>p.title==='王牌教練').id")
    page.goto(BASE + f'#problem-{pid}'); page.wait_for_selector('#modeSel'); time.sleep(0.5)
    page.select_option('#modeSel', 'scratch'); time.sleep(1.2)
    res['mode'] = page.evaluate('OJ_MODE')
    page.screenshot(path=SHOT + '02_scratch_start.png')
    page.click('#bSol'); page.wait_for_selector('.modal'); page.locator('.modal .mf button').last.click(); time.sleep(1)
    res['explain_tab'] = page.inner_text('#tab-sol')[:120]
    res['comments'] = page.evaluate("Blockly.getMainWorkspace().getAllBlocks(false).filter(b=>b.getCommentText()).length")
    page.screenshot(path=SHOT + '03_scratch_solution.png')
    page.click('#bSubmit'); page.wait_for_selector('#tab-result .res-head', timeout=30000)
    res['scratch_submit'] = page.inner_text('#tab-result .res-head').replace('\n', ' ')
    # 打開一個註解
    page.evaluate("(()=>{const b=Blockly.getMainWorkspace().getAllBlocks(false).find(b=>b.getCommentText()); b.getIcon('comment').setBubbleVisible(true);})()"); time.sleep(0.5)
    page.screenshot(path=SHOT + '04_comment.png')
    # 切回 Blockly
    page.select_option('#modeSel', 'blockly'); time.sleep(1.2)
    res['blocks_after_switch'] = page.inner_text('#bcount')
    page.screenshot(path=SHOT + '05_blockly_again.png')
    print(json.dumps(res, ensure_ascii=False, indent=1)); print('ERRORS', errors[:8]); b.close()
