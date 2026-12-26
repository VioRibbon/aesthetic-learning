const test = require("node:test");
const assert = require("node:assert/strict");

const {existsSync} = require("node:fs");

global.window = {};
require("./data.js");
require("./en.js");

test("每个问题都能从目录和「接着问」正确打开", () => {
  const ids = new Set(window.CARDS.map(card => card.id));
  assert.equal(ids.size, window.CARDS.length, "问题编号重复会打开错误的书页，请更换重复的 id");
  for (const {id, form, model, svg, related} of window.CARDS) {
    assert.match(id, /^[a-z0-9-]+$/, "请用小写字母、数字和连字符设置书页地址");
    assert.ok(["diagram", "interactive-2d", "scene-3d"].includes(form), `${id} 请使用已注册的书页形式`);
    if (model) {
      assert.equal(form, "diagram");
      assert.ok(existsSync(`${__dirname}/art/${id}.webp`), `${id} 请补齐 Blender 动画图集`);
    } else if (form === "diagram") {
      assert.match(svg, /<svg\b/, `${id} 请补上图解`);
      assert.doesNotMatch(svg, /<g\s[^>]*\sd=|<g d=/, `${id} 的线条无法显示，请把路径 d 写在 path 元素上`);
    }
    assert.ok(Array.isArray(related), `${id} 请把关联页编号放在数组里`);
    for (const target of related) {
      assert.ok(ids.has(target) && target !== id, `${id} 请将关联问题 ${target} 换成其他现有书页的 id`);
    }
  }
});

test("每个问题都有独立的情境插画", () => {
  assert.ok(existsSync(`${__dirname}/art/sunflower.webp`), "请补齐叶序切换到向日葵时的花盘插图");
  const used = new Set();
  for (const {id, scene} of window.CARDS) {
    const [sheet, tile, caption] = scene || [];
    assert.ok(existsSync(`${__dirname}/art/${sheet}.webp`), `${id} 请补齐 scene 对应的插画文件`);
    assert.ok(Number.isInteger(tile) && tile >= 0 && tile < 6 && caption?.trim(), `${id} 请指定 0 到 5 的图格和画面描述`);
    const key = sheet + "/" + tile;
    assert.ok(!used.has(key), `${id} 重复使用了 ${key}，请为这个问题单独配图`);
    used.add(key);
  }
});

test("标题按词组换行", () => {
  for (const {id, title, flowerTitle = ""} of window.CARDS) {
    for (const part of `${title} ${flowerTitle}`.split(/[\u200b ]/)) {
      assert.ok(part.length <= 8, `${id} 标题里的「${part}」过长，请在词组之间写 \\u200b`);
    }
  }
});

test("讲解先给简短解释", () => {
  for (const card of window.CARDS) {
    const en = window.EN[card.id];
    for (const field of card.flowerTitle ? ["essence", "flowerEssence"] : ["essence"]) {
      assert.ok(card[field].length <= 40 && en[field].split(/\s+/).length <= 24,
        `${card.id} 的 ${field} 请缩到中文 40 字符、英文 24 词以内，把细节移到「看原理」`);
    }
  }
});

test("先引导观察，再解释现象", () => {
  for (const card of window.CARDS) {
    for (const field of ["prompt", "essence", "explain", "question", "answer"]) {
      assert.ok(card[field]?.trim(), `${card.id} 缺少 ${field}，请补齐阅读和练习内容`);
    }
    assert.notEqual(card.prompt, card.essence, `${card.id} 请把开场换成观察提示，答案留到图后`);
    assert.ok(card.sources.length, `${card.id} 请列出知识来源`);
    const {choices, correct, hint} = card;
    assert.ok(choices?.length > 1 && choices.every(s => s.trim()) && new Set(choices).size === choices.length,
      `${card.id} 请提供至少两个不同的选项，让学生能直接点选答案`);
    assert.ok(Number.isInteger(correct) && choices[correct], `${card.id} 请指定正确选项，从 0 编号`);
    assert.ok(hint?.trim() && hint !== card.answer, `${card.id} 答错后要给线索，让学生再试一次`);
  }
});

test("中英对照的题目、提示和选项齐全", () => {
  for (const card of window.CARDS) {
    const en = window.EN[card.id];
    for (const key of ["title", "scene", "prompt", "essence", "explain", "question", "answer", "hint", "heading", "aesthetic",
      "flowerTitle", "flowerPrompt", "flowerHeading", "flowerEssence", "flowerExplain"]) {
      if (card[key]) assert.ok(en?.[key]?.trim(), `${card.id} 请在 en.js 补译 ${key}`);
    }
    assert.equal(en.choices?.length, card.choices.length, `${card.id} 中英文选项须一一对应`);
    assert.ok(en.choices.every(choice => choice.trim()) && new Set(en.choices).size === en.choices.length,
      `${card.id} 英文选项不能为空或重复`);
  }
});
