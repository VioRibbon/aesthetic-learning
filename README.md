# 知美学习 · 问答百科

从「叶子为什么是绿色的？」这样的问题出发，用图解、对照实验和三维模型学习各学科的基础知识。

在目录搜索问题或关键词，多个关键词用空格分开。搜索可与学科、专题和复习状态一起使用。点开问题后，在「查阅出处」核对原文，沿「接着问」读相关问题，也可以先自己回答「想一想」。每个问题都有独立的链接，例如打开首页后在地址末尾加 `#moon` 就能直达月相。返回目录时保留本次筛选和浏览位置。

## 按学科学习

现有 30 个问题，分属 10 个学科、24 个专题。首页优先展示生物、地理和物理。选「科学」可集中浏览下表五个学科的 22 个问题。

| 学科 | 专题 | 从哪里读起 |
|---|---|---|
| 生物 | 植物形态、光合作用、植物水分、细胞结构、生态系统 | [Biology 2e §30.4](https://openstax.org/books/biology-2e/pages/30-4-leaves) · 先辨认茎上的节，再看叶片的排列 |
| 地理 | 地球运动、日月运动、天气与水循环 | [Astronomy 2e §4.2](https://openstax.org/books/astronomy-2e/pages/4-2-the-seasons) · 比较同一天不同纬度的昼长 |
| 物理 | 几何光学、机械振动、光与颜色、物质与密度、声波 | University Physics [第 3 卷 §1.5](https://openstax.org/books/university-physics-volume-3/pages/1-5-dispersion) 和 [第 1 卷 §15.4](https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums) |
| 化学 | 分子结构 | [Organic Chemistry §1.6](https://openstax.org/books/organic-chemistry/pages/1-6-sp3-hybrid-orbitals-and-the-structure-of-methane) · 对照甲烷结构式与空间模型 |
| 数学 | 数列与比例、立体几何 | [Contemporary Mathematics §13.1](https://openstax.org/books/contemporary-mathematics/pages/13-1-math-and-art) 和 [Discrete Mathematics §4.3](https://discrete.openmathbooks.org/preview/sec_planar.html) |

其余学科有文学、历史、艺术、计算机和心理学。例如，读活字印刷术时可以打开沈括《梦溪笔谈》卷十八，核对制字、排版和拆版的描述。

## 如何选择卡片形式

| 要理解的关系 | 形式 | 例子 |
|---|---|---|
| 固定结构或对照 | 静态图解 `diagram` | 二进制位值 |
| 参数关系 | 二维滑杆 `interactive-2d` | 单摆、光的色散、叶序、细胞大小做定值对照，月相对照轨道位置与所见亮面 |
| 空间结构 | 可拖动的三维模型 `scene-3d` | 分子的形状、地球自转与昼夜、正多面体 |
| 顺序或因果 | 时间线（规划中） | 历史事件的先后与联系 |
| 地理分布 | 地图（规划中） | 气候带分布 |

## 练习与复习

卡片先展示问题，点击后才显示答案，便于做[提取练习](https://psychnet.wustl.edu/memory/wp-content/uploads/2018/04/Roediger-Karpicke-2006_PsychSci.pdf)。连续标记「已掌握」，分别在 1、3、7、30 天后回到待复习列表，之后维持 30 天。标记「还需复习」立即进入列表，建议次日再看，间隔从头计算。

这些天数是本站的安排。[分散练习的研究综述](https://wixtedlab.ucsd.edu/publications/wixted/Cepeda_et_al_%282006%29.pdf)指出，合适的间隔与需要保持记忆的时间有关。进度只保存在当前浏览器的 `localStorage`。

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
  topic: "几何光学",
  sources: [
    ["《University Physics》第 3 卷 1.5　色散", "https://openstax.org/books/university-physics-volume-3/pages/1-5-dispersion"]
  ],
  accent: "#3a6ea5",            // 学科色，同学科保持一致
  title: "白光为什么会分成彩色光？",
  keywords: "光的色散",         // 常用说法或学科术语
  related: ["sky", "refraction"], // 接着问，填写已有问题的 id
  essence: "一句话本质，不超过 30 字。",
  prompt: "引导读者观察什么？",  // 可选，省略时详情页沿用 essence
  heading: "为什么会这样？",    // 可选，讲解小标题
  svg: `<svg viewBox="0 0 320 200">…</svg>`,  // 静态图解或三维预览，二维卡可选目录预览
  explain: "短讲解：是什么、为什么、一个关键例子。事实须可核查。",
  question: "提取练习题：能凭回忆作答，不要是原文填空。",
  answer: "答案 + 一句为什么。",
  aesthetic: "可选的读图提示，指向图中能比较的细节。"
}
```

贡献准则：

- 二维卡在 `app.js` 的 `experiments` 中按卡片 id 登记参照值、滑杆和绘图函数，三维卡在 `showModel` 中按 id 创建模型
- 同一张卡切换观察对象时，问题、图示和讲解要一起切换。
- 先按教材或原典核对知识点，列出支持该卡内容的书名、章节和直达链接。图、讲解与答案中的数字需一致，标清近似条件、示例参数和示意图。
- SVG 用简单几何与本站配色（墨色 `#2b2620`、纸色底、学科色点缀），不要贴图、不要渐变堆砌
- 一卡只讲一个概念；讲不完就拆成两张
- 观察提示指向图中能直接比较的细节，例如红光和紫光从哪里开始分开。

## 路线图

- [ ] 时间线呈现顺序与因果，地图呈现地理分布
- [ ] 优先扩充生物（动物、遗传、生物多样性），再扩展地理（气候、地貌）和物理（力、能量、波），目标 100 问
- [ ] 卡片难度分级与学科内学习路径
- [ ] 复习到期提醒（可选、本地通知）
- [ ] 打印版式：A6 卡片 PDF，一页四卡
- [ ] 英文版卡面（i18n 数据字段）
- [ ] 社区投稿模板与自动校验（字段完整性、SVG 尺寸）

## 许可

- 代码（HTML/CSS/JS）：[MIT](LICENSE)
- 卡片内容（文字与图解）：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh) —— 可自由使用、改编，注明出处即可
