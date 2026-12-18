# 概念練習紀錄存到後台，老師看得到（用 fakesupa 模擬 Supabase）
import sys, json, time, os
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8098/'
SHOT = '/tmp/shots6/'; os.makedirs(SHOT, exist_ok=True)
errors = []; res = {}
def newpage(b):
    pg = b.new_context(viewport={'width': 1366, 'height': 860}).new_page()
    pg.on('pageerror', lambda e: errors.append('PAGEERR ' + str(e)))
    pg.route('**fonts.googleapis.com**', lambda r: r.abort())
    return pg
def login(pg, u, pw):
    pg.goto(BASE + '#login'); pg.wait_for_selector('#lf'); pg.fill('#lu', u); pg.fill('#lp', pw); pg.click('#lf button'); time.sleep(1.2)
def do_ex(pg, idx, answer=True, wrong=False):
    pg.goto(BASE + f'#concept-{idx}'); pg.wait_for_selector('#cstepper'); time.sleep(0.4)
    pg.locator('#cstepper button').last.click(); pg.wait_for_selector('#exCheck'); time.sleep(0.5)
    if answer:
        pg.click('#exSol'); pg.wait_for_selector('.modal'); pg.locator('.modal .mf button').last.click(); time.sleep(0.5)
    if wrong:
        pg.evaluate("Blockly.getMainWorkspace().clear(); Blockly.serialization.workspaces.load({blocks:{languageVersion:0,blocks:[{type:'io_print',x:30,y:30,inputs:{TEXT:{block:{type:'text',fields:{TEXT:'x'}}}}}]}},Blockly.getMainWorkspace())")
    pg.click('#exCheck'); pg.wait_for_selector('#exRes .res-head', timeout=20000); time.sleep(1)
    return pg.inner_text('#exRes .res-head .big')
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    t = newpage(b); login(t, 'teacher', 'teacher123')
    res['t_login'] = t.evaluate('ME&&ME.name')
    res['create'] = t.evaluate("API.createStudents([{username:'cstu',password:'pw1234',name:'林小美',class_name:'702'}]).then(r=>r.created).catch(e=>e.message)")
    s = newpage(b)
    s.goto(BASE + '#concepts'); s.evaluate("localStorage.setItem('oj_cdone_cstu', JSON.stringify(['var']))")
    login(s, 'cstu', 'pw1234'); res['s_login'] = s.evaluate('ME&&ME.name')
    res['ex1'] = do_ex(s, 1, answer=True)
    res['ex5_wrong'] = do_ex(s, 5, answer=False, wrong=True)
    res['ex7'] = do_ex(s, 7, answer=True)
    s.goto(BASE + '#history'); time.sleep(1.2)
    res['hist_card'] = s.locator('text=程式概念練習').count()
    s.locator('text=程式概念練習').first.locator('xpath=ancestor::div[contains(@class,"card")][1]').screenshot(path=SHOT + '01_student_history.png')
    # 換一台電腦（新的瀏覽器環境）
    s2 = newpage(b); login(s2, 'cstu', 'pw1234'); s2.goto(BASE + '#concepts'); time.sleep(1.2)
    res['other_device_done'] = s2.locator('.pcard.ac').count()
    # 老師
    t.goto(BASE + '#t-concepts'); time.sleep(1.5)
    res['t_menu'] = t.inner_text('#menu').replace('\n', ' ')
    res['t_row'] = t.locator('tr:has-text("林小美")').inner_text().replace('\n', ' ').replace('\t', ' ')
    t.screenshot(path=SHOT + '02_teacher_concepts.png', full_page=True)
    t.goto(BASE + '#t-overview'); time.sleep(1.2)
    res['overview_row'] = t.locator('tr:has-text("林小美")').inner_text().replace('\n', ' ').replace('\t', ' ')
    uid = t.evaluate("API.listStudents().then(a=>a.find(x=>x.username==='cstu').id)")
    t.goto(BASE + f'#t-student-{uid}'); time.sleep(1.5)
    res['detail_card'] = t.locator('text=程式概念練習').count()
    t.screenshot(path=SHOT + '03_teacher_student.png')
    # 學生不能看別人的、不能叫老師功能
    res['student_summary'] = s.evaluate("API.conceptSummary().then(()=> 'LEAK').catch(e=>e.message)")
    print(json.dumps(res, ensure_ascii=False, indent=1)); print('ERRORS', errors[:8]); b.close()
