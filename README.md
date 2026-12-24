# 知美学习 · Aesthetic Learning

> 开源知识卡：学各学科基础知识，做得好看只是顺带。
> Open knowledge cards for learning fundamentals across subjects, built on learning science — beautiful by design, but beauty is the side effect, not the goal.

## 为什么做这个

AI 时代，查答案的成本趋近于零，于是有人问：基础知识还用学吗？

用。**基础知识是我们这个时代的下限。** AI 能替你检索、生成、执行，但判断对不对、问得出问不出好问题、看不看得懂它给的东西，靠的全是你脑子里已有的知识结构。下限决定你用 AI 的上限：基础越扎实，AI 放大的倍数越大；基础是空的，AI 给你什么你都只能照单全收。

所以问题不是「学不学」，而是「怎么学得快、记得牢、还愿意学」。这个项目把学习心理学里被反复验证的方法——提取练习、间隔重复、双重编码——做进每一张卡，再把卡片做得好看：美观是顺带，秩序感和美感本身就能降低认知负荷、提高继续学下去的意愿。

说清楚：这个项目不是为了学美学。美观是学习期间的顺带——卡片做得好看，是为了降低认知负荷、让人愿意继续学；真正的主角始终是各学科的基础知识本身。

目标很简单：**提升学习效率，抬高下限。**

每张卡做三件事：

1. **一幅图讲清一个概念** —— 看图解、调参数或转动模型，把文字和图像对应起来（双重编码）
2. **一道提取练习题** —— 先回忆、再揭晓答案，而不是重读（提取练习）
3. **一个顺带看美的提示** —— 顺手观察这张卡的色彩、构图与字体。不是学美学，是让好看成为继续学下去的理由

标记「已掌握 / 还需复习」后，卡片按 **1 天 → 3 天 → 7 天 → 30 天** 的间隔回到复习队列（间隔重复），进度存在浏览器 `localStorage`，无账号、无服务器、无追踪。

当前 15 张卡。首页优先展示生物、地理、物理、化学和数学，点「科学」可集中学习这些内容。其余卡片覆盖文学、历史、艺术、计算机和心理学。

## 如何选择卡片形式

| 要理解的关系 | 形式 | 例子 |
|---|---|---|
| 固定结构或对照 | 静态图解 `diagram` | 二进制位值 |
| 参数关系 | 二维滑杆 `interactive-2d` | 单摆、光的色散、叶序，固定一组参数与可调的一组对照 |
| 空间结构 | 可拖动的三维模型 `scene-3d` | 分子的形状、地球自转与昼夜、正多面体 |
| 顺序或因果 | 时间线（规划中） | 历史事件的先后与联系 |
| 地理分布 | 地图（规划中） | 气候带分布 |

