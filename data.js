// 知美学习 · 知识卡数据
// form 决定图解形式。静态图与三维预览用 svg，二维预览与详情共用画布。
window.CARDS = [
{
  id: "golden-ratio", form: "diagram", subject: "数学", accent: "#b8860b",
  topic: "数列与比例", sources: [
    ["《Contemporary Mathematics》13.1　数学与艺术", "https://openstax.org/books/contemporary-mathematics/pages/13-1-math-and-art"],
    ["MathWorld · 黄金比例", "https://mathworld.wolfram.com/GoldenRatio.html"],
    ["MathWorld · 黄金矩形", "https://mathworld.wolfram.com/GoldenRectangle.html"]
  ],
  title: "黄金比例是怎么算出来的？", keywords: "黄金比例 φ ≈ 1.618",
  related: ["phyllotaxis", "platonic-solids"],
  prompt: "遮住图里左边的大正方形，把剩下的长方形转个方向。它和原来的长方形有多像？",
  essence: "两个长方形一个大、一个小，长边除以短边却得到同一个数。这个数约等于 1.618，叫黄金比例。",
  svg: `<svg viewBox="0 0 320 200"><g stroke="#2b2620" stroke-width="1.5"><rect x="30" y="20" width="258.885" height="160" fill="none"/><rect x="30" y="20" width="160" height="160" fill="#b8860b" fill-opacity=".14"/><rect x="190" y="20" width="98.885" height="98.885" fill="#b8860b" fill-opacity=".28"/></g><g text-anchor="middle" font-size="16" fill="#2b2620"><text x="110" y="107">1</text><text x="239" y="76">≈ 0.618</text></g></svg>`,
  explain: "设长段为 a、短段为 b。若 (a + b)/a = a/b，这个比值就是黄金比例 φ。把 (a + b)/a 写成 1 + b/a，就得到 φ = 1 + 1/φ。解方程 φ² − φ − 1 = 0，取正根，得到 (1 + √5)/2 ≈ 1.618。图中大正方形的边长是 1，右侧小正方形的边长约为 0.618。切去大正方形，余下的矩形转过 90°，长宽比仍是 φ。斐波那契数列 1、1、2、3、5、8……中，从第三项起，每项是前两项之和，后一项与前一项的比值逐渐趋近 φ。",
  question: "黄金矩形的短边长 10 厘米，长边大约是多少？",
  choices: ["6.18 厘米", "16.18 厘米"], correct: 1,
  hint: "长边应该比 10 厘米更长。试着用 10 乘以 1.618。",
  answer: "约 16.18 厘米。用短边的长度乘以黄金比例，10 × 1.618 = 16.18。",
  aesthetic: "遮住左边的大正方形。剩下的窄长矩形里，还能切出哪个正方形？"
},
{
  id: "dispersion", form: "interactive-2d", subject: "物理", accent: "#3a6ea5",
  topic: "几何光学", sources: [
    ["《University Physics》第 3 卷 1.3　折射", "https://openstax.org/books/university-physics-volume-3/pages/1-3-refraction"],
    ["《University Physics》第 3 卷 1.5　色散", "https://openstax.org/books/university-physics-volume-3/pages/1-5-dispersion"]
  ],
  title: "白光为什么会分成彩色光？", keywords: "光的色散",
  related: ["sky", "refraction"],
  preview: "改变白光照进三棱镜的角度，看看彩色光带怎么变。",
  prompt: "一道白光穿过三棱镜，出来时变成了好几种颜色。把角度从 52° 调到 65°，红光和紫光离得更远了，还是更近了？",
  heading: "颜色是从哪儿来的？",
  essence: "白光里本来就有不同颜色的光。光斜着进出玻璃时会转弯。在这块三棱镜里，紫光比红光偏得更多，各种颜色就分开了。对比图中的两束光，入射角从 52° 增大到 65° 时，红光和紫光的夹角反而变小了。",
  explain: "入射角是光线与入射面法线（虚线）的夹角。普通玻璃对紫光的折射率比对红光的大，所以进入玻璃时，紫光更靠近法线。光离开玻璃时再次折射，红光与紫光分得更开。这里用六条光线代表连续光谱，棱镜顶角为 60°，折射率取 1.62 到 1.67 的示例值。在滑杆范围内，入射角越大，两束出射光的夹角越小。",
  question: "假如各种颜色的光经过三棱镜时都转过一样的角度，还能分出彩色光带吗？",
  choices: ["能分开", "不能分开"], correct: 1,
  hint: "两束光从同一点出发，并肩前进，每次转弯的方向和角度也一样。它们会走上不同的路吗？",
  answer: "不能分开。各种颜色的光走同一条路，混在一起，看起来还是白光。",
  aesthetic: "从入射点开始追踪红光和紫光。两条线在玻璃里已经略微分开，沿着出射光看得更清楚。"
},
{
  id: "pendulum", form: "interactive-2d", subject: "物理", accent: "#3a6ea5",
  topic: "机械振动", sources: [
    ["《University Physics》第 1 卷 15.4　单摆", "https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums"]
  ],
  title: "秋千绳越长，荡得越快吗？", keywords: "单摆 摆长 周期",
  related: ["echo", "earth"],
  preview: "一长一短两架秋千同时出发，谁先荡回来？",
  prompt: "两架秋千，一长一短。同时轻轻放开，哪架先荡回起点？看下面的小球试一试。",
  heading: "怎样才算一个来回？",
  essence: "从右边出发，摆到左边，再回到右边，才算一个来回。这个时间叫周期。轻轻摆动时，绳子越长，摆得越慢。把右边调到 1 米，它摆一个来回，左边正好摆两个。",
  explain: "摆球从最右端出发，经过最低点，摆到最左端，再回到最右端，才算一个周期。左边的摆长固定在 0.25 米。把右边调到 1 米，长摆走一个来回，短摆正好走两个。小角度下，理想单摆的周期近似为 T = 2π√(L/g)。L 是悬点到摆球质心的距离，图中取 g = 9.81 m/s²。",
  question: "想让摆钟走慢一点，你会怎么调？",
  choices: ["缩短摆长", "增加摆长"], correct: 1,
  hint: "再看左边的短摆。它比长摆先回到起点，还是后回到起点？",
  answer: "把摆调长些。每摆一个来回花的时间更长，钟就会走慢些。",
  aesthetic: "两个悬点一样高，两根线从相同的角度放开。看两颗摆球什么时候一起回到右端，就能比较它们的节奏。"
},
{
  id: "phyllotaxis", form: "interactive-2d", subject: "生物", accent: "#4a7c59",
  topic: "植物形态", sources: [
    ["《Biology 2e》30.4　叶的排列", "https://openstax.org/books/biology-2e/pages/30-4-leaves"],
    ["Okabe（2015）叶序与黄金角", "https://www.nature.com/articles/srep15358"],
    ["向日葵花盘上的小花排列", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9974144/"]
  ],
  title: "叶子怎样沿着茎错开长？", keywords: "叶序与黄金角",
  related: ["leaf-green", "stomata"],
  flowerPrompt: "把右边的角度从 120° 调到 137.5°，小花的排列有什么变化？",
  flowerHeading: "花盘上的螺旋是怎样排出来的？",
  flowerEssence: "一个点代表一朵小花。每次转 120°，点就挤在三个方向上。调到 137.5°，点点错开，沿着它们看，能找到向两边旋转的螺旋。",
  flowerExplain: "向日葵的花盘由许多小花组成。图中两边各用 180 个点代表 180 朵小花。左边每次转 120°，每三步就回到同一方向，许多点挤在一起。右边调到 137.5°，相邻的点错开，能看见向两个方向延伸的螺旋。这里用固定角度模拟排列，真实花盘的小花数目和间距会有变化。",
  preview: "把两株植物放在一起，转一转新叶长出的方向。",
  prompt: "从上往下看，两边各有 13 片叶子。为什么左边只排成三列？把右边也调到 120° 试试。",
  heading: "第四片叶子藏在哪儿？",
  essence: "每长一片新叶，方向就转过一个角度。每次转 120°，三次正好转一圈，第四片就和第一片对齐了。试试 137.5°，这 13 片叶子就都错开了。",
  explain: "叶序是叶片在茎上的排列。先找到茎上长叶的地方，叫作节。每节两片叶相对叫对生，三片或更多围成一圈叫轮生。图里每节只有一片叶。相邻两片叶绕茎错开的角度叫发散角，用红弧标出。每次转 120°，三步就回到原方向。许多植物在茎尖形成新叶时，发散角接近黄金角。模型取 137.5°，恰好 144 步转完 55 圈。这是取近似值后的结果。",
  question: "每次只转 90°，从上面看会排成几列？",
  choices: ["三列", "四列", "六列"], correct: 1,
  hint: "一圈是 360°。每次转 90°，要转几次才回到原来的方向？",
  answer: "会排成四列。四次正好转完 360°，第五个就和第一个对齐了。",
  aesthetic: "试着在叶片和向日葵花盘之间切换。沿着大叶片的中脉或一列小花看向中心，比较同一角度下两种图案有哪些相似之处。"
},
{
  id: "duizhang", form: "diagram", subject: "文学", accent: "#8e44ad",
  topic: "诗歌格律", sources: [
    ["王维《山居秋暝》", "https://zh.wikisource.org/zh/山居秋暝"],
    ["《重编国语辞典修订本》「对仗」", "https://dict.revised.moe.edu.tw/dictView.jsp?ID=48195"]
  ],
  title: "怎样看出两句诗的对仗？", keywords: "诗句中的对仗",
  related: ["yixiang", "negative-space"],
  prompt: "读一读「明月松间照，清泉石上流」。上句的「明月」和下句哪两个字正好配成一对？",
  essence: "明月对清泉，都是景物。松间对石上，都说地点。照对流，都写动作。上下两句在相同的位置上这样一一对应，就能读出对仗的工整。",
  svg: `<svg viewBox="0 0 320 200"><g fill="#2b2620" text-anchor="middle" font-size="22"><text x="80" y="56">明月</text><text x="170" y="56">松间</text><text x="248" y="56">照</text><text x="80" y="133">清泉</text><text x="170" y="133">石上</text><text x="248" y="133">流</text><text x="160" y="178" font-size="14">王维《山居秋暝》</text></g><path d="M80 68v34m90-34v34m78-34v34" stroke="#8e44ad" stroke-dasharray="4 4"/></svg>`,
  explain: "王维《山居秋暝》里，「明月」对「清泉」，都写景物。「松间」对「石上」，都交代位置。「照」对「流」，都是动词。读这两句，既能看到月光穿过松林，也能想象泉水流过山石。",
  question: "把下句改成「清泉流石上」，原来哪两组对应关系变了？",
  answer: "「明月」和「清泉」仍然相对，但「流」移到了第三个字，「石上」移到了句末，「松间」与「石上」、「照」与「流」都不再对齐。",
  aesthetic: "按「两字、两字、一字」分开读两句，听听停顿落在哪里。"
},
{
  id: "yixiang", form: "diagram", subject: "文学", accent: "#8e44ad",
  topic: "诗歌鉴赏", sources: [
    ["张九龄《望月怀远》", "https://zh.wikisource.org/wiki/望月懷遠"],
    ["《重编国语辞典修订本》「意象」", "https://dict.revised.moe.edu.tw/dictView.jsp?ID=151656&la=1&powerMode=0"]
  ],
  title: "诗里的明月为什么能寄托思念？", keywords: "诗里的明月意象",
  related: ["duizhang", "moon"],
  prompt: "假如好朋友搬去了很远的地方，今晚你们却同时看见月亮。再读读诗里的「共」字，你想到了谁？",
  essence: "「天涯」说两个人相隔很远，「共此时」却把他们放在同一个月夜里。想到远方的人也许正望着这轮月亮，思念就有了画面。",
  svg: `<svg viewBox="0 0 320 200"><circle cx="238" cy="52" r="30" fill="#e9c46a"/><circle cx="238" cy="52" r="30" fill="none" stroke="#b8860b"/><path d="M0 158 Q80 138 160 154 T320 148 L320 200 L0 200 Z" fill="#3a6ea5" opacity=".25"/><path d="M0 168 Q90 152 180 164 T320 160" fill="none" stroke="#3a6ea5" stroke-width="2"/><g stroke="#2b2620" stroke-width="2" fill="none"><path d="M137 150 l14 -26 l14 26"/><path d="M151 124 v-18"/></g><path d="M40 60 q10 -8 20 0 q10 -8 20 0" stroke="#2b2620" fill="none" stroke-width="1.8"/><text x="30" y="105" font-size="15" fill="#2b2620" font-family="'Noto Serif SC','Songti SC',serif">海上生明月</text><text x="30" y="128" font-size="15" fill="#2b2620" font-family="'Noto Serif SC','Songti SC',serif">天涯共此时</text></svg>`,
  explain: "张九龄《望月怀远》开头写「海上生明月，天涯共此时」。第一句写眼前所见，第二句想到远方的人。结合诗题和后文的「竟夕起相思」，可以把明月读作寄托思念的意象。",
  question: "同样写月亮，为什么这里能读出思念远人的意味？",
  answer: "「天涯」点出相隔遥远，「共此时」又把两个人放在同一时刻。把这两处与下文的「相思」连起来，才读得出月亮在这首诗里的意味。",
  aesthetic: "画里只画了一轮月。读到「共」字时，想一想还有谁可能正望着它。"
},
{
  id: "movable-type", form: "diagram", subject: "历史", accent: "#a0522d",
  topic: "科技史", sources: [
    ["沈括《梦溪笔谈》卷十八　毕昇制活版", "https://zh.wikisource.org/zh/夢溪筆談/卷18"]
  ],
  title: "活字印刷的字是怎么复用的？", keywords: "活字印刷术",
  related: ["duizhang", "binary"],
  prompt: "一页书已经印好了。下一页还有一个「字」，需要重新刻一遍吗？",
  essence: "毕昇把字一个个刻在胶泥上，烧硬后排成一版。印完可以拆开。下次要用哪个字，就把那枚活字找出来重新排。",
  svg: `<svg viewBox="0 0 320 200">${["知","美","学","习","印","刷","活","字","毕","昇","宋","版"].map((c,i)=>{const x=45+(i%6)*40,y=35+Math.floor(i/6)*62;const hot=i===7;return `<g transform="rotate(${(i%3-1)*3} ${x+17} ${y+17})"><rect x="${x}" y="${y}" width="34" height="34" rx="3" fill="${hot?"#b03a2e":"#f3e9d2"}" stroke="#a0522d" stroke-width="1.5"/><text x="${x+17}" y="${y+24}" font-size="19" text-anchor="middle" fill="${hot?"#fff":"#2b2620"}" font-family="'Noto Serif SC','Songti SC',serif">${c}</text></g>`}).join("")}<text x="160" text-anchor="middle" y="185" font-size="13" fill="#2b2620">北宋庆历年间 · 毕昇的胶泥活字</text></svg>`,
  explain: "沈括在《梦溪笔谈》里记载，北宋庆历年间，毕昇用胶泥刻字，一字一枚，用火烧硬。排印时，先把字排进铁框，靠加热后变软的黏合材料固定，再把字面压平。印完重新加热，就能把字取下来。",
  question: "同一个字可以反复使用，为什么还要为常用字多做几枚？",
  answer: "同一版里可能有好几个相同的字，排版时每个位置都需要一枚。沈括举的例子有「之」和「也」。",
  aesthetic: "图中为便于辨认，把字写成正向。找出红色的「字」，想想把它与「活」换位时，哪些字可以留在原处。"
},
{
  id: "complementary", form: "diagram", subject: "艺术", accent: "#c0392b",
  topic: "色彩", sources: [
    ["新墨西哥州立大学《A Guide to Color》色相环与互补色", "https://pubs.nmsu.edu/_c/C316.pdf#page=6"]
  ],
  title: "怎样在色相环上找互补色？", keywords: "色相环上的互补色",
  related: ["leaf-green", "negative-space"],
  prompt: "从圆环上的红色出发，穿过圆心一直走到对面，你碰到了什么颜色？",
  essence: "在这张绘画用的色相环上，红色正对绿色，蓝色正对橙色。这样隔着圆心相对的两种颜色，叫互补色。",
  svg: `<svg viewBox="0 0 320 200"><g>${["#d64541","#e05b31","#e88722","#eda935","#efce44","#97b543","#368154","#2a908d","#3a6ea5","#5b5ea6","#844d99","#b44278"].map((c,i)=>{const a1=(i*30-90)*Math.PI/180,a2=((i+1)*30-90)*Math.PI/180;return `<path d="M115 100 L${(115+72*Math.cos(a1)).toFixed(1)} ${(100+72*Math.sin(a1)).toFixed(1)} A72 72 0 0 1 ${(115+72*Math.cos(a2)).toFixed(1)} ${(100+72*Math.sin(a2)).toFixed(1)} Z" fill="${c}"/>`}).join("")}</g><line x1="134" y1="30" x2="96" y2="170" stroke="#2b2620" stroke-width="2" stroke-dasharray="5 4"/><circle cx="115" cy="100" r="30" fill="#faf5ea"/><rect x="218" y="48" width="72" height="44" fill="#d64541"/><rect x="218" y="92" width="72" height="44" fill="#368154"/><text x="230" y="162" font-size="13" fill="#2b2620">红 ↔ 绿</text><text x="115" text-anchor="middle" y="105" font-size="13" fill="#2b2620">色相环</text></svg>`,
  explain: "图中采用传统绘画的红、黄、蓝色相环。沿直径从红色穿过圆心，对面是绿色。同样的方法还能找到蓝与橙、黄与紫。换用其他色彩模型，互补关系也可能不同。",
  question: "把色相环分成十二等份，从蓝色开始，沿圆周走几格能找到补色？",
  answer: "走六格，正好转过半圈，也就是 180°。图中蓝色的对面是橙色。",
  aesthetic: "比较右边的两块颜色和圆环上的红绿两格。颜色相同，接触的边界有什么不同？"
},
{
  id: "negative-space", form: "diagram", subject: "艺术", accent: "#c0392b",
  topic: "构图", sources: [
    ["普林斯顿大学艺术博物馆 · 正空间与负空间（第 7 页）", "https://static.artmuseum.princeton.edu/asian-art/docs/chinese_landscape_resource.pdf#page=7"],
    ["王维《山居秋暝》", "https://zh.wikisource.org/zh/山居秋暝"]
  ],
  title: "画里的空白有什么用？", keywords: "留白：空也是形",
  related: ["yixiang", "complementary"],
  prompt: "用手遮住红日和山脊之间的天空。这幅画看起来还像原来那么开阔吗？",
  essence: "山脊和红日之间虽然没有画上东西，空出来的地方却让我们看到了天空，也让红日和山拉开了距离。",
  svg: `<svg viewBox="0 0 320 200"><rect x="25" y="18" width="270" height="164" fill="#fdfaf2" stroke="#2b2620" stroke-width="1.5"/><path d="M25 150 Q90 118 150 138 T295 128 L295 182 L25 182 Z" fill="#2b2620" opacity=".82"/><circle cx="248" cy="58" r="17" fill="#b03a2e"/><path d="M52 66 q9 -7 18 0 q9 -7 18 0" stroke="#2b2620" fill="none" stroke-width="1.8"/><text x="42" y="46" font-size="14" fill="#2b2620" font-family="'Noto Serif SC','Songti SC',serif">空山新雨后</text></svg>`,
  explain: "看这幅图，山的轮廓、红日和飞鸟占据了画面的一部分。它们周围的区域叫负空间。顺着山脊向右看，山的上缘也是天空的下缘。画山的同时，天空的形状也就定了下来。",
  question: "如果把整条山脊往上移，红日的位置不动，它们之间的空白会怎样变化？",
  answer: "只要山脊还在红日下方，两者之间的空白就会变窄。山的面积增加，留给天空的面积相应减小。",
  aesthetic: "让视线沿着红日和山脊之间的空白走一遍，看看哪一段最窄。"
},
{
  id: "binary", form: "diagram", subject: "计算机", accent: "#2a7f7f",
  topic: "数据表示", sources: [
    ["《Introduction to Computer Science》5.3　二进制表示", "https://openstax.org/books/introduction-computer-science/pages/5-3-machine-level-information-representation"]
  ],
  title: "只用 0 和 1 怎么表示数字？", keywords: "二进制的位值",
  related: ["recursion", "golden-ratio"],
  prompt: "六盏灯只能亮或灭。假如亮着的灯算 1，熄灭的算 0，怎么用它们表示 45？",
  essence: "从右往左，每个位置依次值 1、2、4、8、16、32。只把写着 1 的位置加起来，图里就是 32 + 8 + 4 + 1 = 45。这种写法叫二进制。",
  svg: `<svg viewBox="0 0 320 200">${[1,0,1,1,0,1].map((b,i)=>{const x=38+i*42;return `<rect x="${x}" y="52" width="36" height="48" rx="4" fill="${b?"#2a7f7f":"#efe7d6"}" stroke="#2a7f7f" stroke-width="1.5"/><text x="${x+18}" y="84" font-size="24" text-anchor="middle" fill="${b?"#fff":"#2b2620"}" font-family="monospace">${b}</text><text x="${x+18}" y="122" font-size="13" text-anchor="middle" fill="#666">${2**(5-i)}</text>`}).join("")}<text x="160" text-anchor="middle" y="158" font-size="16" fill="#2b2620">101101₂ = 32+8+4+1 = 45</text><text x="160" text-anchor="middle" y="40" font-size="13" fill="#666">位值（2 的幂）</text></svg>`,
  explain: "二进制每一位只能写 0 或 1。从个位向左，位值依次是 1、2、4、8、16、32……读 101101₂ 时，只把数字为 1 的各位对应的位值相加，得到 32 + 8 + 4 + 1 = 45。",
  question: "从右数第二格原来是 0。把它换成 1，原来的 45 会变成多少？",
  choices: ["46", "47", "55"], correct: 1,
  hint: "看看右边第二格下面的数字。把这一格点亮，就多了这么多。",
  answer: "变成 47。右边第二格代表 2，所以要在 45 上加 2。",
  aesthetic: "把绿色格子下方的数相加。若从右边数第二格也变绿，结果会增加多少？"
},
{
  id: "recursion", form: "diagram", subject: "计算机", accent: "#2a7f7f",
  topic: "算法", sources: [
    ["Runestone · Visualizing Recursion　用递归画树", "https://author.runestone.academy/ns/books/published/httlacs/intro-recursion_visualizing-recursion.html"]
  ],
  title: "怎么用递归画出一棵树？", keywords: "用递归画一棵树",
  related: ["binary", "phyllotaxis"],
  prompt: "用手遮住树干和一边的树枝。剩下的半棵树，看起来像不像一棵更小的树？",
  essence: "先画一根树枝，再从末端画两根短一些的树枝。每根新枝都照这个办法继续分叉。程序让画树枝的步骤再次调用自己，就叫递归。记得规定画到哪一层停下。",
  svg: `<svg viewBox="0 0 320 200">${(()=>{let s="";const branch=(x,y,len,ang,d)=>{if(d===0)return;const x2=x+len*Math.cos(ang),y2=y+len*Math.sin(ang);s+=`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${d>3?"#5d4037":"#4a7c59"}" stroke-width="${(d*0.7).toFixed(1)}" stroke-linecap="round"/>`;branch(x2,y2,len*0.72,ang-0.42,d-1);branch(x2,y2,len*0.72,ang+0.42,d-1)};branch(160,188,52,-Math.PI/2,8);return s})()}</svg>`,
  explain: "递归指函数直接或间接地调用自己。画这棵树时，每画完一根枝条，就从末端向左右各画一棵更小的树。子枝长度取上一层的 72%，每次调用时剩余层数减一，减到零就停止。",
  question: "主干算第一层。第八层有多少根枝条？如果层数一直不减，会怎样？",
  answer: "每层的枝条数翻倍，第八层有 2⁷ = 128 根。如果剩余层数不减，程序就会不断调用自己，直到超出调用栈的容量。",
  aesthetic: "挑一根褐色的树枝当作主干，看看它上面的分叉和整棵树有哪些相似之处。"
},
{
  id: "spacing", form: "diagram", subject: "心理学", accent: "#b03a2e",
  topic: "学习与记忆", sources: [
    ["《Psychology 2e》8.3　遗忘", "https://openstax.org/books/psychology-2e/pages/8-3-problems-with-memory"],
    ["《Psychology 2e》8.4　记忆策略", "https://openstax.org/books/psychology-2e/pages/8-4-ways-to-enhance-memory"],
    ["Cepeda 等（2006）分散练习与言语回忆综述", "https://wixtedlab.ucsd.edu/publications/wixted/Cepeda_et_al_%282006%29.pdf"]
  ],
  title: "为什么分开几次学更容易记住？", keywords: "遗忘曲线与间隔效应",
  related: ["recursion", "binary"],
  prompt: "周五要听写，只有半小时练习时间。一次练完，还是分几天、每次练一会儿？",
  essence: "总时间一样，分开几次练习，通常能记得更久。图中的红点是复习的时刻。每隔一段时间，再试着回想一次。",
  svg: `<svg viewBox="0 0 320 200"><line x1="42" y1="18" x2="42" y2="162" stroke="#2b2620" stroke-width="1.5"/><line x1="42" y1="162" x2="300" y2="162" stroke="#2b2620" stroke-width="1.5"/><path d="M92 118 Q121 146 300 152" fill="none" stroke="#736c61" stroke-width="2" stroke-dasharray="5 4"/><path d="M42 30 Q66 92 92 118 L92 34 Q128 96 158 116 L158 36 Q200 92 232 110 L232 38 Q272 84 300 98" fill="none" stroke="#b03a2e" stroke-width="2.5"/><g fill="#b03a2e"><circle cx="92" cy="118" r="4"/><circle cx="158" cy="116" r="4"/><circle cx="232" cy="110" r="4"/></g><g font-size="12" fill="#2b2620"><text x="77" y="181">复习</text><text x="145" y="181">复习</text><text x="220" y="181">复习</text><text x="274" y="181">时间</text><text x="8" y="34">记忆</text><text x="8" y="50">保持</text><text x="244" y="35">分散复习</text><text x="245" y="127" fill="#665d51">不复习</text></g></svg>`,
  explain: "艾宾浩斯通过重新学习无意义音节来研究记忆保持，观察到遗忘先快后慢。另一个问题是怎样安排练习。研究发现，把练习分散到不同时间，通常比集中在一起更有利于日后的回忆。合适的间隔和想记多久有关。图中曲线只示意复习前后的变化，不代表个人测量结果。",
  question: "复习一组生词，总共用半小时。怎样安排才算分散练习？",
  answer: "例如今天学 10 分钟，明天和几天后各复习 10 分钟。关键在于把练习分开，具体间隔可以根据记忆情况和需要记住的时长调整。",
  aesthetic: "红点表示复习时刻。比较红线和灰色虚线，它们表示有无复习，不能用来直接比较两种复习计划。"
},
{
  id: "methane", form: "scene-3d", subject: "化学", accent: "#97532f",
  topic: "分子结构", sources: [
    ["《Organic Chemistry》1.6　甲烷的结构（图 1.12）", "https://openstax.org/books/organic-chemistry/pages/1-6-sp3-hybrid-orbitals-and-the-structure-of-methane"]
  ],
  title: "甲烷分子里的氢原子怎样排列？", keywords: "分子的形状",
  related: ["platonic-solids", "ice"],
  preview: "把纸上的十字和能转动的分子放在一起看看。",
  prompt: "纸上画的甲烷像个十字。拖动右边的模型，四个橙色小球真的都能平放在桌面上吗？",
  essence: "中间的碳原子连着四个氢原子。把四个氢原子用虚线连起来，能围出四个三角形的面。这种立体形状叫正四面体。",
  svg: `<svg viewBox="0 0 320 200"><path d="M71 53 238 36 185 168 129 117Z M71 53 185 168 M238 36 129 117" fill="none" stroke="#97532f" stroke-dasharray="4 4"/><path d="M71 53 156 94 238 36 M129 117 156 94 185 168" stroke="#544439" stroke-width="6" fill="none"/><path d="M127 80Q151 50 182 76" fill="none" stroke="#b03a2e" stroke-width="2"/><text x="130" y="32" fill="#b03a2e" font-size="15">109.5°</text><circle cx="156" cy="94" r="21" fill="#302923"/><g fill="#cb804b" stroke="#97532f"><circle cx="71" cy="53" r="15"/><circle cx="238" cy="36" r="14"/><circle cx="129" cy="117" r="11"/><circle cx="185" cy="168" r="17"/></g></svg>`,
  explain: "甲烷（CH₄）中，碳原子在正四面体的中心，四条碳氢键等长。转动模型，看看投影中的夹角怎样变化。实际的 H–C–H 键角都约为 109.5°，红弧标出了其中一个。",
  question: "如果四个氢原子排在同一平面的正方形四角，碳在中心，键角还会都相等吗？",
  answer: "不会。相邻两条键成 90°，相对的两条键成 180°。正四面体排列时，任意两条键的夹角都相同。",
  aesthetic: "只看深色实线，能数出四条碳氢键。再看细虚线，能认出外面的正四面体。虚线只标形状，氢原子之间没有成键。"
},
{
  id: "earth", form: "scene-3d", subject: "地理", accent: "#24665f",
  topic: "地球运动", sources: [
    ["《Astronomy 2e》4.1　地球与天空", "https://openstax.org/books/astronomy-2e/pages/4-1-earth-and-sky"],
    ["《Astronomy 2e》4.2　四季与地轴倾斜", "https://openstax.org/books/astronomy-2e/pages/4-2-the-seasons"],
    ["联合国粮农组织《作物蒸散量》第 3 章　昼长计算", "https://www.fao.org/4/X0490e/x0490e07.htm"]
  ],
  title: "哪里会一整天都不天亮？", keywords: "地球自转与昼夜 极夜 极昼 太阳不落山",
  related: ["seasons", "moon"],
  preview: "跟着一个红点，从赤道去北极圈里过冬至。",
  prompt: "冬至这天，先看赤道上的红点，再选北纬 70°。地球转一圈，红点都能转到亮处吗？",
  heading: "红点为什么一直在暗处？",
  essence: "地球斜着自转。北半球冬至时，北极朝远离太阳的方向倾斜。北纬 70° 的红点转了一整圈也没到亮处。像这样太阳一整天都在地平线以下，就叫极夜。",
  svg: `<svg viewBox="0 0 320 200">
    <defs>
      <radialGradient id="day" cx="18%" cy="37%" r="75%"><stop stop-color="#e8e9bf"/><stop offset="1" stop-color="#508777"/></radialGradient>
      <radialGradient id="night" cx="36%" cy="40%" r="72%"><stop stop-color="#34605c"/><stop offset="1" stop-color="#102c35"/></radialGradient>
    </defs>
    <path stroke="#a3652b" stroke-width="1.6" fill="none" d="M16 72H77l-7-4m7 4-7 4M16 100H77l-7-4m7 4-7 4M16 128H77l-7-4m7 4-7 4"/>
    <circle cx="166" cy="100" r="75" fill="url(#day)"/><path d="M166 25a75 75 0 0 1 0 150Z" fill="url(#night)"/>
    <g transform="translate(166 100) rotate(23.5)" fill="none">
      <g stroke="#528979" stroke-width=".8">
        <ellipse rx="37.5" ry="75"/><ellipse rx="65" ry="75"/>
        <path d="M-65-37.5H65M-65 37.5H65M-37.5-65H37.5M-37.5 65H37.5"/>
      </g>
      <path d="M-75 0H75" stroke="#e4e6ba" stroke-width="1.3"/>
      <path stroke="#a43322" stroke-width="2" d="M0-104V-75M0 75V104"/><path stroke="#be5e3b" stroke-width="1.4" stroke-dasharray="3 3" d="M0-75V75"/>
    </g>
    <path d="M166 2V25" stroke="#665d51" stroke-dasharray="3 2"/><path d="M166 14a86 86 0 0 1 34.3 7.1" stroke="#a43322" fill="none"/>
    <g font-size="15" text-anchor="middle"><text x="238" y="28" fill="#923125">23.5°</text><text x="130" y="106" stroke="#bfd2a7" stroke-width="5" paint-order="stroke" fill="#163e39">昼</text><text x="202" y="106" stroke="#24474b" stroke-width="5" paint-order="stroke" fill="#fffdf6">夜</text></g>
  </svg>`,
  explain: "地球自西向东转。图中太阳光从左边照来，昼夜的分界叫晨昏线。看赤道上的红点，从亮处转入暗处是日落，反过来是日出。地轴与公转轨道平面的垂线约成 23.5°。北半球冬至时，北极背向太阳，北纬 70° 的红点整圈都在暗处，南纬 70° 则整圈都在亮处。图中以太阳中心越过地平线为准，忽略大气折射和地形遮挡。",
  question: "仍在北半球冬至这天，把红点换到南纬 70°，那里会怎样？",
  choices: ["一直是白天", "一直是黑夜", "白天黑夜各半"], correct: 0,
  hint: "把图下方的地点换成南纬 70°。红点转到地球背面时，也可以读一读图下的提示。",
  answer: "一直是白天。这时南极朝向太阳，南纬 70° 的红点整圈都在亮处，这叫极昼。",
  aesthetic: "看晨昏线和经线。明暗分界留在原处，经线却随地球一起转。用固定的光照作参照，就能看出地表在移动。"
},
{
  id: "platonic-solids", form: "scene-3d", subject: "数学", accent: "#b8860b",
  topic: "立体几何", sources: [
    ["《Discrete Mathematics: An Open Introduction》4.3　平面图与欧拉公式", "https://discrete.openmathbooks.org/preview/sec_planar.html"],
    ["MathWorld · 五种正多面体的顶点、棱和面", "https://mathworld.wolfram.com/PlatonicSolid.html"]
  ],
  title: "换个立体形状，答案还是 2 吗？", keywords: "正多面体",
  related: ["methane", "cell-size"],
  preview: "从一颗骰子开始，数一数它有多少个角、多少条棱。",
  prompt: "想想一颗骰子。转动正方体，数一数它有几个角、几条棱、几个面。换一种形状，算式的结果变了吗？",
  essence: "正方体有 8 个顶点、12 条棱和 6 个面。算一算，8 − 12 + 6 = 2。换成另外四种正多面体，顶点数减棱数再加面数，得到的也都是 2。",
  svg: `<svg viewBox="0 0 320 200"><g stroke="#5c421a" stroke-width="2" stroke-linejoin="round"><path d="M90 53 177 25 230 60 143 88Z" fill="#f5dfa4"/><path d="M90 53 143 88V175L90 140Z" fill="#b27722"/><path d="M143 88 230 60V147L143 175Z" fill="#e8b855"/><path d="M177 25V112L90 140M177 112 230 147" fill="none" stroke-dasharray="4 5"/></g></svg>`,
  explain: "这里讨论凸正多面体。它的每个面都是全等的正多边形，每个顶点相接的面数也一样。转一转正方体，数出顶点 V、棱 E 和面 F，别漏掉背面。再换一种，看看哪一个结果始终不变。欧拉公式对所有凸多面体都成立。",
  question: "正四面体有 4 个顶点和 4 个面。它有几条棱？",
  choices: ["4 条", "6 条", "8 条"], correct: 1,
  hint: "每个面有三条边。两个面共用的那条棱，会不会被数了两次？",
  answer: "有 6 条。四个三角形一共能数到 12 条边，但每条棱都被两个面共用，所以要除以 2。",
  aesthetic: "同一种赭黄，朝向光源的面更亮。即使不画阴影，明暗交界处也能看出相邻两个面的折角。"
},
{
  id: "leaf-green", form: "diagram", subject: "生物", accent: "#4a7c59",
  topic: "光合作用", sources: [
    ["《Biology 2e》8.2　叶绿素的吸收光谱（图 8.14）", "https://openstax.org/books/biology-2e/pages/8-2-the-light-dependent-reactions-of-photosynthesis"]
  ],
  title: "叶子为什么是绿色的？", keywords: "绿叶 树叶 叶片为什么是绿色的",
  related: ["carbon", "sky"],
  prompt: "把一片绿叶举到亮窗前，再拿到白纸前。两次看到的绿光，走的是同一条路吗？",
  essence: "阳光里有很多种颜色。叶子里的叶绿素吸收的红光和蓝光较多，吸收的绿光较少。反射回来和穿过叶子的光里，绿光就比较显眼。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <path fill="#93b56d" stroke="#2b6945" d="M70 132Q111 68 253 93Q214 162 70 132Z"/>
    <path fill="none" stroke="#e9ecc0" d="M70 132L253 93M130 119L143 98M130 119L160 135M179 109L193 94M179 109L205 123"/>
    <path stroke="#b03a2e" d="M64 40l71 70"/><path stroke="#386aaa" d="M81 40l62 68"/>
    <path stroke="#174629" d="M72 40l68 70 74-70m-16 3 16-3-3 16M140 110l59 55m-15-1 15 1-2-14"/>
    <text x="71" y="29">白光</text><text x="236" y="31">反射的绿光</text><text x="239" y="180">透过的绿光</text>
  </svg>`,
  explain: "光照到绿叶上，有些光被吸收，有些被反射，还有些穿过叶片。叶绿素对不同颜色的光吸收程度不同。在白光下，反射回来的光里绿色成分相对突出，所以我们看见绿色。把叶子举到亮处，透过来的光也常带着绿色。叶片也会吸收一部分绿光。",
  question: "从叶子的背面也能看见透过来的绿光。叶子把所有绿光都反射回去了吗？",
  choices: ["全部反射了", "只反射了一部分"], correct: 1,
  hint: "再看穿过叶子向下的那支绿色箭头。它代表的绿光去了哪里？",
  answer: "只有一部分被反射。还有一些绿光穿过叶子，也有一些被叶子吸收了。"
},
{
  id: "carbon", form: "diagram", subject: "生物", accent: "#4a7c59",
  topic: "光合作用", sources: [
    ["《Biology 2e》8.3　碳固定与糖的合成", "https://openstax.org/books/biology-2e/pages/8-3-using-light-energy-to-make-organic-molecules"],
    ["《Biology 2e》30.5　水分运输和气孔调节", "https://openstax.org/books/biology-2e/pages/30-5-transport-of-water-and-solutes-in-plants"],
    ["《Biology 2e》3.2　碳水化合物与纤维素", "https://openstax.org/books/biology-2e/pages/3-2-carbohydrates"]
  ],
  title: "树干里的碳从哪里来？", keywords: "树木 植物生长 木头",
  related: ["stomata", "energy"],
  prompt: "一棵小树长成了大树。木头里的碳，主要是树根从土里吸来的，还是叶片从空气里得到的？",
  essence: "叶片从空气中吸收二氧化碳，借助阳光，用二氧化碳和水制造糖。树再用糖里的碳造出纤维素，木头里就有了这些碳。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <circle cx="58" cy="49" r="18" fill="#efc46b" stroke="#b5792a"/>
    <path stroke="#b5792a" d="M78 67l24 23-2-11m2 11-12-2"/>
    <path fill="#719961" stroke="#366048" d="M152 136Q90 154 76 95Q142 82 152 136Z"/>
    <path stroke="#366048" d="M87 101L152 136V177M152 135Q153 97 180 82"/>
    <path fill="#a1b77c" stroke="#366048" d="M159 106Q152 55 216 58Q208 108 159 106Z"/>
    <path stroke="#366048" d="M159 106L205 66"/>
    <path stroke="#a43322" d="M150 39l30 22-2-10m2 10-11 1M193 111h47l-8-6m8 6-8 6M255 130v24l-6-8m6 8 6-8"/>
    <text x="143" y="26">二氧化碳</text><text x="48" y="81">光能</text><text x="258" y="116">糖</text><text x="254" y="175">纤维素</text><text x="110" y="176">水</text><path stroke="#3a6ea5" d="M128 171v-23l-5 7m5-7 5 7"/>
  </svg>`,
  explain: "一棵小树长成大树，木材里的碳怎样进入树体？二氧化碳通过气孔进入叶片。叶绿体利用光能，把二氧化碳中的碳固定下来，合成糖类。糖被运到生长的部位，一部分用来制造细胞壁里的纤维素。根吸收的水和矿质元素也参与树木生长。",
  question: "树根能吸到充足的水和矿质元素，如果一直没有二氧化碳，能单靠这些原料制造新的糖吗？",
  answer: "不能。水和矿质元素无法替代二氧化碳提供光合作用固定的碳。短时间内，树还可以动用原先储存的有机物。"
},
{
  id: "stomata", form: "diagram", subject: "生物", accent: "#4a7c59",
  topic: "植物水分", sources: [
    ["《Biology 2e》30.5　水分运输和气孔调节", "https://openstax.org/books/biology-2e/pages/30-5-transport-of-water-and-solutes-in-plants"],
    ["《Biology 2e》8.1　光合作用概述", "https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis"]
  ],
  title: "叶片上的气孔为什么会开合？", keywords: "蒸腾 气体交换 叶子",
  related: ["xylem", "wilt"],
  prompt: "叶片上有许多小孔。看左图的箭头，谁从小孔进去，谁又从里面跑了出来？",
  heading: "叶子开一道缝，会失去什么？",
  essence: "这道小缝叫气孔。两边的细胞吸水时，小缝通常会张开。二氧化碳进来了，水蒸气也更容易跑出去。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <g stroke="#467554" fill="#a6c48b"><path d="M67 44C6 44 6 138 67 138C85 138 85 114 68 113C43 113 43 69 68 69C85 69 85 44 67 44ZM101 44C162 44 162 138 101 138C83 138 83 114 100 113C125 113 125 69 100 69C83 69 83 44 101 44Z"/>
    <path d="M247 44C181 37 181 145 247 138Q242 91 247 44ZM251 44C317 37 317 145 251 138Q256 91 251 44Z"/></g>
    <path stroke="#9e3d2c" d="M81 30V96l-5-8m5 8 5-8"/><path stroke="#316693" d="M89 105V39l-5 8m5-8 5 8"/>
    <text x="51" y="22">CO₂ 入</text><text x="126" y="30">水汽出</text><text x="83" y="174">气孔张开</text><text x="249" y="174">气孔收窄</text>
  </svg>`,
  explain: "在叶片表面，成对的保卫细胞围出一条小缝。保卫细胞吸水膨胀时，小缝通常张开。叶片进行光合作用、外界空气较干时，二氧化碳通过气孔向内扩散，水蒸气则向外扩散。缺水时，许多植物会缩小气孔开度，减慢失水。",
  question: "炎热干燥时关闭气孔能保水，代价是什么？",
  answer: "外界二氧化碳进入叶片的速度也会降低，光合作用可能因此受到限制。"
},
{
  id: "xylem", form: "diagram", subject: "生物", accent: "#4a7c59",
  topic: "植物水分", sources: [
    ["《Biology 2e》30.5　水分运输和气孔调节", "https://openstax.org/books/biology-2e/pages/30-5-transport-of-water-and-solutes-in-plants"]
  ],
  title: "水怎么从树根爬到树梢？", keywords: "树木吸水 蒸腾作用 导管",
  related: ["stomata", "clouds"],
  prompt: "树根在土里，最高的叶片却在树顶。顺着蓝线找一找，水从哪里进，又从哪里出去？",
  essence: "叶片里的水不断蒸发，拉着下面的水往上走。树干里有许多细管，管里的水连成一列，把这股拉力一直传到根部。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <path fill="#a7bc83" stroke="#436d4c" d="M120 109Q81 124 72 95Q31 100 47 68Q41 45 74 46Q97 15 128 42Q161 25 170 53Q216 67 180 95Q175 114 133 108Z"/>
    <path fill="#c8a575" stroke="#765339" d="M94 177Q132 150 113 82L130 88Q122 154 162 177L126 163Z"/>
    <path stroke="#886745" d="M22 157H290M115 167L60 187M145 168L200 187"/>
    <path stroke="#28618b" d="M72 179L122 158V63l-6 12m6-12 6 12M88 66Q67 49 86 22l-10 4m10-4 2 10M148 63Q182 49 169 17l-4 10m4-10 11 6"/>
    <path stroke="#335741" stroke-dasharray="3 4" d="M133 128H221M177 39H221"/>
    <text x="250" y="44">蒸腾</text><text x="250" y="133">木质部</text><text x="251" y="182">根吸水</text>
  </svg>`,
  explain: "水从叶肉细胞湿润的细胞壁表面蒸发，水蒸气经气孔离开叶片。细胞壁细孔里的水面变得更弯，产生拉动水的张力。水分子彼此吸引，使木质部里的水能连成水柱。上端的水被拉走，下方的水跟着补上，根再从土壤中吸水。",
  question: "空气变得更湿，如果温度和气孔开度不变，这股拉力通常怎样变化？",
  answer: "叶片内外的水蒸气浓度差减小，蒸腾减慢，蒸腾产生的拉力通常也会减弱。"
},
{
  id: "wilt", form: "diagram", subject: "生物", accent: "#4a7c59",
  topic: "植物水分", sources: [
    ["《Biology 2e》5.2　渗透与膨压（图 5.14）", "https://openstax.org/books/biology-2e/pages/5-2-passive-transport"],
    ["《Biology 2e》30.5　水分运输和气孔调节", "https://openstax.org/books/biology-2e/pages/30-5-transport-of-water-and-solutes-in-plants"],
    ["亚利桑那大学 · 生菜怎样恢复脆度", "https://extension.arizona.edu/publication/tips-eating-more-lettuce"]
  ],
  title: "植物缺水为什么会打蔫？", keywords: "萎蔫 蔫了 枯萎",
  related: ["stomata", "cell-size"],
  prompt: "放大两片叶子里的细胞，看看蓝色的部分。哪一边更大？",
  heading: "水怎么撑起叶子？",
  essence: "叶子里有许多小小的细胞。根吸到的水沿着茎来到叶子里，进入细胞。图中蓝色的部分叫液泡，吸水后会变大。一个个细胞从里面把外壁撑紧，叶子就挺起来了。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <g fill="#dce5c3" stroke="#4d784d" stroke-width="4"><rect x="29" y="35" width="106" height="113" rx="18"/><rect x="185" y="35" width="106" height="113" rx="18"/></g>
    <g fill="#9acbd3" stroke="#367082"><rect class="vacuole" x="194" y="44" width="88" height="95" rx="24"/><ellipse cx="82" cy="91" rx="30" ry="33"/></g>
    <path class="pressure" transform="translate(156)" stroke="#275675" d="M82 64V39m-5 7 5-7 5 7M82 118v26l-5-7m5 7 5-7M108 91h23l-7 5m7-5-7-5M56 91H33l7 5m-7-5 7-5"/>
    <text x="82" y="96">液泡</text><text x="238" y="96">液泡</text><text x="82" y="176">缺水 · 叶子软</text><text x="238" y="176">吸水 · 叶子挺</text>
  </svg>`,
  explain: "叶片蒸腾失水比根吸水快时，叶肉细胞会逐渐失水。充水时，细胞里的大液泡把细胞内容物向外撑，细胞壁限制它继续膨胀。这种向外的压力叫膨压。水分减少，液泡缩小，膨压降低，叶片就可能软下来。图中演示的是轻度缺水。如果根或叶片已经严重受损，浇水也未必能让花恢复。",
  question: "一片生菜刚因为失水变软。把它泡在冰水里约 15 分钟，你猜会怎样？",
  choices: ["会更脆些", "会更软些", "一定不变"], correct: 0,
  hint: "生菜摘下来以后，叶片里的细胞还活着。回头看看右图，细胞吸水后会发生什么变化？",
  answer: "它往往会变脆些。生菜离开了根，叶片里的细胞仍能吸水。只要细胞没受严重损伤，叶子就有机会重新挺起来。"
},
{
  id: "cell-size", form: "interactive-2d", subject: "生物", accent: "#4a7c59",
  topic: "细胞结构", sources: [
    ["《Biology 2e》4.2　细胞大小与表面积", "https://openstax.org/books/biology-2e/pages/4-2-prokaryotic-cells"]
  ],
  title: "为什么多数细胞都很小？", keywords: "表面积体积比 细胞大小",
  related: ["wilt", "platonic-solids"],
  preview: "放大一个方块，看看外面的面积能不能跟上里面的体积。",
  prompt: "把右边方块的边长调到 2。和左边比，外面的面积变成几倍？里面的体积呢？",
  essence: "边长变成两倍，外面的面积变成四倍，里面的体积却变成八倍。细胞靠表面的膜进出物质。形状不变时，细胞越大，每一份体积能分到的表面就越少。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <g stroke="#3a674a"><path fill="#a0bf89" d="M46 84l36 10v36l-36-10ZM169 58l72 20v72l-72-20Z"/>
    <path fill="#568362" d="M82 94l22-14v36l-22 14ZM241 78l44-28v72l-44 28Z"/>
    <path fill="#e3e9bd" d="M46 84l22-14 36 10-22 14ZM169 58l44-28 72 20-44 28Z"/>
    <path stroke-dasharray="3 3" stroke-width="1" d="M205 140V68l44-28M169 94l72 20 44-28M191 44l72 20v72"/></g>
    <text x="76" y="56">棱长 1</text><text x="173" y="27">棱长 2</text><text x="76" y="178">面积 6 · 体积 1</text><text x="228" y="178">面积 24 · 体积 8</text>
  </svg>`,
  explain: "细胞通过细胞膜和外界交换物质。把细胞简化成立方体，图中用同一长度单位比较。棱长从 1 增到 2，表面积从 6 增到 24，体积却从 1 增到 8。表面积与体积的比值减半，单位体积可用的交换面积减少。这是限制细胞大小的因素之一，有些细胞会用扁平的形状或表面突起来增大交换面积。",
  question: "把一个大方块切成八个小方块，再把它们分开。露在外面的总面积怎么变？",
  choices: ["变小", "不变", "变大"], correct: 2,
  hint: "切开方块后，多出来的切面也能摸到了。算面积时，别忘了它们。",
  answer: "会变大。原来藏在里面的切面也露出来了。如果沿三个方向各对半切一次，总面积就变成原来的两倍。"
},
{
  id: "energy", form: "diagram", subject: "生物", accent: "#4a7c59",
  topic: "生态系统", sources: [
    ["《Biology 2e》46.2　生态系统的能量流动", "https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems"]
  ],
  title: "食物链越往上，能量为什么越少？", keywords: "能量金字塔 营养级",
  related: ["carbon", "leaf-green"],
  prompt: "兔子吃草，狐狸吃兔子。草里储存的能量，最后能全部传给狐狸吗？",
  essence: "兔子不会吃掉所有的草。吃进去的能量，有些随粪便排出，有些用来活动、维持体温。只有留在兔子身体里的那部分，才有机会传给狐狸。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <path d="M28 157L69 109H251L292 157Z" fill="#859f65"/><path d="M75 102L112 59H208L245 102Z" fill="#cda768"/><path d="M118 52L160 5L202 52Z" fill="#ad624a"/>
    <text x="160" y="139">生产者</text><text x="160" y="86">草食动物</text><text x="241" y="34">捕食者</text><path d="M193 30h17" stroke="#843929"/><text x="160" y="183">各营养级的能量（示意）</text>
  </svg>`,
  explain: "草把部分光能存进有机物。草食动物只吃掉其中的一部分，吃进去的也有一部分没被消化。吸收的能量中，又有一部分用于呼吸等生命活动，最终以热的形式散到环境里。留在新增生物量里的能量才可能继续传给捕食者。实际传递比例随生态系统和生物种类而变。",
  question: "没有被草食动物吃掉的草，其中的能量会凭空消失吗？",
  answer: "不会。草枯死后，其中的有机物还能为分解者等提供能量。沿着这条食物链向上传递的只是其中一部分。"
},
{
  id: "seasons", form: "diagram", subject: "地理", accent: "#24665f",
  topic: "地球运动", sources: [
    ["《Astronomy 2e》4.2　四季", "https://openstax.org/books/astronomy-2e/pages/4-2-the-seasons"]
  ],
  title: "南北半球的季节为什么相反？", keywords: "四季 春夏秋冬 夏至 冬至",
  related: ["earth", "moon"],
  prompt: "六月，北京的小朋友穿上了短袖，悉尼的小朋友却穿起了外套。图里哪一幅的北极朝太阳倾斜？",
  essence: "地球斜着绕太阳转。六月，北半球朝太阳倾斜，白天更长，阳光照得更直。南半球正好相反。半年后，两边换了过来。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <g stroke="#9e692e" fill="#f4cd79"><circle cx="160" cy="94" r="25"/><path d="M129 79H104l7-5m-7 5 7 5M129 110H104l7-5m-7 5 7 5M191 79h25l-7-5m7 5-7 5M191 110h25l-7-5m7 5-7 5"/></g>
    <g fill="#244849"><circle cx="58" cy="94" r="40"/><circle cx="262" cy="94" r="40"/></g><path fill="#a4c8ac" d="M58 54a40 40 0 0 1 0 80ZM262 54a40 40 0 0 0 0 80Z"/>
    <path stroke="#a43322" d="M36 145L80 43M240 145L284 43"/><path stroke="#f8e8c6" d="M22 78L94 110M226 78L298 110"/>
    <text x="82" y="33">北</text><text x="286" y="33">北</text><text x="160" y="100">太阳</text><text x="58" y="173">六月至日</text><text x="262" y="173">十二月至日</text>
  </svg>`,
  explain: "地球绕太阳公转时，倾斜的地轴在一年内大致指向同一方向。六月至日前后，北半球中纬度白昼较长，正午太阳也较高。同样一束阳光照到的地面面积较小，单位面积得到的能量更多。此时南半球中纬度恰好相反。半年后，两边交换。",
  question: "如果四季只由地球和太阳的距离决定，能解释南北半球同时一个是夏天、一个是冬天吗？",
  answer: "不能。南北半球随同一颗地球公转，到太阳的距离几乎相同，日照角度和白昼长度的季节变化却相反。"
},
{
  id: "moon", form: "interactive-2d", subject: "地理", accent: "#24665f",
  topic: "日月运动", sources: [
    ["《Astronomy 2e》4.5　月相与月球运动", "https://openstax.org/books/astronomy-2e/pages/4-5-phases-and-motions-of-the-moon"]
  ],
  title: "月亮为什么有圆缺？", keywords: "月亮为什么有时圆有时弯 月相 月牙 阴晴圆缺",
  related: ["earth", "seasons"],
  preview: "月球绕地球转一圈，月牙什么时候变圆？",
  prompt: "有时月亮像一把弯弯的镰刀。拖动滑杆，左图里被太阳照亮的那一半也变小了吗？",
  essence: "太阳总是照亮月球的大约一半，月食时例外。月球绕着地球转，我们能看到的亮面有时多、有时少，于是看到了满月和月牙。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <defs>
      <radialGradient id="shade" cx="38%" cy="34%" r="66%"><stop stop-color="#365961"/><stop offset="1" stop-color="#152e38"/></radialGradient>
      <radialGradient id="lit" cx="47%" cy="43%" r="58%"><stop stop-color="#fff5c7"/><stop offset=".75" stop-color="#f4d48d"/><stop offset="1" stop-color="#ce9747"/></radialGradient>
    </defs>
    <g fill="url(#shade)" stroke="#304a49" stroke-width=".9"><circle cx="43" cy="91" r="31"/><circle cx="121" cy="91" r="31"/><circle cx="199" cy="91" r="31" fill="url(#lit)"/><circle cx="277" cy="91" r="31"/></g>
    <path fill="url(#lit)" d="M121 61a30 30 0 0 1 0 60ZM277 61a30 30 0 0 0 0 60Z"/>
    <text x="43" y="150">新月</text><text x="121" y="150">上弦</text><text x="199" y="150">满月</text><text x="277" y="150">下弦</text><text x="160" y="31">从地球看月面（北向上）</text>
  </svg>`,
  explain: "左图从北侧俯看，右图把月面北方朝上。模型把轨道简化为圆，忽略月食，大小和距离不按比例。月球绕地球运行时，朝太阳的半球始终被照亮。新月时，月球在靠近太阳的方向，亮面大多背对我们。上弦和下弦时，从地球看，月球和太阳的方向约成直角，月面看起来亮了一半。满月时，亮面几乎正对我们。平常的月相变化和月球进入地球影子的月食有不同的成因。",
  question: "我们看到半圆的月亮时，太阳照亮了整个月球表面的多少？",
  choices: ["约四分之一", "约一半"], correct: 1,
  hint: "看看左边的小月球。右边只画出了从地球能看见的那一面。",
  answer: "约一半。我们只能看见朝向地球的那一面，这一面在上弦月和下弦月时正好一半亮、一半暗。"
},
{
  id: "clouds", form: "diagram", subject: "地理", accent: "#24665f",
  topic: "天气与水循环", sources: [
    ["NASA · 云是怎样形成的", "https://science.nasa.gov/kids/earth/how-do-clouds-form/"]
  ],
  title: "看不见的水蒸气怎么变成云？", keywords: "云是怎么形成的 水汽 凝结 降水",
  related: ["rain-shadow", "xylem"],
  prompt: "水蒸气看不见，云为什么看得见？顺着上升的箭头，看看水发生了什么变化。",
  essence: "湿空气上升时会变冷。冷到一定程度，水蒸气就能在细小的颗粒上凝成小水滴。许多小水滴或小冰晶聚在一起，散射阳光，我们就看到了云。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <path fill="#bad7db" d="M9 162Q44 150 85 162T164 162T245 162T311 162V191H9Z"/>
    <path stroke="#357592" d="M9 162Q44 150 85 162T164 162T245 162T311 162M49 148Q36 126 59 105T80 63l-5 13m5-13 8 10M91 148Q78 126 101 105T122 63l-5 13m5-13 8 10"/>
    <path fill="#fdfdf7" stroke="#376779" d="M58 63C23 62 33 26 64 32C73 1 117 8 122 31Q160 18 162 48Q162 64 144 63Z"/>
    <path stroke="#376779" stroke-dasharray="3 4" d="M143 39L216 57M142 57L203 101"/>
    <circle cx="248" cy="90" r="46" fill="#e0eef0" stroke="#376779"/>
    <g stroke="#36728a" fill="#98cfdf"><circle cx="232" cy="78" r="13"/><circle cx="268" cy="80" r="9"/><circle cx="251" cy="110" r="16"/></g>
    <path stroke="#805636" stroke-width="5" d="M232 78h.1M268 80h.1M251 110h.1"/>
    <text x="155" y="106">水蒸气</text><text x="155" y="129">上升冷却</text><text x="82" y="183">水面</text><text x="249" y="154">颗粒与水滴</text>
  </svg>`,
  explain: "空气上升时，周围气压降低，空气膨胀并冷却。温度降到一定程度，水蒸气就能在细小颗粒上凝结。大量微小的水滴聚在一起，散射光线，我们就看到了云。很冷的云中还可能有冰晶。",
  question: "晴天看不到云，是因为空气里一点水都没有吗？",
  answer: "空气里可以含有看不见的水蒸气。只有形成足够多的小水滴或冰晶，才会出现可见的云。"
},
{
  id: "rain-shadow", form: "diagram", subject: "地理", accent: "#24665f",
  topic: "天气与水循环", sources: [
    ["NASA 地球观测站 · 玻利维亚安第斯山脉的雨影", "https://science.nasa.gov/earth/earth-observatory/bolivian-andes-8830/"],
    ["NASA · 云是怎样形成的", "https://science.nasa.gov/kids/earth/how-do-clouds-form/"]
  ],
  title: "为什么一座山两侧雨量不同？", keywords: "地形雨 迎风坡 背风坡 气候",
  related: ["clouds", "seasons"],
  prompt: "风把湿空气从山的一边送到另一边。假如你住在山脚，哪一边更常需要带伞？",
  essence: "湿空气沿山坡上升，越升越冷，容易成云下雨。越过山顶后，空气沿坡下降，渐渐变暖，云就不容易形成了。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <path fill="#89ab88" d="M6 155L60 136L109 107L164 48V155Z"/><path fill="#d8b77c" d="M164 48L206 111L261 136L314 155H164Z"/>
    <path stroke="#45604a" d="M6 155L60 136L109 107L164 48L206 111L261 136L314 155"/>
    <path fill="#fffdf6" stroke="#426a79" d="M34 75C6 73 17 45 40 49C43 26 75 27 82 48Q115 36 115 64Q112 79 91 75Z"/>
    <path stroke="#2e7096" d="M39 85l-7 14m23-14-7 14m23-14-7 14m23-14-7 14m-30 7-7 14m23-14-7 14M98 40Q120 20 158 21l-9-6m9 6-9 6"/>
    <path stroke="#954927" d="M174 20C228 21 221 101 296 104l-8-7m8 7-9 6"/>
    <text x="61" y="179">迎风坡 · 多雨</text><text x="254" y="179">背风坡 · 较干</text><text x="269" y="56">下沉</text><text x="269" y="76">变暖</text>
  </svg>`,
  explain: "潮湿的气流遇到山脉，被迫沿迎风坡上升。空气冷却后，水蒸气凝结成云，可能降下雨雪。越过山顶时，气流已经失去部分水分。沿背风坡下沉时，空气受到压缩而升温，相对湿度下降，不容易形成降水。山后较干的区域称为雨影区。",
  question: "如果湿润气流换了方向，原本较干的那一坡一定还是背风坡吗？",
  answer: "不一定。迎风和背风取决于气流方向。当湿气从另一侧吹来，两坡的角色就可能对调。"
},
{
  id: "sky", form: "diagram", subject: "物理", accent: "#3a6ea5",
  topic: "光与颜色", sources: [
    ["NASA Space Place · 天空为什么是蓝色的", "https://spaceplace.nasa.gov/blue-sky/en/"]
  ],
  title: "天空为什么是蓝色的？", keywords: "蓝天 蓝色 晚霞 日落 天为什么是蓝的",
  related: ["dispersion", "leaf-green"],
  prompt: "晴天，离太阳很远的那片天空也亮着。原本朝地面来的阳光，怎么从旁边跑进了眼睛？",
  essence: "阳光碰到空气里的分子，有些光就改变了方向。蓝光比红光更容易这样散开，所以从天空各处照进眼睛的光里，蓝光很显眼。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <path d="M0 15H320V188H0Z" fill="#b7dbe5"/>
    <circle cx="45" cy="53" r="19" fill="#f6cf72" stroke="#af7e2c"/>
    <path stroke="#ae6033" d="M68 53H293l-10-5m10 5-10 5"/>
    <path stroke="#2b6093" d="M68 59H161L108 127l2-11m-2 11 11-4M161 59L227 152l-2-11m2 11-10-6M161 59l66-31-11-1m11 1-6 9"/>
    <circle cx="161" cy="57" r="5" fill="#315d86"/>
    <text x="154" y="40">空气分子</text><text x="68" y="114">散射光</text>
    <path fill="#50745b" d="M0 173Q84 159 166 177T320 165V188H0Z"/>
    <path fill="#fffdf6" stroke="#26464d" d="M210 165Q228 146 246 165Q228 183 210 165Z"/><circle cx="228" cy="164" r="6" fill="#26464d"/>
  </svg>`,
  explain: "阳光包含多种颜色。光经过大气时，空气分子会使一部分光改变传播方向，这叫散射。可见光中，蓝光的波长比红光短，受到的散射更强。晴天望向远离太阳的天空，从那个方向进入眼睛的散射光里，蓝色成分相对多。",
  question: "为什么日落时，太阳附近的天空常常偏红？",
  answer: "这时阳光斜穿大气，经过的路径较长。较多短波光在途中被散射到别处，沿原方向传来的光里红、橙成分相对增多。"
},
{
  id: "refraction", form: "diagram", subject: "物理", accent: "#3a6ea5",
  topic: "几何光学", sources: [
    ["《University Physics》第 3 卷 2.3　折射成像（图 2.14）", "https://openstax.org/books/university-physics-volume-3/pages/2-3-images-formed-by-refraction"]
  ],
  title: "为什么池水看起来比实际浅？", keywords: "水池 水变浅 视深 折射",
  related: ["dispersion", "sky"],
  prompt: "脸盆底有一枚硬币。加水后从斜上方看，硬币好像升高了。图里哪个位置才是真的？",
  essence: "硬币反射的光斜着穿过水面时转了弯。沿着进入眼睛的光线往回直直地看，就会觉得硬币在更浅的地方。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <path fill="#c2dfe5" d="M5 72H315V189H5Z"/><path stroke="#36778b" d="M5 72H315"/>
    <path stroke="#276481" d="M105 172L145 72L180 11M105 172L161 72L210 15"/>
    <path stroke="#a33325" stroke-dasharray="4 3" d="M145 72L113 128M161 72L113 128"/>
    <circle cx="113" cy="128" r="5" fill="#ae4536"/><circle cx="105" cy="172" r="6" fill="#355e73"/>
    <path stroke="#5c675f" stroke-dasharray="3 4" d="M145 32V116"/>
    <text x="42" y="61">水面</text><text x="62" y="133">看到的位置</text><text x="54" y="177">实际位置</text><text x="253" y="35">到眼睛</text><text x="244" y="106">虚线为反向延长线</text>
  </svg>`,
  explain: "从水下同一点反射出来的光，斜着进入空气时会偏离水面法线。眼睛沿出射光的方向反向延长，就像光从较浅的位置发出。接近竖直向下看平静的水面时，视深约等于实际深度除以水相对于空气的折射率，约为实际深度的四分之三。",
  question: "硬币在水面下 40 厘米。几乎竖直往下看，它看起来大约在水面下多少厘米？",
  choices: ["30 厘米", "40 厘米", "50 厘米"], correct: 0,
  hint: "从上面看，硬币好像升高了。选一个比实际深度小的数。",
  answer: "约 30 厘米。接近竖直往下看时，看到的深度约是实际深度的四分之三。斜着看时，这个比例会变。"
},
{
  id: "ice", form: "diagram", subject: "物理", accent: "#3a6ea5",
  topic: "物质与密度", sources: [
    ["《Biology 2e》2.2　水与冰的密度（图 2.14）", "https://openstax.org/books/biology-2e/pages/2-2-water"],
    ["《University Physics》第 1 卷 14.4　阿基米德原理与浮力", "https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy"]
  ],
  title: "冰为什么能浮在水面上？", keywords: "冰块 结冰 浮力 氢键",
  related: ["clouds", "xylem"],
  prompt: "冰块越化越小，为什么总有一小截露在水面上？",
  essence: "水结成普通的冰时，水分子之间留下了更多空隙。同样大的冰块比同样体积的水轻，所以冰只要一部分浸在水里，水就能把它托住。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <path fill="#c2dfe5" d="M7 64H313V183H7Z"/>
    <path d="M92 54H228V153H92Z" fill="#eef8f7" stroke="#386a81"/><path stroke="#386a81" d="M7 64H92M228 64H313"/>
    <path d="M92 64H228" stroke="#386a81" stroke-dasharray="4 4"/>
    <path stroke="#a43322" d="M160 104V166l-6-10m6 10 6-10"/><path stroke="#206855" d="M160 109V47l-6 10m6-10 6 10"/>
    <text x="160" y="30">浮力</text><text x="192" y="105">冰</text><text x="57" y="53">水面</text><text x="195" y="171">重力</text>
  </svg>`,
  explain: "在常压下，水结成普通冰时，氢键让水分子形成有较多空隙的晶体结构。相同质量的水结冰后体积增加，密度比周围的液态水低。冰块只需一部分浸入水中，排开水的重量就能和整块冰的重量相等，因此有一部分露出水面。",
  question: "把一块浮冰切成两半，放回这杯水里。两块冰会怎样？",
  choices: ["都浮着", "都沉底"], correct: 0,
  hint: "把冰块切开，它里面水分子的排列会跟着改变吗？",
  answer: "两块都浮着。每块冰变小了，也变轻了。和同样体积的水比，它们还是更轻。"
},
{
  id: "echo", form: "diagram", subject: "物理", accent: "#3a6ea5",
  topic: "声波", sources: [
    ["《College Physics 2e》17.2　声速、频率和波长", "https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength"]
  ],
  title: "怎样用回声估算距离？", keywords: "声音 声波 反射 测距",
  related: ["pendulum", "refraction"],
  prompt: "在远处的墙前拍一下手，过一会儿又听到一声。图里的两支箭头，哪一支代表回来的声音？",
  essence: "声音先跑到墙边，再反射回来。来回的路程是你到墙边距离的两倍，所以用声速乘以等到回声的时间，还要再除以二。常温下，声音在空气里每秒大约走 340 米。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <path fill="#b29976" d="M266 25h25v148h-25Z"/><path stroke="#4c4336" d="M266 25v148"/>
    <circle cx="44" cy="86" r="9" fill="#346687"/><path stroke="#346687" d="M44 98v32m-14-18 14-8 15-13m-15 39-14 24m14-24 12 24M68 82L266 82l-9-6m9 6-9 6"/>
    <path stroke="#a43322" d="M266 110H68l9-6m-9 6 9 6"/>
    <text x="159" y="68">发出声波</text><text x="159" y="136">反射回来</text><text x="159" y="176">往返路程 = 距离 × 2</text>
  </svg>`,
  explain: "面对一面远墙拍手，声波传到墙面，反射后又回到耳边。把拍手处和耳朵当作同一点，正对墙面时，往返路程约为到墙距离的两倍。用声速乘以等待时间，再除以 2，就得到距离。空气中的声速随温度变化，这里取约 340 米每秒。",
  question: "拍手后过了 1 秒才听到回声。墙离你大约多远？",
  choices: ["约 170 米", "约 340 米"], correct: 0,
  hint: "声音用一秒钟跑了一个来回。到墙边只需要跑一半的路。",
  answer: "约 170 米。声音在这一秒里走了大约 340 米，去和回各走了一半。"
}
];
