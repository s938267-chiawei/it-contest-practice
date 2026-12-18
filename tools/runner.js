// 在 Node 中載入積木、產生程式碼並執行（驗證一鍵解答用）
const Blockly = require('blockly');
const { javascriptGenerator, Order } = require('blockly/javascript');
const { installBlocks, makeIO } = require('../src/blocks.js');
installBlocks(Blockly, javascriptGenerator, Order);

function toCode(json) {
  const ws = new Blockly.Workspace();
  Blockly.serialization.workspaces.load(json, ws);
  const saved = Blockly.serialization.workspaces.save(ws); // 正規化
  javascriptGenerator.init(ws);
  const code = javascriptGenerator.workspaceToCode(ws);
  const count = ws.getAllBlocks(false).filter((b) => !b.isShadow()).length;
  ws.dispose();
  return { code, saved, count };
}
function run(code, input) {
  const { io, output } = makeIO(input);
  try { new Function('__io', code)(io); return { ok: true, out: output() }; }
  catch (e) { return { ok: false, out: output(), err: e.message }; }
}
module.exports = { toCode, run };