互动卡的知识依据见 OpenStax 的[单摆](https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums)、[色散](https://openstax.org/books/university-physics-volume-3/pages/1-5-dispersion)和[甲烷结构](https://openstax.org/books/organic-chemistry/pages/1-6-sp3-hybrid-orbitals-and-the-structure-of-methane)，以及[叶序与黄金角研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC4607949/)、[NASA 地球资料](https://science.nasa.gov/earth/facts/)和 [MathWorld 正多面体表](https://mathworld.wolfram.com/PlatonicSolid.html)。

向日葵花盘示意参考[小花的螺旋排列](https://pmc.ncbi.nlm.nih.gov/articles/PMC9974144/)。地球模型取[北半球冬至的光照方向](https://www.noaa.gov/education/news/share-your-solstice-sunset-with-noaa-education)，按 [FAO 日长公式](https://www.fao.org/4/X0490e/x0490e07.htm)估算昼长，忽略大气折射和太阳视半径。

## 学习心理学依据

| 原理 | 经典来源 | 在卡片设计中的落点 |
|---|---|---|
| 提取练习 Retrieval Practice | Roediger & Karpicke (2006) | 每卡一道题，答案默认隐藏，必须先主动回忆再揭晓；重读被刻意排除 |
| 间隔重复 Spacing Effect | Cepeda et al. (2006)；Ebbinghaus (1885) | 复习间隔 1/3/7/30 天递增；「还需复习」重置为 1 天；到期卡进入待复习队列 |
| 双重编码 Dual Coding | Paivio (1971) | 每个概念同时给文字讲解与图示，言语与视觉两条通道互相锚定 |
| 认知负荷 Cognitive Load | Sweller (1988) | 一卡一概念、一句本质、短讲解；图解只保留结构必需元素，颜色即编码且全程一致 |
| 生成效应 Generation Effect | Slamecka & Graf (1978) | 意象卡、留白卡要求学习者自己补全意义；审美观察先提问、后给观察角度 |
| 美观设计 Aesthetic Design | Dewey, *Art as Experience* (1934) | 美观是顺带、不是目的：秩序感与美感降低认知负荷、提高继续学习的意愿；每卡一个顺带看美的提示，指向可迁移的规则（补色张力、留白、网格对齐） |

## 运行

零构建，无需安装依赖。仅在打开三维卡片时通过 import map 从 CDN 加载 Three.js，需要联网并启用 WebGL 2。

```bash
# 直接打开
open index.html        # file:// 可用

# 或起个本地服务器
python3 -m http.server 8000
# 访问 http://localhost:8000
```

部署到 GitHub Pages：把仓库推上去，Settings → Pages → 选择 `main` 分支根目录即可。

## 贡献一张卡

在 `data.js` 的 `window.CARDS` 数组里加一个对象：

```js
{
  id: "unique-slug",            // 英文小写连字符，全站唯一
  form: "diagram",              // 见上表，由 app.js 的 forms 注册表渲染
  subject: "物理",               // 学科标签（新学科会自动出现在筛选器）
  accent: "#3a6ea5",            // 学科色，同学科保持一致
  title: "概念标题",
  essence: "一句话本质，不超过 30 字。",
  prompt: "引导读者观察什么？",  // 可选，省略时详情页沿用 essence
  heading: "为什么会这样？",    // 可选，讲解小标题
  svg: `<svg viewBox="0 0 320 200">…</svg>`,  // 静态图解或三维预览，二维卡省略
  explain: "短讲解：是什么、为什么、一个关键例子。事实须可核查。",
  question: "提取练习题：能凭回忆作答，不要是原文填空。",
  answer: "答案 + 一句为什么。",
  aesthetic: "审美观察：指向这张卡自身的色彩/构图/字体，给出可迁移的规则。"
}
```

贡献准则：

- 二维卡在 `app.js` 的 `experiments` 中按卡片 id 登记参照值、滑杆和绘图函数，三维卡在 `showModel` 中按 id 创建模型
- 同一张卡切换观察对象时，问题、图示和讲解要一起切换。
- **事实准确**优先于文采；数字、年份、人名请核对后再写
- SVG 用简单几何与本站配色（墨色 `#2b2620`、纸色底、学科色点缀），不要贴图、不要渐变堆砌
- 一卡只讲一个概念；讲不完就拆成两张
- 审美观察要具体（「红与青绿 7:3 并置」），不要空话（「画面很美」）

## 路线图

- [ ] 时间线呈现顺序与因果，地图呈现地理分布
- [ ] 优先生物（细胞、光合作用、生态系统），再扩展地理（水循环、气候）和物理（力、能量、波），目标 100 张
- [ ] 卡片难度分级与学科内学习路径
- [ ] 复习到期提醒（可选、本地通知）
- [ ] 打印版式：A6 卡片 PDF，一页四卡
- [ ] 英文版卡面（i18n 数据字段）
- [ ] 社区投稿模板与自动校验（字段完整性、SVG 尺寸）

## 许可

- 代码（HTML/CSS/JS）：[MIT](LICENSE)
- 卡片内容（文字与图解）：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh) —— 可自由使用、改编，注明出处即可
