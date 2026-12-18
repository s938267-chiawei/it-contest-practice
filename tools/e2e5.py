# 程式概念：列表、逐步教學、動手做（全部 14 個概念的參考答案都要通過）
import sys, json, time, os
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8099/'
SHOT = '/tmp/shots5/'; os.makedirs(SHOT, exist_ok=True)
errors = []; res = {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    page = b.new_context(viewport={'width': 1366, 'height': 860}).new_page()
    page.on('console', lambda m: m.type == 'error' and 'ERR_FAILED' not in m.text and '404' not in m.text and errors.append(m.text))
    page.on('pageerror', lambda e: errors.append('PAGEERR ' + str(e)))
    page.route('**fonts.googleapis.com**', lambda r: r.abort())
    page.goto(BASE + '#concepts'); page.wait_for_selector('.pcard'); time.sleep(0.5)
    res['levels'] = page.locator('.lv-head h2').all_inner_texts()
    res['cards'] = page.locator('.pcard').count()
    page.screenshot(path=SHOT + '01_list.png', full_page=True)
    page.click('.pcard >> nth=4'); time.sleep(1)
    res['hash'] = page.evaluate('location.hash')
    res['stepper'] = page.locator('#cstepper button').all_inner_texts()
    page.screenshot(path=SHOT + '02_intro.png')
    page.click('#cNext'); time.sleep(1); page.screenshot(path=SHOT + '03_step1.png')
    page.click('#cNext'); page.click('#cNext'); page.click('#cNext'); time.sleep(0.8); page.screenshot(path=SHOT + '04_sum.png')
    page.click('#cNext'); time.sleep(1.2)
    # 錯的答案：空的輸出
    page.evaluate("Blockly.getMainWorkspace().clear(); Blockly.serialization.workspaces.load({blocks:{languageVersion:0,blocks:[{type:'io_print',x:30,y:30,inputs:{TEXT:{block:{type:'text',fields:{TEXT:'熱'}}}}}]}},Blockly.getMainWorkspace())")
    page.click('#exCheck'); page.wait_for_selector('#exRes .res-head'); res['wrong'] = page.inner_text('#exRes')[:80]
    page.screenshot(path=SHOT + '05_wrong.png')
    # 每個概念的參考答案
    ok = []
    for i in range(1, 15):
        page.goto(BASE + f'#concept-{i}'); page.wait_for_selector('#cstepper'); time.sleep(0.3)
        page.locator('#cstepper button').last.click(); page.wait_for_selector('#exCheck'); time.sleep(0.5)
        page.click('#exSol'); page.wait_for_selector('.modal'); page.locator('.modal .mf button').last.click(); time.sleep(0.4)
        page.click('#exRun'); time.sleep(0.5)
        page.click('#exCheck'); page.wait_for_selector('#exRes .res-head', timeout=20000)
        ok.append(page.inner_text('#exRes .res-head .big'))
        if i == 12: page.screenshot(path=SHOT + '06_exercise_done.png')
    res['all_exercises'] = ok
    page.goto(BASE + '#concepts'); time.sleep(0.6)
    res['done_count'] = page.locator('.pcard.ac').count()
    page.goto(BASE + '#concept-7'); time.sleep(0.6); page.click('#cNext'); time.sleep(0.4)
    page.select_option('#cmode', 'scratch'); time.sleep(1.2); page.screenshot(path=SHOT + '07_scratch_step.png')
    page.select_option('#cmode', 'blockly'); time.sleep(0.4)
    print(json.dumps(res, ensure_ascii=False, indent=1)); print('ERRORS', errors[:8]); b.close()
