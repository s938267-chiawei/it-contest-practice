import sys, json, time, os
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8099/'
SHOT = '/tmp/shots4/'; os.makedirs(SHOT, exist_ok=True)
errors = []; res = {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    page = b.new_context(viewport={'width': 1366, 'height': 820}).new_page()
    page.on('console', lambda m: m.type == 'error' and 'ERR_FAILED' not in m.text and '404' not in m.text and errors.append(m.text))
    page.on('pageerror', lambda e: errors.append('PAGEERR ' + str(e)))
    page.route('**fonts.googleapis.com**', lambda r: r.abort())
    # 訪客
    page.goto(BASE + '#problems'); page.wait_for_selector('.pcard'); time.sleep(0.5)
    res['menu'] = page.inner_text('#menu')
    res['card_chips'] = page.locator('.pcard .cchip').count()
    page.screenshot(path=SHOT + '01_list.png')
    page.select_option('#pconcept', 'nested'); time.sleep(0.6)
    res['nested_cards'] = page.locator('.pcard').count()
    page.screenshot(path=SHOT + '02_filter.png')
    page.goto(BASE + '#concepts'); page.wait_for_selector('.csec'); time.sleep(1.5)
    res['sections'] = page.locator('.csec').count()
    res['ws_rendered_top'] = page.evaluate("document.querySelectorAll('.wsx .injectionDiv').length")
    page.screenshot(path=SHOT + '03_concepts.png')
    page.goto(BASE + '#concepts-9'); time.sleep(2)
    page.screenshot(path=SHOT + '04_concept9.png')
    page.evaluate("window.scrollTo(0,document.body.scrollHeight)"); time.sleep(1.5)
    res['ws_rendered_all'] = page.evaluate("document.querySelectorAll('.wsx .injectionDiv').length")
    res['ws_blocks'] = page.evaluate("Blockly.Workspace.getAll? null : null")
    pid = page.evaluate("PROBLEMS.find(p=>p.title==='簽唱會門票').id")
    page.goto(BASE + f'#problem-{pid}'); page.wait_for_selector('.desc'); time.sleep(0.5)
    res['prob_chips'] = page.inner_text('.cchips.big')
    page.screenshot(path=SHOT + '05_problem.png')
    page.click('.cchips.big a >> nth=2'); time.sleep(1.5)
    res['chip_nav'] = page.evaluate('location.hash')
    # 登入學生流程：老師建學生 → 學生做一題 → 學習紀錄
    page.goto(BASE + '#login'); page.wait_for_selector('#lf')
    page.fill('#lu', 'teacher'); page.fill('#lp', 'teacher123'); page.click('#lf button'); time.sleep(1)
    page.goto(BASE + '#concepts'); page.wait_for_selector('.csec'); time.sleep(0.8)
    page.select_option('#cmode', 'scratch'); time.sleep(1.5)
    page.screenshot(path=SHOT + '06_concepts_scratch.png')
    page.select_option('#cmode', 'blockly'); time.sleep(0.5)
    page.goto(BASE + '#history'); time.sleep(0.5)
    uid = page.evaluate("(async()=>{ const r=await API.listStudents?await API.listStudents():null; return r&&r.length?r[0].id:null })()")
    res['uid'] = uid
    if uid:
        page.goto(BASE + f'#t-student-{uid}'); time.sleep(1.2)
        res['mastery'] = page.locator('text=程式概念掌握情形').count()
        page.screenshot(path=SHOT + '07_student.png', full_page=True)
    print(json.dumps(res, ensure_ascii=False, indent=1)); print('ERRORS', errors[:8]); b.close()
