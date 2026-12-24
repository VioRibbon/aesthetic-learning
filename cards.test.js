const test = require("node:test");
const assert = require("node:assert/strict");

global.window = {};
require("./data.js");
require("./en.js");

test("先引导观察，再解释现象", () => {
  for (const card of window.CARDS) {
    for (const field of ["prompt", "essence", "explain", "question", "answer"]) {
      assert.ok(card[field]?.trim(), `${card.id} 缺少 ${field}，请补齐阅读和练习内容`);
    }
    assert.notEqual(card.prompt, card.essence, `${card.id} 请把开场换成观察提示，答案留到图后`);
    assert.ok(card.sources.length, `${card.id} 请列出知识来源`);
    if (!card.choices) continue;
    const {choices, correct, hint} = card;
    assert.ok(new Set(choices).size === choices.length && choices.length > 1, `${card.id} 请提供不同的选项`);
    assert.ok(Number.isInteger(correct) && choices[correct], `${card.id} 请指定正确选项，从 0 编号`);
    assert.ok(hint?.trim() && hint !== card.answer, `${card.id} 答错后要给线索，让学生再试一次`);
  }
});

test("中英对照的题目、提示和选项齐全", () => {
  for (const card of window.CARDS) {
    const en = window.EN[card.id];
    for (const key of ["title", "prompt", "essence", "explain", "question", "answer", "hint", "heading", "aesthetic",
      "flowerPrompt", "flowerHeading", "flowerEssence", "flowerExplain"]) {
      if (card[key]) assert.ok(en?.[key]?.trim(), `${card.id} 请在 en.js 补译 ${key}`);
    }
    if (card.choices) {
      assert.equal(en.choices.length, card.choices.length, `${card.id} 中英文选项须一一对应`);
      assert.ok(en.choices.every(choice => choice.trim()), `${card.id} 英文选项不能为空`);
    }
  }
});
