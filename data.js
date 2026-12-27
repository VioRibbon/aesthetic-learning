// 知美学习 · 知识卡数据
// scene 指向目录和正文共用的插画，form 决定书页上的图解形式。
window.CARDS = [
{
  id: "golden-ratio", form: "diagram", subject: "数学", accent: "#b8860b",
  scene: ["patterns", 3, "拿一张长方形的纸，想一想，剪去一个正方形会剩下什么？"],
  topic: "数列与比例", sources: [
    ["《Contemporary Mathematics》13.1　数学与艺术", "https://openstax.org/books/contemporary-mathematics/pages/13-1-math-and-art"],
    ["MathWorld · 黄金比例", "https://mathworld.wolfram.com/GoldenRatio.html"],
    ["MathWorld · 黄金矩形", "https://mathworld.wolfram.com/GoldenRectangle.html"]
  ],
  title: "黄金比例\u200b是怎么\u200b算出来的？", keywords: "黄金比例 φ ≈ 1.618",
  related: ["phyllotaxis", "platonic-solids"],
  prompt: "遮住图中左边的大正方形，把剩下的长方形转个方向。它和原来的长方形有多像？",
  essence: "剪去正方形，剩下的长方形比例不变，长边仍是短边的约 1.618 倍。",
  svg: `<svg viewBox="0 0 320 200"><g stroke="#2b2620" stroke-width="1.5"><rect x="30" y="20" width="258.885" height="160" fill="none"/><rect class="cut-square" x="30" y="20" width="160" height="160" fill="#b8860b" fill-opacity=".14"/><rect x="190" y="20" width="98.885" height="98.885" fill="#b8860b" fill-opacity=".28"/></g><g text-anchor="middle" font-size="16" fill="#2b2620"><text x="110" y="107">1</text><text x="239" y="76">≈ 0.618</text></g></svg>`,
  explain: "设长段为 a、短段为 b。若 (a + b)/a = a/b，这个比值就是黄金比例 φ。把 (a + b)/a 写成 1 + b/a，就得到 φ = 1 + 1/φ。解方程 φ² − φ − 1 = 0，取正根，得到 (1 + √5)/2 ≈ 1.618。图中大正方形的边长是 1，右侧小正方形的边长约为 0.618。切去大正方形，余下的矩形转过 90°，长宽比仍是 φ。斐波那契数列 1、1、2、3、5、8……中，从第三项起，每项是前两项之和，后一项与前一项的比值逐渐趋近 φ。",
  question: "黄金矩形的短边长 10 厘米，长边大约是多少？",
  choices: ["6.18 厘米", "16.18 厘米"], correct: 1,
  hint: "长边应该比 10 厘米更长。试着用 10 乘以 1.618。",
  answer: "约 16.18 厘米。用短边的长度乘以黄金比例，10 × 1.618 = 16.18。",
  aesthetic: "遮住左边的大正方形。剩下的窄长矩形里，还能切出哪个正方形？"
},
{
  id: "dispersion", form: "interactive-2d", subject: "物理", accent: "#3a6ea5",
  scene: ["physics", 0, "一道白光照进三棱镜，出来时铺成了一条彩带。"],
  topic: "几何光学", sources: [
    ["《University Physics》第 3 卷 1.3　折射", "https://openstax.org/books/university-physics-volume-3/pages/1-3-refraction"],
    ["《University Physics》第 3 卷 1.5　色散", "https://openstax.org/books/university-physics-volume-3/pages/1-5-dispersion"]
  ],
  title: "白光\u200b为什么会\u200b分成\u200b彩色光？", keywords: "光的色散",
  related: ["sky", "refraction"],
  prompt: "一道白光穿过三棱镜，出来时变成了好几种颜色。把角度从 52° 调到 65°，红光和紫光离得更远了，还是更近了？",
  heading: "颜色是从哪儿来的？",
  essence: "白光里本来就有各种色光。穿过棱镜时，紫光比红光偏折得更多。",
  explain: "入射角是光线与入射面法线（虚线）的夹角。普通玻璃对紫光的折射率比对红光的大，所以进入玻璃时，紫光更靠近法线。光离开玻璃时再次折射，红光与紫光分得更开。这里用六条光线代表连续光谱，棱镜顶角为 60°，折射率取 1.62 到 1.67 的示例值。在滑杆范围内，入射角越大，两束出射光的夹角越小。",
  question: "假如各种颜色的光经过三棱镜时都转过一样的角度，还能分出彩色光带吗？",
  choices: ["能分开", "不能分开"], correct: 1,
  hint: "两束光从同一点出发，并肩前进，每次转弯的方向和角度也一样。它们会走上不同的路吗？",
  answer: "不能分开。各种颜色的光走同一条路，混在一起，看起来还是白光。",
  aesthetic: "从入射点开始追踪红光和紫光。两条线在玻璃里已经略微分开，沿着出射光看得更清楚。"
},
{
  id: "pendulum", form: "interactive-2d", subject: "物理", accent: "#3a6ea5",
  scene: ["physics", 1, "操场上，两架秋千挂在同一根横梁上，一长一短。"],
  topic: "机械振动", sources: [
    ["《University Physics》第 1 卷 15.4　单摆", "https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums"]
  ],
  title: "秋千绳\u200b越长，\u200b荡得\u200b越快吗？", keywords: "单摆 摆长 周期",
  related: ["echo", "earth"],
  prompt: "两架秋千同时轻轻放开，哪架先荡回来？",
  heading: "怎样才算一个来回？",
  essence: "轻轻一摆，从右到左再回来就是一个周期。绳越长，周期越长。",
  explain: "摆球从最右端出发，经过最低点，摆到最左端，再回到最右端，才算一个周期。左边的摆长固定在 0.25 米。把右边调到 1 米，长摆走一个来回，短摆正好走两个。小角度下，理想单摆的周期近似为 T = 2π√(L/g)。L 是悬点到摆球质心的距离，图中取 g = 9.81 m/s²。",
  question: "想让摆钟走慢一点，你会怎么调？",
  choices: ["缩短摆长", "增加摆长"], correct: 1,
  hint: "再看左边的短摆。它比长摆先回到起点，还是后回到起点？",
  answer: "把摆调长些。每摆一个来回花的时间更长，钟就会走慢些。",
  aesthetic: "两个悬点一样高，两根线从相同的角度放开。看两颗摆球什么时候一起回到右端，就能比较它们的节奏。"
},
{
  id: "phyllotaxis", form: "interactive-2d", subject: "生物", accent: "#4a7c59",
  scene: ["patterns", 0, "从上往下看，多肉植物的叶片一圈圈错开，像一朵花。"],
  topic: "植物形态", sources: [
    ["《Biology 2e》30.4　叶的排列", "https://openstax.org/books/biology-2e/pages/30-4-leaves"],
    ["Okabe（2015）叶序与黄金角", "https://www.nature.com/articles/srep15358"],
    ["向日葵花盘上的小花排列", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9974144/"]
  ],
  title: "叶子\u200b怎样\u200b沿着茎\u200b错开长？", keywords: "叶序与黄金角",
  related: ["leaf-green", "stomata"],
  flowerTitle: "向日葵的\u200b小花\u200b怎样\u200b排成螺旋？",
  flowerPrompt: "把右边的角度从 120° 调到 137.5°，小花的排列有什么变化？",
  flowerHeading: "花盘上的螺旋是怎样排出来的？",
  flowerEssence: "每次转 120°，小花挤成三列。换成 137.5°，小花错开了，能看出两组螺旋。",
  flowerExplain: "向日葵的花盘由许多小花组成。图中两边各用 180 个点代表 180 朵小花。左边每次转 120°，每三步就回到同一方向，许多点挤在一起。右边调到 137.5°，相邻的点错开，能看见向两个方向延伸的螺旋。这里用固定角度模拟排列，真实花盘的小花数目和间距会有变化。",
  prompt: "右边也调到 120°，叶子会排成几列？",
  heading: "第四片叶子藏在哪儿？",
  essence: "每次转 120°，三步转完一圈，第四片叶就和第一片对齐了。",
  explain: "叶序是叶片在茎上的排列。先找到茎上长叶的地方，叫作节。每节两片叶相对叫对生，三片或更多围成一圈叫轮生。图里每节只有一片叶。相邻两片叶绕茎错开的角度叫发散角，用红弧标出。每次转 120°，三步就回到原方向。许多植物在茎尖形成新叶时，发散角接近黄金角。模型取 137.5°，恰好 144 步转完 55 圈。这是取近似值后的结果。",
  question: "每次只转 90°，从上面看会排成几列？",
  choices: ["三列", "四列", "六列"], correct: 1,
  hint: "一圈是 360°。每次转 90°，要转几次才回到原来的方向？",
  answer: "会排成四列。四次正好转完 360°，第五个就和第一个对齐了。",
  aesthetic: "试着在叶片和向日葵花盘之间切换。沿着大叶片的中脉或一列小花看向中心，比较同一角度下两种图案有哪些相似之处。"
},
{
  id: "duizhang", form: "diagram", subject: "文学", accent: "#8e44ad",
  scene: ["culture", 0, "月光从松枝间洒下来，清泉从石头上流过去。"],
  topic: "诗歌格律", sources: [
    ["王维《山居秋暝》", "https://zh.wikisource.org/zh/山居秋暝"],
    ["《重编国语辞典修订本》「对仗」", "https://dict.revised.moe.edu.tw/dictView.jsp?ID=48195"]
  ],
  title: "怎样看出\u200b两句诗的\u200b对仗？", keywords: "诗句中的对仗",
  related: ["yixiang", "negative-space"],
  prompt: "读一读「明月松间照，清泉石上流」。上句的「明月」和下句哪两个字正好配成一对？",
  essence: "明月对清泉，松间对石上，照对流。景物、地点、动作都配成了对。",
  svg: `<svg viewBox="0 0 320 200"><g fill="#2b2620" text-anchor="middle" font-size="22"><text x="80" y="56">明月</text><text x="170" y="56">松间</text><text x="248" y="56">照</text><text x="80" y="133">清泉</text><text x="170" y="133">石上</text><text x="248" y="133">流</text><text x="160" y="178" font-size="14">王维《山居秋暝》</text></g>${[80,170,248].map((x,i)=>`<path class="trace" pathLength="1" style="--wait:${i*.6}s" d="M${x} 68v34" stroke="#8e44ad"/>`).join("")}</svg>`,
  explain: "王维《山居秋暝》里，「明月」对「清泉」，都写景物。「松间」对「石上」，都交代位置。「照」对「流」，都是动词。读这两句，既能看到月光穿过松林，也能想象泉水流过山石。",
  question: "把下句改成「清泉流石上」，原来哪两组对应关系变了？",
  choices: ["地点和动作", "景物和地点"], correct: 0,
  hint: "把两句诗上下排齐，看看「明月」和「清泉」还对得上吗？",
  answer: "「明月」和「清泉」仍然相对，但「流」移到了第三个字，「石上」移到了句末，「松间」与「石上」、「照」与「流」都不再对齐。",
  aesthetic: "按「两字、两字、一字」分开读两句，听听停顿落在哪里。"
},
{
  id: "yixiang", form: "diagram", subject: "文学", accent: "#8e44ad",
  scene: ["culture", 1, "海上升起一轮明月。远方的朋友也在看吗？"],
  topic: "诗歌鉴赏", sources: [
    ["张九龄《望月怀远》", "https://zh.wikisource.org/wiki/望月懷遠"],
    ["《重编国语辞典修订本》「意象」", "https://dict.revised.moe.edu.tw/dictView.jsp?ID=151656&la=1&powerMode=0"]
  ],
  title: "诗里的\u200b明月\u200b为什么能\u200b寄托思念？", keywords: "诗里的明月意象",
  related: ["duizhang", "moon"],
  prompt: "你和远方的朋友正看着同一轮月亮。读到诗里的「共」，你想起了谁？",
  essence: "「天涯」写两个人离得远，「共」却让他们在同一刻望见了同一轮月亮。",
  svg: `<svg viewBox="0 0 320 200"><g class="moonrise"><circle cx="238" cy="52" r="30" fill="#e9c46a"/><circle cx="238" cy="52" r="30" fill="none" stroke="#b8860b"/></g><path d="M0 158 Q80 138 160 154 T320 148 L320 200 L0 200 Z" fill="#3a6ea5" opacity=".25"/><path d="M0 168 Q90 152 180 164 T320 160" fill="none" stroke="#3a6ea5" stroke-width="2"/><g stroke="#2b2620" stroke-width="2" fill="none"><path d="M137 150 l14 -26 l14 26"/><path d="M151 124 v-18"/></g><path d="M40 60 q10 -8 20 0 q10 -8 20 0" stroke="#2b2620" fill="none" stroke-width="1.8"/><text x="30" y="105" font-size="15" fill="#2b2620" font-family="'Noto Serif SC','Songti SC',serif">海上生明月</text><text x="30" y="128" font-size="15" fill="#2b2620" font-family="'Noto Serif SC','Songti SC',serif">天涯共此时</text></svg>`,
  explain: "张九龄《望月怀远》开头写「海上生明月，天涯共此时」。第一句写眼前所见，第二句想到远方的人。结合诗题和后文的「竟夕起相思」，可以把明月读作寄托思念的意象。",
  question: "同样写月亮，为什么这里能读出思念远人的意味？",
  choices: ["月亮又圆又亮", "相隔天涯却同赏月"], correct: 1,
  hint: "看看「天涯」和「共」这几个字，一共写了几个人？",
  answer: "「天涯」点出相隔遥远，「共此时」又把两个人放在同一时刻。把这两处与下文的「相思」连起来，才读得出月亮在这首诗里的意味。",
  aesthetic: "画里只画了一轮月。读到「共」字时，想一想还有谁可能正望着它。"
},
{
  id: "movable-type", form: "diagram", subject: "历史", accent: "#a0522d",
  scene: ["culture", 2, "从排好的印版里取出一枚活字，它还能用在哪一页？"],
  topic: "科技史", sources: [
    ["沈括《梦溪笔谈》卷十八　毕昇制活版", "https://zh.wikisource.org/zh/夢溪筆談/卷18"]
  ],
  title: "活字印刷的\u200b字是怎么\u200b复用的？", keywords: "活字印刷术",
  related: ["duizhang", "binary"],
  prompt: "刚印完「山上」，下一页要印「上山」。手里的「山」还要重新刻吗？",
  essence: "毕昇把每个字做成一枚活字。印完拆开，换个位置就能再用。",
  svg: `<svg viewBox="0 0 320 200">${["松","林","泉","水","明","月","春","山","上","下","日","光"].map((c,i)=>{const x=45+(i%6)*40,y=35+Math.floor(i/6)*62;const hot=i===7;return `<g class="${hot?"type-left":i===8?"type-right":""}"><g transform="rotate(${(i%3-1)*3} ${x+17} ${y+17})"><rect x="${x}" y="${y}" width="34" height="34" rx="3" fill="${hot?"#b03a2e":"#f3e9d2"}" stroke="#a0522d" stroke-width="1.5"/><text x="${x+17}" y="${y+24}" font-size="19" text-anchor="middle" fill="${hot?"#fff":"#2b2620"}" font-family="'Noto Serif SC','Songti SC',serif">${c}</text></g></g>`}).join("")}<text x="160" text-anchor="middle" y="185" font-size="13" fill="#2b2620">北宋庆历年间 · 毕昇的胶泥活字</text></svg>`,
  explain: "沈括在《梦溪笔谈》里记载，北宋庆历年间，毕昇用胶泥刻字，一字一枚，用火烧硬。排印时，先把字排进铁框，靠加热后变软的黏合材料固定，再把字面压平。印完重新加热，就能把字取下来。",
  question: "同一个字可以反复使用，为什么还要为常用字多做几枚？",
  choices: ["一页里会重复用字", "每枚只能印一次"], correct: 0,
  hint: "排「山外有山」时，要同时摆出几个「山」？",
  answer: "同一版里可能有好几个相同的字，排版时每个位置都需要一枚。沈括举的例子有「之」和「也」。",
  aesthetic: "图中为便于辨认，把字写成正向。找出红色的「山」，想想把它与「上」换位时，哪些字可以留在原处。"
},
{
  id: "complementary", form: "diagram", subject: "艺术", accent: "#c0392b",
  scene: ["culture", 3, "绿叶丛中，一朵红花格外显眼。"],
  topic: "色彩", sources: [
    ["新墨西哥州立大学《A Guide to Color》色相环与互补色", "https://pubs.nmsu.edu/_c/C316.pdf#page=6"]
  ],
  title: "怎样在\u200b色相环上\u200b找互补色？", keywords: "色相环上的互补色",
  related: ["leaf-green", "negative-space"],
  prompt: "绿叶衬得红花格外显眼。从红色穿过色相环的圆心，对面是什么颜色？",
  essence: "在这个色相环上，隔着圆心正对的两种颜色叫互补色，比如红和绿。",
  svg: `<svg viewBox="0 0 320 200"><g>${["#d64541","#e05b31","#e88722","#eda935","#efce44","#97b543","#368154","#2a908d","#3a6ea5","#5b5ea6","#844d99","#b44278"].map((c,i)=>{const a1=(i*30-90)*Math.PI/180,a2=((i+1)*30-90)*Math.PI/180;return `<path d="M115 100 L${(115+72*Math.cos(a1)).toFixed(1)} ${(100+72*Math.sin(a1)).toFixed(1)} A72 72 0 0 1 ${(115+72*Math.cos(a2)).toFixed(1)} ${(100+72*Math.sin(a2)).toFixed(1)} Z" fill="${c}"/>`}).join("")}</g><line class="diameter" x1="134" y1="30" x2="96" y2="170" stroke="#2b2620" stroke-width="2" stroke-dasharray="5 4"/><circle cx="115" cy="100" r="30" fill="#faf5ea"/><rect x="218" y="48" width="72" height="44" fill="#d64541"/><rect x="218" y="92" width="72" height="44" fill="#368154"/><text x="230" y="162" font-size="13" fill="#2b2620">红 ↔ 绿</text><text x="115" text-anchor="middle" y="105" font-size="13" fill="#2b2620">色相环</text></svg>`,
  explain: "图中采用传统绘画的红、黄、蓝色相环。沿直径从红色穿过圆心，对面是绿色。同样的方法还能找到蓝与橙、黄与紫。换用其他色彩模型，互补关系也可能不同。",
  question: "把色相环分成十二等份，从蓝色开始，沿圆周走几格能找到补色？",
  choices: ["三格", "四格", "六格"], correct: 2,
  hint: "从圆心穿过去，正好是半圈。",
  answer: "走六格，正好转过半圈，也就是 180°。图中蓝色的对面是橙色。",
  aesthetic: "比较右边的两块颜色和圆环上的红绿两格。颜色相同，接触的边界有什么不同？"
},
{
  id: "negative-space", form: "diagram", subject: "艺术", accent: "#c0392b",
  scene: ["culture", 4, "一轮红日，几层远山。中间的大片空白让你看到了什么？"],
  topic: "构图", sources: [
    ["普林斯顿大学艺术博物馆 · 正空间与负空间（第 7 页）", "https://static.artmuseum.princeton.edu/asian-art/docs/chinese_landscape_resource.pdf#page=7"],
    ["王维《山居秋暝》", "https://zh.wikisource.org/zh/山居秋暝"]
  ],
  title: "画里的空白\u200b有什么用？", keywords: "留白：空也是形",
  related: ["yixiang", "complementary"],
  prompt: "用手遮住红日和山脊之间的天空。这幅画看起来还像原来那么开阔吗？",
  essence: "画家没画天空，红日和山脊之间的空白却让我们看见了辽阔的天。",
  svg: `<svg viewBox="0 0 320 200"><rect x="25" y="18" width="270" height="164" fill="#fdfaf2" stroke="#2b2620" stroke-width="1.5"/><path class="ridge" d="M25 150 Q90 118 150 138 T295 128 L295 182 L25 182 Z" fill="#2b2620" opacity=".82"/><circle cx="248" cy="58" r="17" fill="#b03a2e"/><path d="M52 66 q9 -7 18 0 q9 -7 18 0" stroke="#2b2620" fill="none" stroke-width="1.8"/><text x="42" y="46" font-size="14" fill="#2b2620" font-family="'Noto Serif SC','Songti SC',serif">空山新雨后</text></svg>`,
  explain: "看这幅图，山的轮廓、红日和飞鸟占据了画面的一部分。它们周围的区域叫负空间。顺着山脊向右看，山的上缘也是天空的下缘。画山的同时，天空的形状也就定了下来。",
  question: "如果把整条山脊往上移，红日的位置不动，它们之间的空白会怎样变化？",
  choices: ["变窄", "变宽", "不变"], correct: 0,
  hint: "想象山顶越来越靠近太阳。",
  answer: "只要山脊还在红日下方，两者之间的空白就会变窄。山的面积增加，留给天空的面积相应减小。",
  aesthetic: "让视线沿着红日和山脊之间的空白走一遍，看看哪一段最窄。"
},
{
  id: "binary", form: "diagram", subject: "计算机", accent: "#2a7f7f",
  scene: ["patterns", 4, "电路板上的小灯一亮一灭，能用来记数字吗？"],
  topic: "数据表示", sources: [
    ["《Introduction to Computer Science》5.3　二进制表示", "https://openstax.org/books/introduction-computer-science/pages/5-3-machine-level-information-representation"]
  ],
  title: "只用 0 和 1 怎么表示\u200b数字？", keywords: "二进制的位值",
  related: ["recursion", "golden-ratio"],
  prompt: "左边的灯亮，记作 1，右边的灯灭，记作 0。现在给你六盏灯，怎么用它们表示 45？",
  essence: "亮灯的位置代表 32、8、4 和 1，加起来正好是 45。",
  svg: `<svg viewBox="0 0 320 200">${[1,0,1,1,0,1].map((b,i)=>{const x=38+i*42;return `<rect class="${b?"lit":""}" style="--wait:${.31*i}s" x="${x}" y="52" width="36" height="48" rx="4" fill="${b?"#2a7f7f":"#efe7d6"}" stroke="#2a7f7f" stroke-width="1.5"/><text x="${x+18}" y="84" font-size="24" text-anchor="middle" fill="${b?"#fff":"#2b2620"}" font-family="monospace">${b}</text><text x="${x+18}" y="122" font-size="13" text-anchor="middle" fill="#666">${2**(5-i)}</text>`}).join("")}<text x="160" text-anchor="middle" y="175" font-size="16" fill="#2b2620">101101₂ = 32+8+4+1 = 45</text><text x="160" text-anchor="middle" y="40" font-size="13" fill="#666">位值（2 的幂）</text></svg>`,
  explain: "二进制每一位只能写 0 或 1。从个位向左，位值依次是 1、2、4、8、16、32……读 101101₂ 时，只把数字为 1 的各位对应的位值相加，得到 32 + 8 + 4 + 1 = 45。",
  question: "从右数第二格原来是 0。把它换成 1，原来的 45 会变成多少？",
  choices: ["46", "47", "55"], correct: 1,
  hint: "看看右边第二格下面的数字。把这一格点亮，就多了这么多。",
  answer: "变成 47。右边第二格代表 2，所以要在 45 上加 2。",
  aesthetic: "把绿色格子下方的数相加。若从右边数第二格也变绿，结果会增加多少？"
},
{
  id: "recursion", form: "diagram", subject: "计算机", accent: "#2a7f7f",
  scene: ["patterns", 5, "树叶落光了，正好能看清树枝怎样一层层分叉。"],
  topic: "算法", sources: [
    ["Runestone · Visualizing Recursion　用递归画树", "https://author.runestone.academy/ns/books/published/httlacs/intro-recursion_visualizing-recursion.html"]
  ],
  title: "怎么\u200b用递归\u200b画出\u200b一棵树？", keywords: "用递归画一棵树",
  related: ["binary", "phyllotaxis"],
  prompt: "用手遮住树干和一边的树枝。剩下的半棵树，看起来像不像一棵更小的树？",
  essence: "每根新枝都调用同一套分叉步骤，直到枝条够短就停。这就是递归。",
  svg: `<svg viewBox="0 0 320 200">${(()=>{let s="";const branch=(x,y,len,ang,d)=>{if(d===0)return;const x2=x+len*Math.cos(ang),y2=y+len*Math.sin(ang);s+=`<line class="trace" pathLength="1" style="--duration:.28s;--wait:${(8-d)*.27}s" x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${d>3?"#5d4037":"#4a7c59"}" stroke-width="${(d*0.7).toFixed(1)}" stroke-linecap="round"/>`;branch(x2,y2,len*0.72,ang-0.42,d-1);branch(x2,y2,len*0.72,ang+0.42,d-1)};branch(160,188,52,-Math.PI/2,8);return s})()}</svg>`,
  explain: "递归指函数直接或间接地调用自己。画这棵树时，每画完一根枝条，就从末端向左右各画一棵更小的树。子枝长度取上一层的 72%，每次调用时剩余层数减一，减到零就停止。",
  question: "主干算第一层，每根枝条都分成两根。第八层有多少根？",
  choices: ["32 根", "64 根", "128 根"], correct: 2,
  hint: "第一层有 1 根，第二层有 2 根。到第八层要翻几次倍？",
  answer: "每层的枝条数翻倍，第八层有 2⁷ = 128 根。如果剩余层数不减，程序就会不断调用自己，直到超出调用栈的容量。",
  aesthetic: "挑一根褐色的树枝当作主干，看看它上面的分叉和整棵树有哪些相似之处。"
},
{
  id: "spacing", form: "diagram", subject: "心理学", accent: "#b03a2e",
  scene: ["culture", 5, "想记住一叠卡片上的生词，试着在日历上圈出复习的日子。"],
  topic: "学习与记忆", sources: [
    ["《Psychology 2e》8.3　遗忘", "https://openstax.org/books/psychology-2e/pages/8-3-problems-with-memory"],
    ["《Psychology 2e》8.4　记忆策略", "https://openstax.org/books/psychology-2e/pages/8-4-ways-to-enhance-memory"],
    ["Cepeda 等（2006）分散练习与言语回忆综述", "https://wixtedlab.ucsd.edu/publications/wixted/Cepeda_et_al_%282006%29.pdf"]
  ],
  title: "为什么\u200b分开几次学\u200b更容易记住？", keywords: "遗忘曲线与间隔效应",
  related: ["recursion", "binary"],
  prompt: "周五要听写，只有半小时练习时间。一次练完，还是分几天、每次练一会儿？",
  essence: "总时间一样，分几次练，每次先试着回想，通常能记得更久。",
  svg: `<svg viewBox="0 0 320 200"><line x1="42" y1="18" x2="42" y2="162" stroke="#2b2620" stroke-width="1.5"/><line x1="42" y1="162" x2="300" y2="162" stroke="#2b2620" stroke-width="1.5"/><path d="M92 118 Q121 146 300 152" fill="none" stroke="#736c61" stroke-width="2" stroke-dasharray="5 4"/><path class="trace" pathLength="1" style="--duration:3.2s" d="M42 30 Q66 92 92 118 L92 34 Q128 96 158 116 L158 36 Q200 92 232 110 L232 38 Q272 84 300 98" fill="none" stroke="#b03a2e" stroke-width="2.5"/><g fill="#b03a2e"><circle cx="92" cy="118" r="4"/><circle cx="158" cy="116" r="4"/><circle cx="232" cy="110" r="4"/></g><g font-size="12" fill="#2b2620"><text x="77" y="181">复习</text><text x="145" y="181">复习</text><text x="220" y="181">复习</text><text x="274" y="181">时间</text><text x="8" y="34">记忆</text><text x="8" y="50">保持</text><text x="244" y="35">分散复习</text><text x="245" y="127" fill="#665d51">不复习</text></g></svg>`,
  explain: "艾宾浩斯通过重新学习无意义音节来研究记忆保持，观察到遗忘先快后慢。另一个问题是怎样安排练习。研究发现，把练习分散到不同时间，通常比集中在一起更有利于日后的回忆。合适的间隔和想记多久有关。图中曲线只示意复习前后的变化，不代表个人测量结果。",
  question: "复习一组生词，总共用半小时。怎样安排才算分散练习？",
  choices: ["今天连练半小时", "分三天各练十分钟"], correct: 1,
  hint: "哪种安排能让你隔一天再试着回想？",
  answer: "例如今天学 10 分钟，明天和几天后各复习 10 分钟。关键在于把练习分开，具体间隔可以根据记忆情况和需要记住的时长调整。",
  aesthetic: "红点表示复习时刻。比较红线和灰色虚线，它们表示有无复习，不能用来直接比较两种复习计划。"
},
{
  id: "methane", form: "scene-3d", subject: "化学", accent: "#97532f",
  scene: ["physics", 5, "灶上燃起一圈蓝火。把天然气里的甲烷放大，会看到什么？"],
  topic: "分子结构", sources: [
    ["《Organic Chemistry》1.6　甲烷的结构（图 1.12）", "https://openstax.org/books/organic-chemistry/pages/1-6-sp3-hybrid-orbitals-and-the-structure-of-methane"]
  ],
  title: "甲烷\u200b分子里的\u200b氢原子\u200b怎样排列？", keywords: "分子的形状",
  related: ["platonic-solids", "ice"],
  prompt: "纸上的甲烷像个十字。转动模型，四个橙球能同时碰到桌面吗？",
  essence: "碳原子在中心，四个氢原子各占正四面体的一个顶点。",
  svg: `<svg viewBox="0 0 320 200"><path d="M71 53 238 36 185 168 129 117Z M71 53 185 168 M238 36 129 117" fill="none" stroke="#97532f" stroke-dasharray="4 4"/><path d="M71 53 156 94 238 36 M129 117 156 94 185 168" stroke="#544439" stroke-width="6" fill="none"/><path d="M127 80Q151 50 182 76" fill="none" stroke="#b03a2e" stroke-width="2"/><text x="130" y="32" fill="#b03a2e" font-size="15">109.5°</text><circle cx="156" cy="94" r="21" fill="#302923"/><g fill="#cb804b" stroke="#97532f"><circle cx="71" cy="53" r="15"/><circle cx="238" cy="36" r="14"/><circle cx="129" cy="117" r="11"/><circle cx="185" cy="168" r="17"/></g></svg>`,
  explain: "甲烷（CH₄）中，碳原子在正四面体的中心，四条碳氢键等长。转动模型，看看投影中的夹角怎样变化。实际的 H–C–H 键角都约为 109.5°，红弧标出了其中一个。",
  question: "如果四个氢原子排在同一平面的正方形四角，碳在中心，键角还会都相等吗？",
  choices: ["有两种角度", "角度都相等"], correct: 0,
  hint: "从中心分别连到相邻的两个角，再试试相对的两个角。",
  answer: "不会。相邻两条键成 90°，相对的两条键成 180°。正四面体排列时，任意两条键的夹角都相同。",
  aesthetic: "只看深色实线，能数出四条碳氢键。再看细虚线，能认出外面的正四面体。虚线只标形状，氢原子之间没有成键。"
},
{
  id: "earth", form: "scene-3d", subject: "地理", accent: "#24665f",
  scene: ["earth", 0, "雪山下的小镇亮起了灯。到了中午，太阳也没升起来。"],
  topic: "地球运动", sources: [
    ["《Astronomy 2e》4.1　地球与天空", "https://openstax.org/books/astronomy-2e/pages/4-1-earth-and-sky"],
    ["《Astronomy 2e》4.2　四季与地轴倾斜", "https://openstax.org/books/astronomy-2e/pages/4-2-the-seasons"],
    ["联合国粮农组织《作物蒸散量》第 3 章　昼长计算", "https://www.fao.org/4/X0490e/x0490e07.htm"]
  ],
  title: "哪里会\u200b一整天\u200b都不天亮？", keywords: "地球自转与昼夜 极夜 极昼 太阳不落山",
  related: ["seasons", "moon"],
  prompt: "冬至时，把红点从赤道移到北纬 70°。那里有白天吗？",
  heading: "红点为什么一直在暗处？",
  essence: "北半球冬至时，北极背向太阳。北纬 70° 一整天都晒不到太阳，这叫极夜。",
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
  hint: "点「观察」，选南纬 70°。红点转到背面时，读一读地球仪下的提示。",
  answer: "一直是白天。这时南极朝向太阳，南纬 70° 的红点整圈都在亮处，这叫极昼。",
  aesthetic: "看晨昏线和经线。明暗分界留在原处，经线却随地球一起转。用固定的光照作参照，就能看出地表在移动。"
},
{
  id: "platonic-solids", form: "scene-3d", subject: "数学", accent: "#b8860b",
  scene: ["patterns", 2, "桌上的正方体木块，有几个看不见的面？"],
  topic: "立体几何", sources: [
    ["《Discrete Mathematics: An Open Introduction》4.3　平面图与欧拉公式", "https://discrete.openmathbooks.org/preview/sec_planar.html"],
    ["MathWorld · 五种正多面体的顶点、棱和面", "https://mathworld.wolfram.com/PlatonicSolid.html"]
  ],
  title: "换个\u200b立体形状，\u200b答案\u200b还是 2 吗？", keywords: "正多面体",
  related: ["methane", "cell-size"],
  prompt: "转动木块，数数顶点、棱和面。换个形状，结果变了吗？",
  essence: "五种正多面体都满足「顶点数 − 棱数 + 面数 = 2」。",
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
  scene: ["plants", 3, "对着窗户举起一片绿叶，阳光透过叶片，照出了叶脉。"],
  topic: "光合作用", sources: [
    ["《Biology 2e》8.2　叶绿素的吸收光谱（图 8.14）", "https://openstax.org/books/biology-2e/pages/8-2-the-light-dependent-reactions-of-photosynthesis"]
  ],
  title: "叶子\u200b为什么是\u200b绿色的？", keywords: "绿叶 树叶 叶片为什么是绿色的",
  related: ["carbon", "sky", "cat-eyes"],
  prompt: "把一片绿叶举到亮窗前，再拿到白纸前。两次看到的绿光，走的是同一条路吗？",
  essence: "叶绿素吸收红光和蓝光较多，反射和透过叶片的光里，绿光更显眼。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <path fill="#93b56d" stroke="#2b6945" d="M70 132Q111 68 253 93Q214 162 70 132Z"/>
    <path fill="none" stroke="#e9ecc0" d="M70 132L253 93M130 119L143 98M130 119L160 135M179 109L193 94M179 109L205 123"/>
    <path class="trace" pathLength="1" stroke="#b03a2e" d="M64 40l71 70"/><path class="trace" pathLength="1" stroke="#386aaa" d="M81 40l62 68"/>
    <path class="trace" pathLength="1" stroke="#174629" d="M72 40l68 70"/>
    <path class="trace" pathLength="1" style="--wait:.72s" stroke="#174629" d="M140 110l74-70m-16 3 16-3-3 16"/><path class="trace" pathLength="1" style="--wait:.72s" stroke="#174629" d="M140 110l59 55m-15-1 15 1-2-14"/>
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
  scene: ["plants", 4, "看树干里一圈圈的年轮，想想这些木头是从哪儿来的。"],
  topic: "光合作用", sources: [
    ["《Biology 2e》8.3　碳固定与糖的合成", "https://openstax.org/books/biology-2e/pages/8-3-using-light-energy-to-make-organic-molecules"],
    ["《Biology 2e》30.5　水分运输和气孔调节", "https://openstax.org/books/biology-2e/pages/30-5-transport-of-water-and-solutes-in-plants"],
    ["《Biology 2e》3.2　碳水化合物与纤维素", "https://openstax.org/books/biology-2e/pages/3-2-carbohydrates"]
  ],
  title: "树干里的碳\u200b从哪里来？", keywords: "树木 植物生长 木头",
  related: ["stomata", "energy"],
  prompt: "一棵小树长成了大树。木头里的碳，主要是树根从土里吸来的，还是叶片从空气里得到的？",
  essence: "叶片用空气中的二氧化碳制造糖，树用糖里的碳长出木头。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <circle cx="58" cy="49" r="18" fill="#efc46b" stroke="#b5792a"/>
    <path class="trace" pathLength="1" stroke="#b5792a" d="M78 67l24 23-2-11m2 11-12-2"/>
    <path fill="#719961" stroke="#366048" d="M152 136Q90 154 76 95Q142 82 152 136Z"/>
    <path stroke="#366048" d="M87 101L152 136V177M152 135Q153 97 180 82"/>
    <path fill="#a1b77c" stroke="#366048" d="M159 106Q152 55 216 58Q208 108 159 106Z"/>
    <path stroke="#366048" d="M159 106L205 66"/>
    <path class="trace" pathLength="1" stroke="#a43322" d="M150 39l30 22-2-10m2 10-11 1"/>
    <path class="trace" pathLength="1" style="--wait:.72s" stroke="#a43322" d="M193 111h47l-8-6m8 6-8 6"/>
    <path class="trace" pathLength="1" style="--wait:1.44s" stroke="#a43322" d="M255 130v24l-6-8m6 8 6-8"/>
    <text x="143" y="26">二氧化碳</text><text x="48" y="81">光能</text><text x="258" y="116">糖</text><text x="254" y="175">纤维素</text><text x="110" y="176">水</text><path class="trace" pathLength="1" stroke="#3a6ea5" d="M128 171v-23l-5 7m5-7 5 7"/>
  </svg>`,
  explain: "一棵小树长成大树，木材里的碳怎样进入树体？二氧化碳通过气孔进入叶片。叶绿体利用光能，把二氧化碳中的碳固定下来，合成糖类。糖被运到生长的部位，一部分用来制造细胞壁里的纤维素。根吸收的水和矿质元素也参与树木生长。",
  question: "有水和矿质元素，却没有二氧化碳，树还能靠光合作用制造糖吗？",
  choices: ["能", "不能"], correct: 1,
  hint: "糖里有碳。想想光合作用从哪里得到碳。",
  answer: "不能。水和矿质元素无法替代二氧化碳提供光合作用固定的碳。短时间内，树还可以动用原先储存的有机物。"
},
{
  id: "stomata", form: "diagram", subject: "生物", accent: "#4a7c59",
  scene: ["plants", 1, "把叶片放大，两颗豆子似的细胞中间藏着一道缝。"],
  topic: "植物水分", sources: [
    ["《Biology 2e》30.5　水分运输和气孔调节", "https://openstax.org/books/biology-2e/pages/30-5-transport-of-water-and-solutes-in-plants"],
    ["《Biology 2e》8.1　光合作用概述", "https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis"]
  ],
  title: "叶片上的\u200b气孔\u200b为什么会\u200b开合？", keywords: "蒸腾 气体交换 叶子",
  related: ["xylem", "wilt"],
  prompt: "跟着左图的箭头，看二氧化碳和水蒸气各往哪儿走。",
  heading: "叶子开一道缝，会失去什么？",
  essence: "气孔两边的细胞吸水时，孔通常会张开。二氧化碳进来，水蒸气也跑了出去。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <defs>
      <radialGradient id="guard" cx=".33" cy=".37" r=".68">
        <stop stop-color="#e1f78b"/><stop offset=".7" stop-color="#a3cf4e"/><stop offset="1" stop-color="#638e31"/>
      </radialGradient>
      <g id="plastids">
        <path d="M-25-30Q-41-4-28 23" stroke="#f7ffb4" stroke-width="3"/>
        <g fill="#539128" stroke="#609c31"><ellipse cx="-5" cy="-37" rx="6" ry="4"/><ellipse cx="-22" cy="-13" rx="4" ry="6"/><ellipse cx="-15" cy="11" rx="5" ry="6"/><ellipse cx="-15" cy="34" rx="6" ry="4"/></g>
      </g>
    </defs>
    ${[84,244].map((x,i)=>`<g transform="translate(${x} 90)" class="${i ? "narrow" : "open"}">
      <ellipse rx="29" ry="48" fill="#27451d"/>
      ${[-1,1].map(side=>`<g transform="scale(${side} 1)"><path class="${i ? "closing" : ""}" fill="url(#guard)" stroke="#3f692a" d="M0-51C-74-57-74 57 0 51Q0 41 ${i ? -3 : -9} 25Q${i ? -6 : -23} 0 ${i ? -3 : -9} -25Q0-41 0-51Z"/><use href="#plastids" x="-9"/></g>`).join("")}
      <g class="exchange"><path stroke="#ffcb97" d="M-5-18V15l-4-7m4 7 4-7"/><path stroke="#9cedff" d="M5 18V-15l-4 7m4-7 4 7"/></g>
    </g>`).join("")}
    <g fill="#af5820">
      ${[0,1,2,3].map(i=>`<circle class="in-gas" style="--wait:${i*.95}s" cx="79" cy="51" r="2.5"/><circle class="out-gas" style="--wait:${i*.95}s" cx="89" cy="51" r="2.5" fill="#4ccfea"/>`).join("")}
    </g>
    <text x="50" y="25">CO₂ 入</text><text x="120" y="25">水汽出</text><text x="83" y="174">气孔张开</text><text x="244" y="174">气孔收窄</text>
  </svg>`,
  explain: "在叶片表面，成对的保卫细胞围出一条小缝。保卫细胞吸水膨胀时，小缝通常张开。叶片进行光合作用、外界空气较干时，二氧化碳通过气孔向内扩散，水蒸气则向外扩散。缺水时，许多植物会缩小气孔开度，减慢失水。",
  question: "叶片收窄气孔来保水。每秒进入叶片的二氧化碳通常会怎样？",
  choices: ["变少", "变多", "不变"], correct: 0,
  hint: "看看向下的橙色箭头。小孔变窄，气体还容易进去吗？",
  answer: "气孔变窄，二氧化碳更难进来，光合作用可能变慢。"
},
{
  id: "xylem", form: "diagram", subject: "生物", accent: "#4a7c59",
  scene: ["plants", 2, "树根埋在土里，树冠高高在上。水得走多远才能到树梢？"],
  topic: "植物水分", sources: [
    ["《Biology 2e》30.5　水分运输和气孔调节", "https://openstax.org/books/biology-2e/pages/30-5-transport-of-water-and-solutes-in-plants"]
  ],
  title: "水怎么\u200b从树根\u200b爬到树梢？", keywords: "树木吸水 蒸腾作用 导管",
  related: ["stomata", "clouds"],
  prompt: "树根在土里，最高的叶片却在树顶。顺着蓝线找一找，水从哪里进，又从哪里出去？",
  essence: "叶片里的水蒸发，拉动导管里连成一列的水，从根一路往上走。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <defs>
      <linearGradient id="wood" x2="1" y2=".1"><stop stop-color="#713b22"/><stop offset=".55" stop-color="#bb7d3f"/><stop offset="1" stop-color="#533321"/></linearGradient>
      <radialGradient id="canopy" cx=".28" cy=".1" r=".9"><stop stop-color="#cbdf60"/><stop offset=".45" stop-color="#76a93e"/><stop offset="1" stop-color="#205b36"/></radialGradient>
      <g id="bough" fill="url(#canopy)">
        <path d="M-32 5Q-38 1-32-5Q-35-12-25-13Q-25-20-15-17Q-10-26 0-21Q8-26 12-21Q20-25 24-14Q36-16 32-7Q41-4 34 2Q37 12 27 11Q25 19 16 16Q11 23 2 18Q-9 24-16 17Q-28 19-27 12Q-36 13-32 5Z"/>
        <path stroke="#d5df655e" stroke-width="2.5" d="M-25-8l4-2m10-4 3-2M3-13l4 1m3-6h4M-12-6l-3 2M12 0l-3 2"/>
      </g>
      <path id="water-path" d="M59 184Q86 177 113 161Q123 155 122 135V98Q120 82 99 70M122 108Q132 87 157 70"/>
    </defs>
    <path fill="#dcc29a" d="M22 151Q120 140 214 151V193H22Z"/>
    <path fill="#7b9936" d="M22 151Q120 140 214 151Q119 160 22 151Z"/>
    <g stroke="#895328" stroke-width="1.5">
      <path d="M117 154Q96 168 43 171m46-7-17 23m18-23-22-3m34 1-6 27m2-9-11 7m39-30q29 12 72 7m-34 0 19 21m-10-9 14 1m-56-17 10 30m-4-13 12 5m-28-26-4 33"/>
    </g>
    ${[[70,83,.96],[161,85,1.07],[111,78,1.3],[51,72,.8],[184,74,.78],[78,56,.97],[152,52,1],[114,43,1.03]].map(([x,y,k])=>`<use href="#bough" transform="translate(${x} ${y}) scale(${k})"/>`).join("")}
    <path fill="url(#wood)" d="M53 184Q106 168 111 150Q122 99 101 87L68 74Q85 74 104 81L93 58Q109 69 116 82L121 53L126 97Q148 79 165 54L158 76L184 69Q133 92 132 111Q126 153 146 160L176 183L130 166L120 190L115 167Z"/>
    <use href="#water-path" stroke="#e4feff" stroke-width="5"/>
    <use href="#water-path" stroke="#146397" stroke-width="3.4"/>
    <use href="#water-path" class="sap-flow" stroke="#a1f6ff"/>
    ${[0,1,2,3,4,5].map(i=>`<circle class="transpire" cx="${i%2?163:89}" cy="42" r="3" style="--wait:${i*.63}s" fill="#237bac"/>`).join("")}
    <path class="trace" pathLength="1" style="--wait:1.5s;--duration:2s" d="M33 184H56M43 179l8 5-8 5" stroke="#155485"/>
    <path stroke="#174d7f" d="M116 119l6-10 6 10M89 44Q73 33 82 11l-7 6m7-6 2 9M163 42Q188 33 173 9l-3 10m3-10 9 5"/>
    <path stroke="#335741" stroke-dasharray="3 4" d="M133 113H221M183 28H221M181 178H221"/>
    <text x="250" y="33">蒸腾</text><text x="250" y="118">木质部</text><text x="251" y="182">根吸水</text>
  </svg>`,
  explain: "水从叶肉细胞湿润的细胞壁表面蒸发，水蒸气经气孔离开叶片。细胞壁细孔里的水面变得更弯，产生拉动水的张力。水分子彼此吸引，使木质部里的水能连成水柱。上端的水被拉走，下方的水跟着补上，根再从土壤中吸水。",
  question: "空气变得更湿，如果温度和气孔开度不变，这股拉力通常怎样变化？",
  choices: ["变强", "不变", "变弱"], correct: 2,
  hint: "潮湿的天气里，晾着的衣服干得快还是慢？",
  answer: "叶片内外的水蒸气浓度差减小，蒸腾减慢，蒸腾产生的拉力通常也会减弱。"
},
{
  id: "wilt", form: "diagram", subject: "生物", accent: "#4a7c59",
  scene: ["plants", 0, "窗台上，盆土干裂，向日葵的叶子垂了下来。"],
  topic: "植物水分", sources: [
    ["《Biology 2e》5.2　渗透与膨压（图 5.14）", "https://openstax.org/books/biology-2e/pages/5-2-passive-transport"],
    ["《Biology 2e》30.5　水分运输和气孔调节", "https://openstax.org/books/biology-2e/pages/30-5-transport-of-water-and-solutes-in-plants"],
    ["亚利桑那大学 · 生菜怎样恢复脆度", "https://extension.arizona.edu/publication/tips-eating-more-lettuce"]
  ],
  title: "植物缺水\u200b为什么会\u200b打蔫？", keywords: "萎蔫 蔫了 枯萎",
  related: ["stomata", "cell-size"],
  prompt: "向日葵的叶尖垂下来了。给它浇水后，叶片细胞里蓝色的部分会变大还是变小？",
  heading: "水怎么撑起叶子？",
  essence: "液泡吸水变大，细胞从里面撑紧细胞壁，叶子就挺起来了。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <defs>
      <radialGradient id="sap" cx=".32" cy=".24" r=".83">
        <stop stop-color="#e3fffc"/><stop offset=".62" stop-color="#8cdae6"/><stop offset="1" stop-color="#46a1bd"/>
      </radialGradient>
      <linearGradient id="wall" x2=".2" y2="1">
        <stop stop-color="#a1c962"/><stop offset="1" stop-color="#517933"/>
      </linearGradient>
      <g id="cell">
        <rect x="22" y="24" width="120" height="131" rx="29" fill="url(#wall)" stroke="#476536"/>
        <rect x="28" y="29" width="108" height="119" rx="24" fill="#e7efb1" stroke="#759536"/>
        ${[[49,38,-12],[66,37,10],[113,38,-5],[36,63,68],[128,73,100],[36,107,94],[128,120,95],[51,137,30],[101,140,-9],[115,137,-27]].map(([x,y,r]) =>
          `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="8" ry="4" fill="#669f35" stroke="#437c36"/><path d="M-4-1h7" stroke="#bfd66c"/></g>`).join("")}
        <circle cx="123" cy="50" r="6" fill="#ae907b" stroke="#8e6458"/>
      </g>
    </defs>
    <use href="#cell"/><use href="#cell" x="156"/>
    <g fill="url(#sap)" stroke="#3388a0">
      <rect x="52" y="58" width="60" height="66" rx="30"/>
      <rect class="vacuole" x="198" y="46" width="80" height="88" rx="23"/>
    </g>
    <path class="pressure" transform="translate(156)" stroke="#275675" d="M82 64V34m-5 7 5-7 5 7M82 118v26l-5-7m5 7 5-7M108 91h23l-7 5m7-5-7-5M56 91H33l7 5m-7-5 7-5"/>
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
  scene: ["patterns", 1, "一小片洋葱表皮放到显微镜下，能看到许多细胞。"],
  topic: "细胞结构", sources: [
    ["《Biology 2e》4.2　细胞大小与表面积", "https://openstax.org/books/biology-2e/pages/4-2-prokaryotic-cells"]
  ],
  title: "为什么\u200b多数细胞\u200b都很小？", keywords: "表面积体积比 细胞大小",
  related: ["wilt", "platonic-solids"],
  prompt: "把显微镜下的细胞想成小方块。把右边的棱长调到 2，表面积和体积各变成几倍？",
  essence: "棱长翻倍，表面积变成 4 倍，体积变成 8 倍，单位体积的表面积减半。",
  explain: "细胞通过细胞膜和外界交换物质。把细胞简化成立方体，图中用同一长度单位比较。棱长从 1 增到 2，表面积从 6 增到 24，体积却从 1 增到 8。表面积与体积的比值减半，单位体积可用的交换面积减少。这是限制细胞大小的因素之一，有些细胞会用扁平的形状或表面突起来增大交换面积。",
  question: "把一个大方块切成八个小方块，再把它们分开。露在外面的总面积怎么变？",
  choices: ["变小", "不变", "变大"], correct: 2,
  hint: "切开方块后，多出来的切面也能摸到了。算面积时，别忘了它们。",
  answer: "会变大。原来藏在里面的切面也露出来了。如果沿三个方向各对半切一次，总面积就变成原来的两倍。"
},
{
  id: "energy", form: "diagram", subject: "生物", accent: "#4a7c59",
  scene: ["plants", 5, "兔子正在吃草，一只狐狸悄悄盯上了它。"],
  topic: "生态系统", sources: [
    ["《Biology 2e》46.2　生态系统的能量流动", "https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems"]
  ],
  title: "食物链\u200b越往上，\u200b能量\u200b为什么越少？", keywords: "能量金字塔 营养级",
  related: ["carbon", "leaf-green", "dolphin"],
  prompt: "兔子吃草，狐狸吃兔子。草里储存的能量，最后能全部传给狐狸吗？",
  essence: "兔子只吃掉部分草，还要消耗能量。只有留在兔子体内的能量才可能传给狐狸。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <g class="rise"><path d="M28 157L69 109H251L292 157Z" fill="#a5bd83"/><text x="160" y="139">草 · 生产者</text></g>
    <g class="rise" style="--wait:.55s"><path d="M75 102L112 59H208L245 102Z" fill="#cda768"/><text x="160" y="86">兔 · 草食动物</text></g>
    <g class="rise" style="--wait:1.1s"><path d="M118 52L160 5L202 52Z" fill="#ad624a"/>
    <text x="258" y="34">狐 · 捕食者</text><path d="M193 30h17" stroke="#843929"/></g><text x="160" y="183">每一层能得到的能量（示意）</text>
  </svg>`,
  explain: "草把部分光能存进有机物。草食动物只吃掉其中的一部分，吃进去的也有一部分没被消化。吸收的能量中，又有一部分用于呼吸等生命活动，最终以热的形式散到环境里。留在新增生物量里的能量才可能继续传给捕食者。实际传递比例随生态系统和生物种类而变。",
  question: "没有被草食动物吃掉的草，其中的能量会凭空消失吗？",
  choices: ["会消失", "不会消失"], correct: 1,
  hint: "草枯了以后，哪些生物还能利用它？",
  answer: "不会。草枯死后，其中的有机物还能为分解者等提供能量。沿着这条食物链向上传递的只是其中一部分。"
},
{
  id: "seasons", form: "diagram", subject: "地理", accent: "#24665f",
  scene: ["earth", 1, "同样是六月，北京穿短袖，悉尼却要穿外套。"],
  topic: "地球运动", sources: [
    ["《Astronomy 2e》4.2　四季", "https://openstax.org/books/astronomy-2e/pages/4-2-the-seasons"]
  ],
  title: "南北半球的\u200b季节\u200b为什么相反？", keywords: "四季 春夏秋冬 夏至 冬至",
  related: ["earth", "moon", "shadows"],
  prompt: "六月，北京穿短袖，悉尼穿外套。哪幅图里北极朝向太阳？",
  essence: "六月，北半球朝太阳倾斜，白天更长，阳光照得更直。半年后，南北对调。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <g stroke="#9e692e" fill="#f4cd79"><circle cx="160" cy="94" r="25"/><path class="trace" pathLength="1" fill="none" d="M129 79H104l7-5m-7 5 7 5M129 110H104l7-5m-7 5 7 5M191 79h25l-7-5m7 5-7 5M191 110h25l-7-5m7 5-7 5"/></g>
    <g fill="#244849"><circle cx="58" cy="94" r="40"/><circle cx="262" cy="94" r="40"/></g><path class="light-up" fill="#a4c8ac" d="M58 54a40 40 0 0 1 0 80ZM262 54a40 40 0 0 0 0 80Z"/>
    <path stroke="#a43322" d="M36 145L80 43M240 145L284 43"/><path stroke="#f8e8c6" d="M22 78L94 110M226 78L298 110"/>
    <text x="82" y="33">北</text><text x="286" y="33">北</text><text x="160" y="100">太阳</text><text x="58" y="173">六月至日</text><text x="262" y="173">十二月至日</text>
  </svg>`,
  explain: "地球绕太阳公转时，倾斜的地轴在一年内大致指向同一方向。六月至日前后，北半球中纬度白昼较长，正午太阳也较高。同样一束阳光照到的地面面积较小，单位面积得到的能量更多。此时南半球中纬度恰好相反。半年后，两边交换。",
  question: "如果四季只由地球和太阳的距离决定，能解释南北半球同时一个是夏天、一个是冬天吗？",
  choices: ["不能", "能"], correct: 0,
  hint: "同一时刻，南北半球到太阳的距离相差大吗？",
  answer: "不能。南北半球随同一颗地球公转，到太阳的距离几乎相同，日照角度和白昼长度的季节变化却相反。"
},
{
  id: "moon", form: "interactive-2d", subject: "地理", accent: "#24665f",
  scene: ["earth", 2, "傍晚，屋顶上挂着一弯月牙。再过几晚，它会变成什么样？"],
  topic: "日月运动", sources: [
    ["《Astronomy 2e》4.5　月相与月球运动", "https://openstax.org/books/astronomy-2e/pages/4-5-phases-and-motions-of-the-moon"]
  ],
  title: "月亮\u200b为什么\u200b有圆缺？", keywords: "月亮为什么有时圆有时弯 月相 月牙 阴晴圆缺",
  related: ["earth", "seasons", "tides"],
  prompt: "有时月亮像一把弯弯的镰刀。拖动滑杆，左图里被太阳照亮的那一半也变小了吗？",
  essence: "除了月食，太阳总照亮约半个月球。我们能看见的亮面却时多时少。",
  explain: "左图从北侧俯看，右图把月面北方朝上。模型把轨道简化为圆，忽略月食，大小和距离不按比例。月球绕地球运行时，朝太阳的半球始终被照亮。新月时，月球在靠近太阳的方向，亮面大多背对我们。上弦和下弦时，从地球看，月球和太阳的方向约成直角，月面看起来亮了一半。满月时，亮面几乎正对我们。平常的月相变化和月球进入地球影子的月食有不同的成因。",
  question: "我们看到半圆的月亮时，太阳照亮了整个月球表面的多少？",
  choices: ["约四分之一", "约一半"], correct: 1,
  hint: "看看左边的小月球。右边只画出了从地球能看见的那一面。",
  answer: "约一半。我们只能看见朝向地球的那一面，这一面在上弦月和下弦月时正好一半亮、一半暗。"
},
{
  id: "clouds", form: "diagram", subject: "地理", accent: "#24665f",
  scene: ["earth", 3, "海面上空，白云越长越高。水是怎么跑到天上去的？"],
  topic: "天气与水循环", sources: [
    ["NASA · 云是怎样形成的", "https://science.nasa.gov/kids/earth/how-do-clouds-form/"]
  ],
  title: "看不见的\u200b水蒸气\u200b怎么变成云？", keywords: "云是怎么形成的 水汽 凝结 降水",
  related: ["rain-shadow", "evaporation", "xylem"],
  prompt: "水蒸气看不见，云为什么看得见？顺着上升的箭头，看看水发生了什么变化。",
  essence: "湿空气上升变冷，水蒸气凝成小水滴。小水滴或冰晶散射阳光，云就显出来了。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <defs>
      <radialGradient id="droplet" cx=".3" cy=".22" r=".8"><stop stop-color="#fff"/><stop offset=".4" stop-color="#b7eaf6"/><stop offset="1" stop-color="#4596b7"/></radialGradient>
      <linearGradient id="cloud" x2="0" y2="1"><stop stop-color="white"/><stop offset=".58" stop-color="#f7faf7"/><stop offset="1" stop-color="#b2cbd5"/></linearGradient>
    </defs>
    <path fill="#bad7db" d="M9 162Q44 150 85 162T164 162T245 162T311 162V191H9Z"/>
    <path stroke="#357592" d="M9 162Q44 150 85 162T164 162T245 162T311 162M49 148Q36 126 59 105T80 63l-5 13m5-13 8 10M91 148Q78 126 101 105T122 63l-5 13m5-13 8 10"/>
    <g class="cloud-build"><path fill="url(#cloud)" stroke="#376779" d="M58 63C23 62 33 26 64 32C73 1 117 8 122 31Q160 18 162 48Q162 64 144 63Z"/></g>
    <g fill="#17799b">
      ${[0,1,2,3,4].map(i=>`<circle class="lift-air" style="--wait:${.4*i}s" cx="${i%2 ? 91 : 49}" cy="145" r="2.6"/>`).join("")}
    </g>
    <path stroke="#376779" stroke-dasharray="3 4" d="M143 39L216 57M142 57L203 101"/>
    <circle cx="248" cy="90" r="46" fill="#e0eef0" stroke="#376779"/>
    <g class="condense" style="--wait:1.55s" stroke="#36728a" fill="url(#droplet)"><circle cx="232" cy="78" r="13"/><circle cx="268" cy="80" r="9"/><circle cx="251" cy="110" r="16"/></g>
    <path stroke="#805636" stroke-width="5" d="M232 78h.1M268 80h.1M251 110h.1"/>
    <text x="155" y="96">水蒸气</text><text x="155" y="115">上升冷却</text><text x="82" y="183">水面</text><text x="248" y="31">颗粒与水滴</text>
  </svg>`,
  explain: "空气上升时，周围气压降低，空气膨胀并冷却。温度降到一定程度，水蒸气就能在细小颗粒上凝结。大量微小的水滴聚在一起，散射光线，我们就看到了云。很冷的云中还可能有冰晶。",
  question: "晴天看不到云，是因为空气里一点水都没有吗？",
  choices: ["是，一点水也没有", "不是，可能有水蒸气"], correct: 1,
  hint: "水蒸气和小水滴，哪一种看不见？",
  answer: "空气里可以含有看不见的水蒸气。只有形成足够多的小水滴或冰晶，才会出现可见的云。"
},
{
  id: "rain-shadow", form: "diagram", subject: "地理", accent: "#24665f",
  scene: ["earth", 4, "山这边下着雨，山那边的草坡却晒着太阳。"],
  topic: "天气与水循环", sources: [
    ["NASA 地球观测站 · 玻利维亚安第斯山脉的雨影", "https://science.nasa.gov/earth/earth-observatory/bolivian-andes-8830/"],
    ["NASA · 云是怎样形成的", "https://science.nasa.gov/kids/earth/how-do-clouds-form/"]
  ],
  title: "为什么\u200b一座山\u200b两侧\u200b雨量不同？", keywords: "地形雨 迎风坡 背风坡 气候",
  related: ["clouds", "runoff", "sea-breeze"],
  prompt: "风把湿空气从山的一边送到另一边。假如你住在山脚，哪一边更常需要带伞？",
  essence: "湿空气爬坡时变冷，容易下雨。翻过山后，空气下沉变暖，云就难形成了。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <defs>
      <linearGradient id="wet" x2=".4" y2="1"><stop stop-color="#294d4c"/><stop offset=".65" stop-color="#528354"/><stop offset="1" stop-color="#a7c45b"/></linearGradient>
      <linearGradient id="dry" x2=".4" y2="1"><stop stop-color="#905432"/><stop offset="1" stop-color="#efc780"/></linearGradient>
    </defs>
    <path fill="url(#wet)" d="M6 155L60 136L91 111L103 115L129 76L136 79L164 48V155Z"/>
    <path fill="url(#dry)" d="M164 48L181 66L184 80L206 106L220 112L241 131L314 155H164Z"/>
    <path fill="#3c593b" opacity=".6" d="M164 48L153 94L136 96L115 131L60 155L124 139L144 110L158 102Z"/>
    <path fill="#fff1d0" opacity=".65" d="M164 48L181 66L184 80L206 106L220 112L241 131L207 118L197 107L187 101L175 71L176 87Z"/>
    <path stroke="#3d5c3d" fill="#3d633e" d="M37 150l4-12 4 12m7-5 5-16 5 16m4-5 4-12 4 12m10-9 4-12 4 12m7-4 3-9 3 9"/>
    <path class="trace" pathLength="1" style="--duration:1.2s" stroke="#216888" d="M7 132Q15 97 43 77l-9 1m9-1-3 10"/>
    <path class="cloud-build" fill="#fffdf6" stroke="#426a79" d="M34 75C6 73 17 45 40 49C43 26 75 27 82 48Q115 36 115 64Q112 79 91 75Z"/>
    <g stroke="#2e7096">
      ${[36,49,62,75,88,101].map((x,i)=>`<path class="rainfall" style="--wait:${1.95+i*.13}s" d="M${x} 82l-13 ${i<4?43:25}"/>`).join("")}
    </g>
    <path class="trace" style="--wait:2.05s" pathLength="1" stroke="#2e7096" d="M98 40Q120 20 158 21l-9-6m9 6-9 6"/>
    <path class="trace" pathLength="1" style="--wait:2.77s;--duration:1.65s" stroke="#954927" d="M174 20C228 21 221 101 296 104l-8-7m8 7-9 6"/>
    <g class="light-up" style="--wait:3.35s"><circle cx="284" cy="27" r="15" fill="#f6b63a"/><circle cx="284" cy="27" r="20" fill="#ffc94644"/></g>
    <text x="69" y="179">迎风坡 · 多雨</text><text x="246" y="179">背风坡 · 较干</text><text x="279" y="65">下沉</text><text x="279" y="84">变暖</text>
  </svg>`,
  explain: "潮湿的气流遇到山脉，被迫沿迎风坡上升。空气冷却后，水蒸气凝结成云，可能降下雨雪。越过山顶时，气流已经失去部分水分。沿背风坡下沉时，空气受到压缩而升温，相对湿度下降，不容易形成降水。山后较干的区域称为雨影区。",
  question: "如果湿润气流换了方向，原本较干的那一坡一定还是背风坡吗？",
  choices: ["不一定", "一定是"], correct: 0,
  hint: "从风吹来的方向看，哪一坡先遇到湿润的空气？",
  answer: "不一定。迎风和背风取决于气流方向。当湿气从另一侧吹来，两坡的角色就可能对调。"
},
{
  id: "sky", form: "diagram", subject: "物理", accent: "#3a6ea5",
  scene: ["earth", 5, "抬头看，远离太阳的那片天空也亮得发蓝。"],
  topic: "光与颜色", sources: [
    ["NASA Space Place · 天空为什么是蓝色的", "https://spaceplace.nasa.gov/blue-sky/en/"]
  ],
  title: "天空\u200b为什么是\u200b蓝色的？", keywords: "蓝天 蓝色 晚霞 日落 天为什么是蓝的",
  related: ["dispersion", "leaf-green"],
  prompt: "晴天，离太阳很远的那片天空也亮着。原本朝地面来的阳光，怎么从旁边跑进了眼睛？",
  essence: "空气分子更容易把蓝光散向四面八方，所以从各处天空传来的蓝光特别显眼。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <path d="M0 15H320V188H0Z" fill="#b7dbe5"/>
    <circle cx="45" cy="53" r="19" fill="#f6cf72" stroke="#af7e2c"/>
    <path class="trace" pathLength="1" style="--duration:1.6s" stroke="#ae6033" d="M68 53H293l-10-5m10 5-10 5"/>
    <path class="trace" pathLength="1" stroke="#2b6093" d="M68 59H161"/>
    <g stroke="#2b6093" style="--wait:.72s"><path class="trace" pathLength="1" d="M161 59L108 127l2-11m-2 11 11-4"/><path class="trace" pathLength="1" d="M161 59L227 152l-2-11m2 11-10-6"/><path class="trace" pathLength="1" d="M161 59l66-31-11-1m11 1-6 9"/></g>
    <circle cx="161" cy="57" r="5" fill="#315d86"/>
    <text x="154" y="40">空气分子</text><text x="68" y="114">散射光</text>
    <path fill="#50745b" d="M0 173Q84 159 166 177T320 165V188H0Z"/>
    <path fill="#fffdf6" stroke="#26464d" d="M210 165Q228 146 246 165Q228 183 210 165Z"/><circle cx="228" cy="164" r="6" fill="#26464d"/>
  </svg>`,
  explain: "阳光包含多种颜色。光经过大气时，空气分子会使一部分光改变传播方向，这叫散射。可见光中，蓝光的波长比红光短，受到的散射更强。晴天望向远离太阳的天空，从那个方向进入眼睛的散射光里，蓝色成分相对多。",
  question: "日落时阳光穿过的大气更厚。哪种光更容易被散射，使太阳附近偏红？",
  choices: ["红光更容易散开", "蓝光更容易散开"], correct: 1,
  hint: "沿着图里的光线看，哪种颜色更容易改变方向？",
  answer: "这时阳光斜穿大气，经过的路径较长。较多短波光在途中被散射到别处，沿原方向传来的光里红、橙成分相对增多。"
},
{
  id: "refraction", form: "diagram", subject: "物理", accent: "#3a6ea5",
  scene: ["physics", 2, "一枚硬币躺在盆底。倒入清水，它看起来变近了。"],
  topic: "几何光学", sources: [
    ["《University Physics》第 3 卷 2.3　折射成像（图 2.14）", "https://openstax.org/books/university-physics-volume-3/pages/2-3-images-formed-by-refraction"]
  ],
  title: "为什么\u200b池水\u200b看起来\u200b比实际浅？", keywords: "水池 水变浅 视深 折射",
  related: ["reflection", "dispersion", "sky"],
  prompt: "脸盆底有一枚硬币。加水后从斜上方看，硬币好像升高了。图里哪个位置才是真的？",
  essence: "光斜着穿出水面时拐了弯。眼睛沿直线往回看，就觉得硬币变浅了。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <path fill="#c2dfe5" d="M5 72H315V189H5Z"/><path stroke="#36778b" d="M5 72H315"/>
    <path class="trace" pathLength="1" stroke="#276481" d="M105 172L145 72L180 11"/><path class="trace" pathLength="1" stroke="#276481" d="M105 172L161 72L210 15"/>
    <path class="light-up" stroke="#a33325" stroke-dasharray="4 3" d="M145 72L113 128M161 72L113 128"/>
    <circle class="light-up" style="--wait:1.36s" cx="113" cy="128" r="5" fill="#ae4536"/><circle cx="105" cy="172" r="6" fill="#355e73"/>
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
  scene: ["physics", 3, "一块冰浮在水里，只有一小截露出水面。"],
  topic: "物质与密度", sources: [
    ["《Biology 2e》2.2　水与冰的密度（图 2.14）", "https://openstax.org/books/biology-2e/pages/2-2-water"],
    ["《University Physics》第 1 卷 14.4　阿基米德原理与浮力", "https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy"]
  ],
  title: "冰为什么\u200b能浮在\u200b水面上？", keywords: "冰块 结冰 浮力 氢键",
  related: ["clouds", "xylem"],
  prompt: "冰块越化越小，为什么总有一小截露在水面上？",
  essence: "同样大小，冰比水轻。冰还没完全没入水中，水的浮力就能托住它。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <path fill="#c2dfe5" d="M7 64H313V183H7Z"/>
    <path stroke="#386a81" d="M7 64H313"/><path class="ice-block" d="M92 54H228V153H92Z" fill="#eef8f7" stroke="#386a81"/>
    <path d="M92 64H228" stroke="#386a81" stroke-dasharray="4 4"/>
    <g class="light-up" style="--wait:1.6s"><path stroke="#a43322" d="M160 104V166l-6-10m6 10 6-10"/><path stroke="#206855" d="M160 109V47l-6 10m6-10 6 10"/>
    <text x="160" y="30">浮力</text><text x="192" y="105">冰</text><text x="57" y="53">水面</text><text x="195" y="171">重力</text></g>
  </svg>`,
  explain: "在常压下，水结成普通冰时，氢键让水分子形成有较多空隙的晶体结构。相同质量的水结冰后体积增加，密度比周围的液态水低。冰块只需一部分浸入水中，排开水的重量就能和整块冰的重量相等，因此有一部分露出水面。",
  question: "把一块浮冰切成两半，放回这杯水里。两块冰会怎样？",
  choices: ["都浮着", "都沉底"], correct: 0,
  hint: "把冰块切开，它里面水分子的排列会跟着改变吗？",
  answer: "两块都浮着。每块冰变小了，也变轻了。和同样体积的水比，它们还是更轻。"
},
{
  id: "echo", form: "diagram", subject: "物理", accent: "#3a6ea5",
  scene: ["physics", 4, "对着山谷拍一下手，过了一会儿，山崖那边也响了一声。"],
  topic: "声波", sources: [
    ["《College Physics 2e》17.2　声速、频率和波长", "https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength"]
  ],
  title: "怎样\u200b用回声\u200b估算距离？", keywords: "声音 声波 反射 测距",
  related: ["thunder", "pendulum", "refraction"],
  prompt: "朝山谷对面的岩壁拍一下手，过一会儿又听到一声。图里的两支箭头，哪一支代表回来的声音？",
  essence: "常温空气中，声音每秒约走 340 米。它跑了个来回，算距离要把路程除以 2。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <path fill="#bf8355" d="M266 25L294 9L311 35V173H266Z"/><path fill="#885036" d="M266 25L283 36L277 97L291 173H266Z"/>
    <path d="M275 70l17-9 10-31M286 131l15-19 9-2" stroke="#dda86c"/><path stroke="#4c4336" d="M266 25v148"/>
    <circle cx="44" cy="86" r="9" fill="#346687"/><path stroke="#346687" d="M44 98v32m-14-18 14-8 15-13m-15 39-14 24m14-24 12 24M68 82L266 82l-9-6m9 6-9 6"/>
    <path stroke="#a43322" d="M266 110H68l9-6m-9 6 9 6"/>
    <path class="echo-wave" stroke="#316c8b" d="M64 75q5 7 0 14m6-17q7 10 0 20"/>
    <text x="159" y="68">发出声波</text><text x="159" y="136">反射回来</text><text x="159" y="176">往返路程 = 距离 × 2</text>
  </svg>`,
  explain: "面对一面远墙拍手，声波传到墙面，反射后又回到耳边。把拍手处和耳朵当作同一点，正对墙面时，往返路程约为到墙距离的两倍。用声速乘以等待时间，再除以 2，就得到距离。空气中的声速随温度变化，这里取约 340 米每秒。",
  question: "拍手后过了 1 秒才听到回声。墙离你大约多远？",
  choices: ["约 170 米", "约 340 米"], correct: 0,
  hint: "声音用一秒钟跑了一个来回。到墙边只需要跑一半的路。",
  answer: "约 170 米。声音在这一秒里走了大约 340 米，去和回各走了一半。"
},
{
  id: "cat-eyes", form: "diagram", subject: "生物", accent: "#4a7c59",
  scene: ["coast", 0, "海边窗台上，橘猫的眼睛里有一道黑色的细缝。"],
  topic: "动物的身体", sources: [
    ["华盛顿州立大学兽医教学医院 · 猫眼的结构", "https://hospital.vetmed.wsu.edu/2022/01/03/examining-and-medicating-a-cats-eyes/"],
    ["康奈尔大学兽医学院 · 虹膜与瞳孔", "https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-vision-problems-host-possible-causes"]
  ],
  title: "猫的瞳孔\u200b怎么\u200b变成了\u200b一条缝？", keywords: "海边 seaside 瞳孔 虹膜 猫眼",
  related: ["dolphin", "refraction"],
  prompt: "橘猫从屋里走到阳光下。盯住眼睛中间的黑色部分。",
  heading: "瞳孔是个开口",
  essence: "光线变强，猫的瞳孔通常会缩成竖缝，让更少的光进入眼睛。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <defs>
      <radialGradient id="iris"><stop stop-color="#302518"/><stop offset=".45" stop-color="#b3cb4d"/><stop offset=".8" stop-color="#6f9843"/><stop offset="1" stop-color="#244f3e"/></radialGradient>
      <g id="cat-eye">
        <path fill="#d6883c" d="M-67 1Q-54-52-18-51L0-38 22-52Q54-47 67 1Q46 54 0 52Q-47 53-67 1Z"/>
        <path fill="#382a20" d="M-64-4Q-22-78 58-15L66 11Q12 66-53 20Z"/>
        <ellipse rx="45" ry="41" fill="url(#iris)"/>
        ${Array.from({length:44},(_,i)=>`<path stroke="#ffef9270" stroke-width="1" transform="rotate(${i*360/44})" d="M0 -${i%3+34}V-19"/>`).join("")}
      </g>
    </defs>
    ${[80,240].map((x,i)=>`<g transform="translate(${x} 87)">
      <use href="#cat-eye"/><ellipse class="${i?"pupil":""}" rx="${i?4:29}" ry="33" fill="#162021"/>
      <ellipse cx="-13" cy="-18" rx="9" ry="5" fill="#fff" opacity=".84"/><circle cx="-2" cy="-11" r="2" fill="#fff"/>
    </g>`).join("")}
    <text x="80" y="175">屋里 · 较暗</text><text x="240" y="175">窗边 · 明亮</text>
  </svg>`,
  explain: "那道黑缝叫瞳孔，是眼睛里有颜色的那一圈（虹膜）中央的开口。虹膜里的肌肉能调节开口大小。光线暗下来，瞳孔通常会变大，帮助猫接收更多光线。",
  question: "橘猫又走进昏暗的屋里。瞳孔通常会怎样？",
  choices: ["变窄", "变大"], correct: 1,
  hint: "屋里光线弱，眼睛需要让更多光进来。",
  answer: "瞳孔变大，同样暗的环境下，进入眼睛的光就更多。"
},
{
  id: "dolphin", form: "diagram", subject: "生物", accent: "#4a7c59",
  scene: ["coast", 1, "一只海豚浮出海面，头顶刚好露在空气里。"],
  topic: "动物的身体", sources: [
    ["海豚研究中心 · 海豚的生理结构与呼吸", "https://dolphins.org/dolphin-information/physiology/"]
  ],
  title: "海豚\u200b为什么\u200b总要\u200b浮上来？", keywords: "海边 seaside 鲸豚 鲸鱼 呼吸 换气 哺乳动物",
  related: ["gills", "sea-breeze", "stomata"],
  prompt: "船边传来一声“噗”。看看海豚换气时，头上哪一处露出了水面。",
  heading: "用肺吸空气",
  essence: "海豚用肺呼吸。它得把头顶的呼吸孔露出水面，才能吸进空气。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <defs>
      <linearGradient id="back" x2=".15" y2="1"><stop stop-color="#91c2d5"/><stop offset=".53" stop-color="#457e9e"/><stop offset="1" stop-color="#163c62"/></linearGradient>
      <linearGradient id="water" x2="0" y2="1"><stop stop-color="#70decc" stop-opacity=".42"/><stop offset="1" stop-color="#2f8fb8" stop-opacity=".82"/></linearGradient>
    </defs>
    <clipPath id="bay"><rect x="8" y="37" width="304" height="116" rx="12"/></clipPath>
    <rect x="8" y="37" width="304" height="116" rx="12" fill="#d7eff4"/>
    <g clip-path="url(#bay)"><g class="surfacing">
      <path fill="url(#back)" stroke="#234c6b" d="M43 129Q54 111 111 86Q121 65 150 64Q139 74 144 78C180 69 229 63 242 87Q244 91 266 88Q284 89 272 96C243 117 205 119 179 117Q158 138 133 134Q148 121 147 114Q90 112 43 129Z"/>
      <path fill="#e3f2ee" d="M55 125Q116 99 177 108Q219 116 273 94Q261 110 189 120L174 114Q122 103 55 125"/>
      <path stroke="#234c6b" d="M236 99Q253 100 272 94"/>
      <circle cx="223" cy="94" r="3.6" fill="#0a273b"/><circle cx="224" cy="93" r="1" fill="white"/>
      <ellipse cx="200" cy="70" rx="5" ry="1.7" fill="#172a40"/>
      <path d="M46 128Q42 110 20 110Q25 121 35 128Q23 131 20 146Q39 142 46 128" fill="#34678a"/>
    </g></g>
    <path fill="url(#water)" d="M8 85Q48 81 88 85T168 85T248 85T312 85V144Q312 153 302 153H18Q8 153 8 144Z"/>
    <path stroke="#187295" d="M8 85Q48 81 88 85T168 85T248 85T312 85"/>
    <g class="mist" stroke="#287595" stroke-width="1.5"><path d="M195 61Q184 55 188 44M199 60Q198 46 191 40M203 61Q208 53 203 46"/></g>
    <g class="breath"><path stroke="#2d6c83" d="M167 26H203L200 62"/><text x="137" y="30">呼吸孔</text>
      <path stroke="#4886a3" class="exhale" d="M195 60Q193 46 179 40m9 2-9-2 2 8"/>
      <path stroke="#a84d26" class="inhale" d="M226 40Q211 42 207 60l-3-9m3 9 8-5"/></g>
    <text x="80" y="177">先呼气</text><text x="240" y="177">再吸气</text>
  </svg>`,
  explain: "海豚是哺乳动物。它没有鱼鳃，不能像鱼那样从水中获取氧气。浮上来时，它通过头顶的呼吸孔呼出气体，再吸入空气。潜水时，呼吸孔紧闭。",
  question: "海豚换气，必须把整个身体跳出水面吗？",
  choices: ["只要露出呼吸孔", "必须跳出来"], correct: 0,
  hint: "想想空气从哪里进入海豚的身体。",
  answer: "头顶的呼吸孔接触到空气，海豚就能换气。"
},
{
  id: "sea-breeze", form: "diagram", subject: "地理", accent: "#24665f",
  scene: ["coast", 2, "海边的风向袋朝着沙丘飘，风是从哪边来的？"],
  topic: "天气与水循环", sources: [
    ["美国国家气象局 · 夏威夷的海风和陆风", "https://www.weather.gov/hfo/kids"]
  ],
  title: "白天\u200b吹向岸的风，\u200b夜里\u200b会掉头吗？", keywords: "海边 seaside 陆风 海陆风 风向 温差",
  related: ["tides", "rain-shadow"],
  prompt: "海在左，陆地在右。沿着贴近地面的蓝箭头，看看风从哪边来。",
  heading: "风从哪边来？",
  essence: "晴天里，如果没有别的强风，白天常吹海风，夜里可能改吹陆风。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    ${[6,166].map((x,i)=>`<g transform="translate(${x} 0)">
      <rect y="12" width="148" height="135" rx="10" fill="${i?'#2e4c68':'#d2edf5'}"/>
      <circle cx="${i?126:22}" cy="32" r="12" fill="${i?'#fff5bf':'#f5ab3b'}"/>
      ${i?'<circle cx="131" cy="28" r="10" fill="#2e4c68"/>':''}
      <text x="${i?64:85}" y="61" style="fill:${i?'#fff4d8':'#823818'}">暖空气</text>
      <path fill="#438da9" d="M0 114H94V147H0Z"/><path stroke="#b3e9ee" d="M6 121h23m4 11h31m-17-9h9"/>
      <path fill="#eaba77" d="M56 147Q83 99 148 98V147Z"/>
      <path stroke="#779c4a" stroke-width="6" d="M100 108Q126 99 145 100"/>
      <g transform="${i?'translate(148) scale(-1 1)':''}">
        <path class="breeze" stroke="${i?'#91eeff':'#156392'}" stroke-width="3.5" d="M20 91H121"/><path stroke="${i?'#91eeff':'#156392'}" stroke-width="3.5" d="M111 84l10 7-10 7"/>
        <path class="trace" style="--duration:1.2s" pathLength="1" stroke="${i?'#ffc584':'#b3532b'}" stroke-width="3" d="M120 77Q134 55 112 41l2 9m-2-9 10-1"/>
      </g>
      <g style="font-weight:bold"><text x="34" y="140" style="fill:white">海</text><text x="118" y="140">陆</text></g>
      <text x="74" y="177">${i?'夜里 · 陆风':'白天 · 海风'}</text>
    </g>`).join("")}
  </svg>`,
  explain: "白天，陆地通常比海面升温快。陆地上方的空气受热上升，海上较凉的空气贴近地面补过来。夜里陆地降温快，海面相对暖，近地面的风可能反过来。遇上强风，这种变化就不一定明显。",
  question: "傍晚，风从陆地吹向海面，该叫它什么？",
  choices: ["海风", "陆风"], correct: 1,
  hint: "风的名字取决于它从哪里来。",
  answer: "陆风从陆地吹向海面，海风则从海上吹向陆地。"
},
{
  id: "tides", form: "diagram", subject: "地理", accent: "#24665f",
  scene: ["coast", 3, "早上还浮着的小渔船，怎么停在湿沙上了？"],
  topic: "海洋与海岸", sources: [
    ["美国国家海洋局 · 什么是潮汐", "https://oceanservice.noaa.gov/facts/tides.html"],
    ["美国国家海洋局 · 太阴日与潮汐周期", "https://oceanservice.noaa.gov/facts/tidefrequency.html"],
    ["美国国家海洋局 · 各地的潮汐类型", "https://oceanservice.noaa.gov/education/tutorial_tides/tides07_cycles.html"]
  ],
  title: "海水\u200b为什么会\u200b涨落？", keywords: "海边 seaside 潮水 潮汐 涨潮 退潮 引力",
  related: ["shadows", "moon"],
  prompt: "盯住码头柱子上的红线。水面升高时，小船和红线谁会跟着动？",
  heading: "小船随水升降",
  essence: "月球和太阳对地球各处的引力有差别，使海面有规律地升降，形成潮汐。",
  svg: `<svg class="plate" viewBox="0 0 320 200">
    <defs>
      <linearGradient id="tide-sea" x2="0" y2="1"><stop stop-color="#74dbd1"/><stop offset="1" stop-color="#256c96"/></linearGradient>
      <clipPath id="harbor"><rect x="9" y="12" width="302" height="141" rx="10"/></clipPath>
    </defs>
    <g clip-path="url(#harbor)">
      <path fill="#cbe7f1" d="M9 12H311V153H9Z"/>
      <path fill="#849f89" d="M9 98Q67 32 132 97Q247 43 311 72V153H9Z"/>
      <path fill="#e7c088" d="M9 134L311 118V153H9Z"/>
      <path fill="#975634" stroke="#704027" d="M53 42h21v101H53Z"/><path stroke="#fff1c8" stroke-width="4" d="M58 50v77"/>
      <path stroke="#c33522" stroke-width="7" d="M51 61h25"/><path stroke="#994229" d="M34 61H49"/><text x="32" y="53">红线</text>
      <g class="tide">
        <path fill="url(#tide-sea)" fill-opacity=".87" d="M9 73Q51 69 92 73T176 73T260 73T311 73V160H9Z"/>
        <path stroke="#fff" d="M26 81h24m49 7h33m72 9h67m-159 7h48m118-26h22"/>
        <g class="rock-boat">
        <path stroke="#70432a" d="M175 33V16"/><path fill="#bc4b28" d="M175 16l19 5-19 4Z"/>
        <path fill="#f5e3c4" stroke="#734d3a" d="M145 57V33H194L209 57Z"/><path stroke="#99462e" stroke-width="5" d="M141 33H198"/>
        <path stroke="#285265" stroke-width="9" d="M156 44h8m13 0h12"/>
        <path fill="#d57b28" stroke="#7d4626" d="M119 54Q176 62 251 49L227 74H134Z"/>
        <path stroke="#fff2d6" stroke-width="4" d="M128 60Q186 68 240 56"/>
        <path stroke="#275874" stroke-width="3" d="M127 74h109"/>
        </g>
        <path class="rippling" stroke="white" stroke-width="1.6" d="M14 73h33m19 4h63m84-3h65m-127 9h39"/>
      </g>
    </g>
    <text x="160" y="177">同一个码头 · 水面升高</text>
  </svg>`,
  explain: "月球对靠近它的一侧拉得更强，对远离它的一侧拉得更弱。太阳也有类似的作用。海水在这些作用下运动，海岸和海底的形状也会影响潮汐。有的海岸在约 24 小时 50 分钟里有两次高潮，有的只有一次。图中把几小时的变化加快了。",
  question: "涨潮时，码头柱子露出水面的部分会怎样？",
  choices: ["变长", "变短", "不变"], correct: 1,
  hint: "柱子固定在海底，水面在升高。",
  answer: "水淹过了更多的柱身，水面以上的部分就短了。"
},
{
  id: "shadows", form: "interactive-2d", subject: "物理", accent: "#3a6ea5",
  scene: ["coast", 4, "沙滩上的红白杆，拖着一条斜斜的长影子。"],
  topic: "几何光学", sources: [
    ["得克萨斯农工大学 · 立杆测影实验", "https://people.tamu.edu/~kevinkrisciunas/gnomon.html"]
  ],
  title: "太阳越高，\u200b影子越短吗？", keywords: "海边 seaside 日影 光的直线传播 太阳高度角",
  related: ["thunder", "seasons"],
  prompt: "两根杆都高 1 米。把右边的太阳调低，看看影子尖端往哪儿走。",
  heading: "看杆顶那束光",
  essence: "同一根直杆立在平地上，太阳越高，光越接近竖直，影子就越短。",
  explain: "看那条擦过杆顶的光线。它和地面相交的地方就是影子尖端。杆、影子和光线围成直角三角形。太阳光线与水平面的夹角叫太阳高度角。影长等于杆高除以这个角的正切值。",
  question: "太阳高度角是 45°，1 米高的杆投下多长的影子？",
  choices: ["0.5 米", "1 米", "2 米"], correct: 1,
  hint: "把滑杆拖到 45°，比较杆和影子。",
  answer: "这时直角三角形的两条直角边一样长，影长也是 1 米。"
},
{
  id: "thunder", form: "interactive-2d", subject: "物理", accent: "#3a6ea5",
  scene: ["coast", 5, "海面上空亮了一下，过了一会儿才听见雷声。"],
  topic: "声波", sources: [
    ["美国国家气象局 · 雷声的产生", "https://www.weather.gov/safety/lightning-science-thunder"],
    ["《University Physics》第 1 卷 17.2　声速", "https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound"]
  ],
  title: "为什么\u200b雷声\u200b比闪电\u200b晚到？", keywords: "海边 seaside 打雷 闪电 光速 声速 雷电",
  related: ["echo", "clouds"],
  prompt: "把右边的闪电调远。看加速演示，哪边的声波先到灯塔？",
  heading: "光先到，声音后到",
  essence: "闪电的光比雷声传播得快得多。离闪电越远，通常等得越久。",
  explain: "闪电让周围的空气迅速升温、膨胀，产生雷声。把闪电简化成一个发声点，忽略光传播的时间，取空气中声速约每秒 340 米。声音只走一趟，等待时间约等于距离除以声速。图中声波加速播放。",
  question: "闪电离灯塔 1 020 米，约几秒后雷声到达？",
  choices: ["约 3 秒", "约 6 秒"], correct: 0,
  hint: "雷声直接传到灯塔，需要像回声那样往返吗？",
  answer: "只走一趟。1 020 除以 340，约为 3 秒。"
},
{
  id: "frog", form: "diagram", subject: "生物", accent: "#4a7c59",
  scene: ["pond", 0, "水草旁有只长着小脚的蝌蚪，尾巴还在摆。"],
  topic: "动物的成长", sources: [
    ["密苏里州保护局 · 青蛙和蟾蜍","https://mdc.mo.gov/wildlife/wildlife-facts/amphibian-and-reptile-facts/toad-frog-facts"],
    ["美国地质调查局 · 两栖动物幼体和卵野外指南","https://www.umesc.usgs.gov/documents/reports/2002/amphibian_larvae_and_eggs_field_guide.pdf#page=11"]
  ],
  title: "小蝌蚪的\u200b尾巴\u200b哪儿去了？", keywords: "池塘 pond 青蛙 蝌蚪 变态发育 两栖动物",
  related: ["dragonfly","gills"],
  prompt: "上周它还像个小逗号。盯住右边，长出第一对腿时，尾巴还在吗？",
  heading: "尾巴被身体吸收了",
  essence: "先能看见后腿，再看见前腿。变成小青蛙时，尾巴逐渐被身体吸收。",
  svg: waterside(`<defs>
      <radialGradient id="skin" cx=".4" cy=".3" r=".75"><stop stop-color="#c6dc60"/><stop offset=".65" stop-color="#56863e"/><stop offset="1" stop-color="#214a35"/></radialGradient>
      <g id="tad">
        <path fill="#fdedaaaa" stroke="#71804c" stroke-width=".9" d="M0-9C30-29 56 10 78-16C66 20 31-1 0 12Z"/>
        <path fill="#434c32" d="M0-7C31-16 53 9 75-13Q64 3 40-1L0 7Z"/>
      </g>
      <g id="head">
        <path fill="url(#skin)" stroke="#355031" d="M-30 0C-29-18-7-25 12-15S30 4 16 13Q-13 26-30 4Z"/>
        <path fill="#fff2bc" d="M-29 4Q-18 12 10 11Q-14 27-29 4"/>
        <path stroke="#243d2a" stroke-width="1.2" d="M-29 4q8 5 17 3"/>
        <use href="#eye" x="-16" y="-7"/><path stroke="#345123" stroke-width="4" d="M-2-11h3m9 5h1M0 0h1"/>
      </g>
    </defs>
    <path fill="url(#pool)" d="M8 54Q67 44 129 52T312 50V133Q312 154 282 154H38Q8 154 8 132Z"/>
    <use href="#rush" transform="translate(25 140) scale(.65)"/><use href="#rush" transform="translate(297 147) scale(-.56 .57)"/>
    <g fill="#fff" fill-opacity=".4" stroke="#ecffff" stroke-width=".8">
      <circle class="bubble" cx="47" cy="106" r="3"/><circle class="bubble" cx="51" cy="99" r="1.6" style="--wait:.6s"/>
    </g>
    <use href="#glint" y="65"/><use href="#glint" y="128"/>
    <g transform="translate(57 93) rotate(-13)"><g class="swim"><g class="tail-beat"><use href="#tad"/></g><use href="#head"/></g></g>
    <path stroke="#1f5d68" d="M137 97h22l-7-6m7 6-7 6"/>
    <g transform="translate(211 92) scale(1.25)">
      <g class="resorb"><use href="#tad"/></g>
      <g class="hind" stroke="#3d682c" fill="#87b642">
        <path d="M12-6Q12-17 31-21Q35-20 31-17L24-10Q32-12 39-8L45-11L41-7L46-5L39-5L31-7Q13 1 18-10L20-13Z"/>
        <path d="M12 7Q17 3 32 17Q36 24 24 21L21 20L31 26L40 23L36 26L41 28L33 29Q24 28 15 18Q14 15 24 16Q5 16 12 7Z"/>
      </g>
      <use href="#head"/>
      <path class="fore" stroke="#3d682c" fill="#a1c951" d="M-6 7Q0 13-2 22L-11 24L-17 27L-14 23L-19 21L-9 21Q-7 17-12 9M-8-16Q-4-26-10-24L-14-24L-18-28L-17-24L-22-22L-13-21L-13-16"/>
    </g>
    <g class="light-up" style="--wait:1.4s"><text x="268" y="26">后腿</text><path stroke="#305538" d="M267 32L254 59"/></g>
    <g class="light-up" style="--wait:2.9s"><text x="173" y="26">前腿</text><path stroke="#305538" d="M173 32L193 56"/></g>`, ["小蝌蚪","长腿，尾巴缩短"]),
  explain: "常见的青蛙从卵里孵出来时是蝌蚪，靠尾巴摆动游泳。前腿刚露出来时，它还能拖着尾巴游。后来，尾巴里的组织逐渐分解，身体能再利用其中的物质。这样从幼体到成体的大变样叫变态发育。",
  question: "看见一只四条腿、还有短尾巴的小蛙，正常吗？",
  choices: ["正常","不正常"], correct: 0,
  hint: "把动画往回拖，停在前腿刚露出来的时候。",
  answer: "正常。四条腿已经露出来了，尾巴还没完全被吸收。"
},
{
  id: "dragonfly", form: "diagram", subject: "生物", accent: "#4a7c59",
  scene: ["pond", 1, "蓝蜻蜓下方，有一副紧抱草茎的空壳。"],
  topic: "动物的成长", sources: [
    ["英国蜻蜓学会 · 蜻蜓的一生","https://british-dragonflies.org.uk/wp-content/uploads/2019/04/BDS-Dragonfly-Information-Pack.pdf#page=14"]
  ],
  title: "蜻蜓脚下的\u200b空壳\u200b是谁的？", keywords: "池塘 pond 蜻蜓 水虿 羽化 昆虫 蜕皮",
  related: ["frog","strider"],
  prompt: "清早，芦苇上多了一只“小虫”。看它背上出来了什么。",
  heading: "一只蜻蜓，两副模样",
  essence: "蜻蜓的幼虫生活在水里。它爬出水面，最后一次蜕皮，留下空壳。",
  svg: waterside(`<path fill="url(#pool)" d="M9 124Q72 114 180 124T311 121V151H9Z"/>
    <use href="#glint" y="137"/><use href="#rush" transform="translate(30 144) scale(.8)"/><use href="#rush" transform="translate(284 144)"/>
    <path stroke="url(#reed)" stroke-width="7" d="M185 150Q168 54 188 11"/>
    <g transform="translate(164 101)" stroke="#724223" fill="url(#rock)">
      <path d="M-10-12L-16-22L-19-8M-9 0L-20-7L-24 4M-8 4L-18 8L-22 20M8-10L14-21L16-9M8-4L17 0L16 9M8 8L16 13L16 20"/>
      <path d="M-9-7Q-17-18 0-19Q17-18 9-7Q15 5 0 24Q-15 5-9-7Z"/>
      <path stroke-width="1" d="M-9-6H9M-9 3H9M-6 9H6M-3 15H3M0-16V-5"/>
    </g>
    <g class="emerge">
      <g class="abdomen">
        <path fill="#217596" stroke="#17436b" d="M159 41Q159 78 165 100Q171 72 169 41Z"/>
        <path stroke="#82e3ef" stroke-dasharray="1 6" stroke-width="6" d="M164 51L165 93"/>
      </g>
      <path stroke="#295443" d="M156 31l-9-5-4-6M157 37l-12 3-5 6M158 43l-9 11 2 8M170 31l10-5 1-7M171 37l9 2 2-5M171 43l10 7-1 6"/>
      ${[-1,1].map(k=>`<g transform="translate(164 39) scale(${k} 1)">
        <g class="wings" stroke="#276783" stroke-width=".9" fill="#ccf5f3" fill-opacity=".87">
          <path d="M0 1C40-16 111-42 109-20C106-3 58 0 0 1ZM3 4C41 1 102 0 104 22C105 34 41 22 3 4Z"/>
          <path d="M5 0L101-21M8 5L98 19M28-6L39-1L47-11L59-4L68-15L83-9L87-19M37 9L52 4L60 13L77 8L85 17" fill="none"/>
          <path stroke="#8c5529" stroke-width="2.5" d="M88-24l10-1M87 10l8 3"/>
        </g></g>`).join("")}
      <ellipse cx="164" cy="38" rx="9" ry="14" fill="url(#bead)" stroke="#104968"/>
      <circle cx="158" cy="22" r="8" fill="#19777d" stroke="#1d414c"/><circle cx="170" cy="22" r="8" fill="#19777d" stroke="#1d414c"/>
      <path stroke="#f8ffdc" stroke-width="3" d="M154 20l2-2m10 2 2-2"/>
    </g>
    <g class="light-up" style="--wait:2.5s"><text x="94" y="104">空壳</text><path d="M114 100H143" stroke="#805030"/></g>`, ["爬出水面","脱壳展翅"]),
  explain: "蜻蜓的幼虫叫水虿（chài）。它抓牢草茎，背上的旧外骨骼裂开，成虫从中慢慢抽出身体。体液进入翅脉，柔软的翅膀逐渐展开。要等翅膀和身体变硬，它才能飞走。这里把过程加快了。",
  question: "刚脱壳的蜻蜓为什么先停在草茎上？",
  choices: ["等壳长回来","等翅膀变硬"], correct: 1,
  hint: "刚展开的翅膀还是软的。",
  answer: "它得先展开翅膀，等翅膀变硬才能飞。"
},
{
  id: "gills", form: "diagram", subject: "生物", accent: "#4a7c59",
  scene: ["pond", 2, "小金鱼没吃东西，嘴和眼睛后面的鳃盖却一直在动。"],
  topic: "动物的身体", sources: [
    ["夏威夷大学马诺阿分校 · 鱼类的结构与功能","https://manoa.hawaii.edu/exploringourfluidearth/biological/fish/structure-and-function-fish"]
  ],
  title: "金鱼\u200b一直张嘴，\u200b是饿了吗？", keywords: "池塘 pond 金鱼 鱼鳃 呼吸 溶解氧",
  related: ["dolphin","frog"],
  prompt: "一粒鱼食也没有。跟着蓝线，看从嘴里进去的水从哪里出来。",
  heading: "金鱼也需要氧气",
  essence: "水从嘴里进，流过鳃，再从鳃盖后流出。鳃能从水中吸收溶解的氧气。",
  svg: waterside(`<defs>
      <linearGradient id="carp" x2=".25" y2="1"><stop stop-color="#cf461c"/><stop offset=".42" stop-color="#ff9b2e"/><stop offset=".8" stop-color="#ffd576"/><stop offset="1" stop-color="#fff8db"/></linearGradient>
      <pattern id="scales" width="15" height="12" patternUnits="userSpaceOnUse"><path d="M0 0Q12 6 0 12M8-6Q20 0 8 6T8 18" stroke="#ffe393" stroke-width="1"/></pattern>
    </defs>
    <path fill="url(#pool)" d="M8 44Q65 31 138 42T312 33V132Q312 156 282 156H36Q8 156 8 132Z"/>
    <use href="#glint" y="53"/><use href="#rush" transform="translate(294 148) scale(-.7 .7)"/>
    <g class="swim" stroke="#b34d25" fill="url(#carp)">
      <path class="fin" d="M208 82Q252 39 282 45Q264 58 258 84Q259 104 283 128Q254 132 207 94Z"/>
      <path d="M109 52Q155 8 179 31L192 64M152 114L178 138L183 113"/>
      <path id="body" d="M52 93C77 34 155 22 216 78L226 97Q163 119 133 125Q77 134 52 93Z"/>
      <use href="#body" fill="url(#scales)" opacity=".66"/>
      <path d="M52 93Q68 46 120 46Q147 79 117 125Q74 125 52 93Z"/>
      <use href="#eye" transform="translate(82 73) scale(1.42)"/>
      <g class="pectoral"><path d="M133 100Q166 101 173 124Q149 124 133 100"/>
        <path fill="none" stroke="#e38732" stroke-width=".9" d="M136 103L162 120M139 102L159 111"/></g>
      <path fill="#a83425" class="operculum" d="M113 54Q138 86 109 119Q150 95 113 54Z"/>
      <ellipse class="gulp" cx="57" cy="93" rx="5.5" ry="6" fill="#792b14" stroke="#f38b37"/>
      <path fill="none" stroke="#e6ffff" stroke-width="6" d="M19 93H76Q132 79 124 103T162 145"/>
      <path fill="none" class="flow-line" stroke="#14638a" stroke-width="3" d="M19 93H76Q132 79 124 103T162 145"/>
      <path stroke="#14638a" fill="none" d="M37 86l9 7-9 7M148 135l10 8-13 3"/>
    </g>
    <path d="M97 22H121L122 54" stroke="#663321"/><text x="79" y="26">鳃</text>`, ["嘴里进水","鳃盖后出水"]),
  explain: "水里溶着氧气。金鱼张合嘴和鳃盖，让新鲜的水不断流过鳃。鳃上有许多很薄的小片，里面有细小的血管。氧气从水里进入血液，二氧化碳则从血液进入水里。",
  question: "金鱼和海豚，谁可以直接用鳃从水里取氧？",
  choices: ["金鱼","海豚","都可以"], correct: 0,
  hint: "想想哪一种动物必须到水面换气。",
  answer: "金鱼有鳃。海豚用肺呼吸，得浮上水面吸空气。"
},
{
  id: "strider", form: "diagram", subject: "物理", accent: "#3a6ea5",
  scene: ["pond", 3, "水黾在水面上停住，细腿下方有小小的凹窝。"],
  topic: "水面与波", sources: [
    ["美国地质调查局 · 水的表面张力","https://www.usgs.gov/water-science-school/science/surface-tension-and-water"]
  ],
  title: "水黾\u200b怎么站在\u200b水面上？", keywords: "池塘 pond 水黾 表面张力 昆虫",
  related: ["ripples","ice"],
  prompt: "水黾（mǐn）轻轻落下。看长腿碰到水的地方，水面还是平的吗？",
  heading: "凹下去的水面也能托住它",
  essence: "水面有表面张力。水黾的长腿把水面压出浅窝，四周的水面向上拉住腿。",
  svg: waterside(`<path fill="url(#pool)" class="dimples" d="M8 98H32Q48 98 60 112Q72 98 87 98H221Q238 98 251 112Q265 98 280 98H312V142Q312 155 298 155H22Q8 155 8 142Z"/>
    <use href="#glint" y="131"/>
    <g class="land">
      <g stroke="#654125" stroke-width="2.4"><path opacity=".58" d="M148 61L63 45L26 91M166 57L207 38L228 91M181 57L219 63L236 91"/>
      <path d="M148 62L86 52L60 112M166 60L213 62L251 112M180 58L200 83L232 86M182 52Q207 11 236 19M186 54Q225 32 245 43"/></g>
      <path fill="url(#rock)" stroke="#463627" d="M92 76Q112 52 166 51Q190 44 185 61Q163 70 92 76Z"/>
      <path d="M96 74L154 60" stroke="#fff1b2"/><use href="#eye" x="180" y="54"/>
    </g>
    <g class="light-up" style="--wait:1.5s" stroke="#0e527e">
      ${[60,251].map(x=>`<g transform="translate(${x} 112)"><path d="M-24 8Q0 19 24 8M0 27V8l-5 6m5-6 5 6"/></g>`).join("")}
    </g>`, ["脚下凹下去","水面向上托"]),
  explain: "水分子彼此吸引，水面有收缩的趋势。腿压出浅窝时，周围的水面斜着向上拉。各个方向的拉力合起来，就有一股向上的力。水黾身体轻，几条长腿分担重量，水面就能托住它。",
  question: "两条长腿下的水面有什么变化？",
  choices: ["向上鼓起","向下凹陷"], correct: 1,
  hint: "把画面停在腿刚碰水的地方，再慢慢往后拖。",
  answer: "腿把水面压下去，凹窝四周的水面向上拉。"
},
{
  id: "ripples", form: "diagram", subject: "物理", accent: "#3a6ea5",
  scene: ["pond", 4, "雨点落下，池塘里冒出一圈又一圈波纹。"],
  topic: "水面与波", sources: [
    ["《Physics》13.1　波的类型","https://openstax.org/books/physics/pages/13-1-types-of-waves"]
  ],
  title: "波纹\u200b会把木塞\u200b带走吗？", keywords: "池塘 pond 波动 涟漪 水波 传播 能量",
  related: ["reflection","echo"],
  prompt: "雨点落进池塘。盯住右边的虚线，波纹经过后，木塞跑远了吗？",
  heading: "波纹向前，木塞起伏",
  essence: "波把能量传向远处。平静水面上，小波经过时，木塞主要在原处附近起伏。",
  svg: waterside(`<ellipse cx="160" cy="100" rx="152" ry="57" fill="url(#pool)"/>
    <use href="#glint" y="111"/><use href="#glint" y="82"/>
    <g transform="translate(160 100)">
      <circle class="splash" r="6" fill="url(#bead)"/>
      ${[0,1,2].map(i=>`<g class="ring" style="--wait:${.85+i*.42}s">
        <ellipse rx="140" ry="50" stroke="#1f7993" stroke-width="3"/>
        <ellipse rx="140" ry="50" cy="-2" stroke="#efffff"/>
      </g>`).join("")}
      <g class="still-rings"><ellipse rx="109" ry="39" stroke="#eaffff" opacity=".78"/><ellipse rx="77" ry="27" stroke="#eaffff" opacity=".85"/></g>
    </g>
    <path stroke="#744825" stroke-dasharray="3 4" d="M251 49V144"/>
    <g class="bob"><ellipse cx="251" cy="107" rx="17" ry="4" fill="#1f56688c"/>
      <path fill="url(#rock)" stroke="#7b472c" d="M239 86H263V101C263 110 239 110 239 101Z"/>
      <ellipse cx="251" cy="86" rx="12" ry="5" fill="#f8ce80" stroke="#87512c"/>
      <path stroke="#83472b" d="M243 92v2m6 5h2m7-6v3M248 85h3"/></g>
    <text x="251" y="31">软木塞</text>`, ["波纹往外扩","木塞上下动"]),
  explain: "水面一处受到扰动，附近的水也跟着动起来，起伏就传开了。真实的水还会前后运动，木塞也可能稍有漂移。图里突出上下起伏。要是有水流，木塞就可能顺流漂远。",
  question: "没有水流时，小波经过，什么传到了远处？",
  choices: ["波的能量","原来那团水"], correct: 0,
  hint: "木塞跟着附近的水动。看看它最后在哪里。",
  answer: "波把能量传开，木塞只在原来的位置附近起伏。"
},
{
  id: "reflection", form: "diagram", subject: "物理", accent: "#3a6ea5",
  scene: ["pond", 5, "白鹭低头时，水下的另一只白鹭也跟着动。"],
  topic: "几何光学", sources: [
    ["《Physics》16.1　光的反射","https://openstax.org/books/physics/pages/16-1-reflection"]
  ],
  title: "池塘里\u200b怎么\u200b多了一只\u200b白鹭？", keywords: "池塘 pond 白鹭 镜面反射 倒影 虚像",
  related: ["refraction","ripples"],
  prompt: "从鸟眼出发，跟着橙线走。光在哪儿拐了弯，又到了谁的眼里？",
  heading: "平静的水面像镜子",
  essence: "白鹭身上的光被水面反射进眼睛。沿来光方向往回看，就看到了水下的倒影。",
  svg: waterside(`<defs>
      <g id="egret" transform="translate(0 6) scale(1 .82)">
        <path stroke="#383827" stroke-width="2.4" d="M61 93L56 71M71 93L66 72"/>
        <path fill="#fffefa" stroke="#5b7886" stroke-width="1.2" d="M23 75Q44 49 67 50C84 49 55 41 61 25Q70 6 92 23L82 29C59 26 102 55 75 69Q55 80 23 75Z"/>
        <path fill="#e2e9e6" d="M27 73Q48 53 68 55Q62 67 27 73"/>
        <path fill="#d98020" d="M86 22L116 30L85 27"/><circle cx="80" cy="22" r="2.4" fill="#212e31"/>
      </g>
    </defs>
    <path fill="url(#pool)" d="M9 82H311V152Q249 171 165 159T9 154Z"/>
    <use href="#egret"/><g class="mirror"><use href="#egret" transform="translate(0 164) scale(1 -1)" opacity=".72"/></g>
    <use href="#glint" y="104"/><path stroke="#237289" d="M10 82H310"/>
    <path stroke="#526957" stroke-dasharray="3 4" d="M160 17V82"/>
    <path fill="white" stroke="#704129" d="M230 23Q248 6 266 23Q248 39 230 23Z"/><use href="#eye" x="244" y="23"/>
    <path class="trace" style="--duration:1.9s" stroke="#c34c19" stroke-width="2.5" pathLength="1" d="M80 24L160 82L240 24"/>
    <path class="extension" stroke="#225380" stroke-dasharray="4 4" d="M160 82L80 140"/>
    <g class="light-up" style="--wait:1.7s" stroke="#ad4219"><path d="M117 44l4 10-11-1M193 51l11-1-3 10M142 69Q151 60 160 60T178 69"/></g>
    <g class="light-up" style="--wait:2.9s"><text x="222" y="125">反向延长</text><path d="M188 119L123 109" stroke="#225380"/></g>`, ["白鹭的倒影","光进了眼睛"]),
  explain: "在反射点画一条垂直于水面的虚线。入射光和反射光与它的夹角一样大。眼睛沿反射光往回看，好像光来自水下。水面平静时，白鹭身上每一点和它的像到水面的距离相等。蓝线表示反向延长的方向。",
  question: "鸟眼高出平静水面 30 厘米，倒影的眼睛在哪里？",
  choices: ["水下 15 厘米","水下 30 厘米"], correct: 1,
  hint: "把水面当作一条对称轴。",
  answer: "鸟眼和它的像到水面的距离相等，都是 30 厘米。"
},
{
  id: "evaporation", form: "diagram", subject: "地理", accent: "#24665f",
  scene: ["mountain", 0, "雨后，岩石的小凹坑里盛着一汪清水。"],
  topic: "天气与水循环", sources: [
    ["美国地质调查局 · 蒸发与水循环","https://www.usgs.gov/water-science-school/science/evaporation-and-water-cycle"]
  ],
  title: "水没烧开，\u200b水洼\u200b怎么干了？", keywords: "山间 mountain 蒸发 水蒸气 水坑",
  related: ["clouds","runoff"],
  prompt: "假设石坑不漏水。看水边的深色印子，和水面之间的空隙怎么变了？",
  heading: "水面上的分子溜走了",
  essence: "有些水分子从水面跑进空气，变成看不见的水蒸气。水不用烧开也能蒸发。",
  svg: waterside(`<circle cx="59" cy="39" r="27" fill="#ffe490" opacity=".5"/><circle cx="59" cy="39" r="19" fill="#ffbb39"/>
    <path fill="url(#rock)" d="M7 113L35 82L103 75L158 89L245 68L311 105V142L269 157L52 152L7 138Z"/>
    <path fill="#6d5545" d="M36 110Q49 95 137 94Q276 88 281 107Q261 136 124 131Q56 129 36 110Z"/>
    <g class="puddle"><ellipse cx="158" cy="113" rx="101" ry="15" fill="url(#pool)"/><path stroke="#fffeed" d="M80 111h30m5 0h8m60 7h49"/></g>
    <use href="#rush" transform="translate(278 103) scale(.65)"/>
    ${[111,154,201,135,176,217].map((x,i)=>`<g transform="translate(${x} 110)"><circle class="vapor" style="--wait:${i*.54}s" r="4" fill="url(#bead)" stroke="#246b92" stroke-width=".7"/></g>`).join("")}
    <text x="184" y="20">蓝点代表水分子</text>`, ["小水洼","水面在缩小"]),
  explain: "水分子一直在运动。有些分子能从水面离开，也有水分子从空气回到水里。离开的比回来的多，水就慢慢变少了。蒸发需要能量，阳光可以提供能量。图里的蓝点是放大画出的水分子。",
  question: "水洼变小了，为什么没看见白雾？",
  choices: ["水蒸气看不见","水全消失了"], correct: 0,
  hint: "云看得见，是因为里面有小水滴或冰晶。",
  answer: "水以气体的形式进入了空气。水蒸气本身看不见。"
},
{
  id: "runoff", form: "diagram", subject: "地理", accent: "#24665f",
  scene: ["mountain", 1, "山路上有小股水往下流，旁边的草地也淋了雨。"],
  topic: "天气与水循环", sources: [
    ["美国地质调查局 · 下渗与水循环","https://www.usgs.gov/water-science-school/science/infiltration-and-water-cycle"]
  ],
  title: "同一场雨，\u200b水都\u200b流走了吗？", keywords: "山间 mountain 降雨 下渗 地表径流 土壤",
  related: ["spring","meander"],
  prompt: "两边的坡一样斜。看蓝线，哪边有水钻进了地下？",
  heading: "土壤里有空隙",
  essence: "雨水能钻进松软土壤的空隙。落到不透水的斜路上，水更容易沿路面流走。",
  svg: waterside(`${[9,163].map((x,i)=>`<g transform="translate(${x} 0)">
      <path fill="url(#rock)" d="M0 62L147 87V150H0Z"/>
      <path stroke="#f3cf95" stroke-width="2" d="M10 103l12 2m22 17h14m1-15 4 1m30 14h12m12 11h15m-57 6h9"/>
      ${i?`<path fill="#676e74" d="M0 54L147 79V99L0 74Z"/><path stroke="#ccd3cd" d="M5 62l130 22"/>`:
      `<path stroke="#629335" stroke-width="9" d="M5 61L142 84"/><use href="#rush" transform="translate(18 59) scale(.42)"/><use href="#rush" transform="translate(93 73) scale(.32)"/>`}
      <g class="shower" stroke="#176993" stroke-width="2.5">${[26,53,75,112,134].map(a=>`<path d="M${a} 10l-8 ${45+a*.16}"/>`).join("")}</g>
      <path stroke="#eafaff" stroke-width="6" d="${i?'M18 54L139 75':'M40 70L46 108L39 137M103 81L100 122L111 140'}"/>
      <path stroke="#086b94" stroke-width="3" class="flow-line" style="--wait:.62s" d="${i?'M18 54L139 75':'M40 70L46 108L39 137M103 81L100 122L111 140'}"/>
    </g>`).join("")}`, ["松软草地","不透水路面"]),
  explain: "水从地面进入土壤叫下渗。沿地面往低处流的水形成地表径流。草地也会有径流，比如雨下得太急，水来不及渗进去，或土里已经装满了水。图中各画出一条常见的去路。",
  question: "大雨下了很久，草地也可能出现小水流吗？",
  choices: ["可能","绝不会"], correct: 0,
  hint: "土里的空隙能一直装水吗？",
  answer: "土里装满了水，后来的雨就可能沿地面流走。"
},
{
  id: "spring", form: "diagram", subject: "地理", accent: "#24665f",
  scene: ["mountain", 2, "山石缝里涌出一股清泉，今天却没下雨。"],
  topic: "天气与水循环", sources: [
    ["美国地质调查局 · 泉与水循环","https://www.usgs.gov/water-science-school/science/springs-and-water-cycle"]
  ],
  title: "雨停了，\u200b泉水\u200b怎么\u200b还在流？", keywords: "山间 mountain 泉眼 地下水 含水层",
  related: ["meander","waterfall"],
  prompt: "从山坡上的雨点出发，沿着蓝线走。水在哪里重新见到了阳光？",
  heading: "地下也能存水",
  essence: "渗入地下的水可以在土石空隙里慢慢流动。地下水从地面冒出来，就形成了泉。",
  svg: waterside(`<path fill="url(#rock)" d="M8 58L77 34L151 54L202 94L241 119L311 128V154H8Z"/>
    <path fill="#875b3c" d="M8 123L92 105L217 126L310 139V154H8Z"/>
    <path fill="url(#pool)" opacity=".83" d="M8 86Q102 77 211 101L242 120Q266 120 311 128V143Q168 111 94 111L8 127Z"/>
    <path stroke="#73983e" stroke-width="6" d="M12 56L77 34L151 54L201 94"/>
    <use href="#rush" transform="translate(37 48) scale(.46)"/><use href="#rush" transform="translate(277 121) scale(.51)"/>
    <g class="shower" stroke="#19608a"><path d="M71 6L64 33M100 4L92 36M121 10L114 40M141 10L134 45"/></g>
    <path class="trace" pathLength="1" stroke="#eaffff" stroke-width="6" style="--duration:3.5s" d="M94 42L99 63L88 73L91 96Q196 106 214 104Q242 103 247 123L292 131"/>
    <path class="flow-line" stroke="#126292" stroke-width="3" d="M94 42L99 63L88 73L91 96Q196 106 214 104Q242 103 247 123L292 131"/>
    <path fill="#f4ebc8" d="M13 87H76V111H13Z"/><text x="45" y="104">地下水</text>
    <g class="light-up" style="--wait:2.9s"><text x="232" y="57">泉眼</text><path stroke="#136787" d="M232 65L214 100"/></g>`, ["雨水下渗","泉水流出"]),
  explain: "一部分雨水往下渗，补充地下水。能储存并传送地下水的岩土层叫含水层。山坡切到含水层，地下水就可能从那里流出来。雨停以后，先前存下的水还能继续补给泉眼。图中把过程加快了。",
  question: "山泉今天流出的水，可能来自上个月的雨吗？",
  choices: ["只能是今天的雨","有可能"], correct: 1,
  hint: "想想水在地下能不能停留一阵子。",
  answer: "地下能储水，水从下渗到流出也需要时间。"
},
{
  id: "meander", form: "diagram", subject: "地理", accent: "#24665f",
  scene: ["mountain", 3, "从山顶往下看，弯弯的河道旁有一弯浅色沙滩。"],
  topic: "河流与地貌", sources: [
    ["麻省理工学院 · 河曲","https://web.mit.edu/oeit/pgt/index-part%3D1.3.0.5%26img%3D0.html"]
  ],
  title: "河流拐弯，\u200b沙滩\u200b长在哪边？", keywords: "山间 mountain 河曲 河湾 侵蚀 沉积 沙洲",
  related: ["pebbles","runoff"],
  prompt: "看左边的河湾。虚线是原来的河岸，弯道哪一边露出了新沙滩？",
  heading: "水流搬走沙，也会留下沙",
  essence: "弯道外侧的水通常流得快，容易冲刷河岸。内侧流得慢，沙粒容易沉下来。",
  svg: waterside(`<path fill="#b3d378" d="M10 32Q48 5 90 11H249Q309 11 310 49V126Q307 151 264 151H40Q10 151 10 122Z"/>
    <path fill="#e2af65" d="M9 98C110-28 207 176 311 53V98C210 224 113 17 9 143Z"/>
    <path class="bend" fill="url(#pool)" d="M9 98C110-82 207 202 311 53V98C210 247 113-37 9 143Z"/>
    <path stroke="#f8fff6" stroke-width="3" class="current" d="M10 107C110-34 207 195 310 77"/>
    <path stroke="#7b4223" stroke-dasharray="3 4" d="M9 98C110-28 207 176 311 53"/>
    <path stroke="#4c5c33" d="M106 119L72 91M182 28L107 39"/>
    <text x="225" y="31">外岸被冲刷</text><text x="110" y="138">内岸积沙</text>`, ["内岸堆积","外岸侵蚀"]),
  explain: "俯看河道，靠近转弯中心的一边叫内岸，另一边叫外岸。外岸受冲刷退后，内岸的沙滩慢慢长大，整段河弯的位置就可能改变。动画把很长时间里的变化压缩到几秒钟。",
  question: "同一个河湾，哪边通常更容易被冲掉一块土？",
  choices: ["内岸","外岸"], correct: 1,
  hint: "找一找弯道上水流通常较快的那一边。",
  answer: "外岸附近的水流通常更快，更容易冲走泥沙。"
},
{
  id: "pebbles", form: "diagram", subject: "地理", accent: "#24665f",
  scene: ["mountain", 4, "溪底的石头各有花纹，边角却都圆溜溜的。"],
  topic: "河流与地貌", sources: [
    ["《PLOS ONE》· 河中石块如何变圆","https://pmc.ncbi.nlm.nih.gov/articles/PMC3922984/"],
    ["南卡罗来纳州地质调查局 · 风化与侵蚀","https://www.dnr.sc.gov/geology/pdfs/education/Weathering%20and%20Erosion.pdf#page=11"]
  ],
  title: "溪里的石头\u200b怎么变圆了？", keywords: "山间 mountain 卵石 磨蚀 搬运 河床",
  related: ["meander","waterfall"],
  prompt: "追着有浅色条纹的石头看。每次撞到河床，哪里最先磨掉？",
  heading: "棱角先磨掉",
  essence: "石块被水搬运时，会和河床、其他石块碰撞摩擦。突出的棱角容易先磨掉。",
  svg: waterside(`<path fill="url(#pool)" d="M9 53Q50 44 105 52T218 52T311 47V145H9Z"/>
    <use href="#glint" y="64"/>
    <path class="current" d="M17 82Q75 64 122 74T220 69T301 68" stroke="white"/>
    <path fill="url(#rock)" d="M8 137Q53 124 96 138T201 138T311 127V155H8Z"/>
    ${[21,87,174,236,295].map((x,i)=>`<ellipse cx="${x}" cy="${135-i%2*4}" rx="17" ry="9" fill="url(#rock)" stroke="#805239"/>`).join("")}
    <g class="roll">
      <path class="abrade" d="M-20-7Q-16-19 0-19Q20-17 21 1Q19 20 1 19Q-24 19-20-7Z" fill="url(#rock)" stroke="#644031"/>
      <path stroke="#ffdda4" stroke-width="3" d="M-12-7Q-4-14 8-10M-8-2L4-6"/>
    </g>
    <path stroke="#724021" stroke-width="3" stroke-dasharray="1 5" class="chips" d="M81 120l-16-18"/>
    <path stroke="#724021" stroke-width="3" stroke-dasharray="1 5" class="chips" style="--wait:2.52s" d="M171 124l-20-15"/>
    <text x="160" y="28">把漫长的搬运过程加快看</text>`, ["有棱角","变圆滑"]),
  explain: "水流足够强时，石块会滚动、滑动或跳跃。突出的尖角容易碰到别的石头，碎屑一次次脱落，轮廓就慢慢变圆。不同岩石的硬度和搬运经历不同，溪里的石头也会有棱有角。",
  question: "一块石头只是静静泡在水里，也发生了图里的碰撞吗？",
  choices: ["没有","有"], correct: 0,
  hint: "留意石块落到河床时飞出的小碎屑。",
  answer: "图里靠相互碰撞和摩擦磨掉棱角。静静浸泡缺少这样的碰撞。"
},
{
  id: "waterfall", form: "diagram", subject: "物理", accent: "#3a6ea5",
  scene: ["mountain", 5, "山崖上一股水飞落，在潭面溅起白色水花。"],
  topic: "运动与能量", sources: [
    ["麻省理工学院 · 经典力学 14A，瀑布中的能量变化","https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/mit8_01scs22_chapter14a.pdf#page=15"]
  ],
  title: "瀑布里的水\u200b越落越快吗？", keywords: "山间 mountain 瀑布 自由落体 重力势能 动能",
  related: ["pendulum","pebbles"],
  prompt: "红点代表一滴水。每隔相同时间记下它的高度，下面的点挨得更近吗？",
  heading: "同样的时间，落得更远",
  essence: "忽略空气阻力，水滴在重力作用下越落越快。相同时间里，它向下走得越来越远。",
  svg: waterside(`<path fill="url(#rock)" d="M9 27H95L102 67L90 86L100 112L142 140H9Z"/>
    <path fill="#8e684e" d="M9 64L100 51L21 74L90 86L9 93Z"/>
    <path fill="url(#pool)" d="M9 21H92Q161 18 183 130H309V153H9V130H135Q119 42 90 39H9Z"/>
    <use href="#glint" y="139"/><use href="#rush" transform="translate(43 134) scale(.62)"/>
    ${[0,1,2,3].map(i=>`<path class="current" style="--wait:${.12*i}s" stroke="white" stroke-width="2.5" d="M12 ${22+i*4}H90Q${161-10*i} ${22+4*i} ${181-14*i} 134"/>`).join("")}
    <g class="foam" fill="#f1fffa"><circle cx="130" cy="131" r="9"/><circle cx="144" cy="128" r="13"/><circle cx="164" cy="128" r="11"/><circle cx="182" cy="132" r="9"/></g>
    <g transform="translate(201 24)">
      <path d="M0 0V107" stroke="#216a83" stroke-dasharray="2 4"/>
      ${[0,1,2,3,4].map(i=>`<circle cy="${6.5*i*i}" r="3" fill="#147b9b"/>`).join("")}
      <circle class="fall" r="6" fill="#cc4a22" stroke="#fff"/>
    </g>
    <text x="263" y="47">每隔相同</text><text x="263" y="67">时间记一点</text>`, ["水往下落","速度变快"]),
  explain: "假设水滴刚离开崖边时只有水平速度。重力让它向下的速度不断增大，重力势能转化为动能。图中只记录竖直方向的运动，并放慢播放。真实瀑布中，空气阻力和水滴之间的相互作用也会影响速度。",
  question: "同样长的一段时间里，红点在哪一段下降得更远？",
  choices: ["刚开始","快到水面时"], correct: 1,
  hint: "比较最上面两个蓝点和最下面两个蓝点的间距。",
  answer: "快到水面时，蓝点间隔更大，说明向下的速度更快。"
},
{
  id: "water-angle", subject: "化学", topic: "分子结构", form: "diagram", model: true, accent: "#97532f",
  title: "水分子\u200b像一条\u200b直线吗？",
  keywords: "水分子 H₂O 键角",
  related: ["co2","ammonia"],
  sources: [["Chemistry 2e §7.6 · 分子结构","https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity"]],
  scene: ["lab",0,"叶尖挂着一颗圆滚滚的水珠。"],
  prompt: "把水珠放大到只看一个水分子。等红球转回正面，两颗白球能和它排成一条直线吗？",
  heading: "水分子拐了个弯",
  essence: "红球是氧，白球是氢。两条氧氢键之间的夹角约为 104.5°。",
  explain: "水分子里，氧原子和两个氢原子相连。氧周围还有两对没用来成键的电子，也会占空间。两条键因此张成一个钝角。转动时，屏幕上看到的角会变，分子本身没有被掰弯。",
  question: "水分子的这个角，比直角大还是小？",
  choices: ["小一些","大一些"], correct: 1,
  hint: "直角是 90°。",
  answer: "104.5° 比 90° 大，又没到 180°。"
},
{
  id: "co2", subject: "化学", topic: "分子结构", form: "diagram", model: true, accent: "#97532f",
  title: "汽水泡里的\u200b分子\u200b是弯的吗？",
  keywords: "二氧化碳 CO₂ 直线形",
  related: ["water-angle","carbon"],
  sources: [["Chemistry 2e §7.6 · 分子结构","https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity"]],
  scene: ["lab",1,"一串小气泡从杯底升起。"],
  prompt: "汽水冒出二氧化碳。跟着中间的黑球转动，看看两颗红球指向哪里。",
  heading: "两个氧在两端",
  essence: "一个碳连着两个氧。三个原子排成直线，夹角是 180°。",
  explain: "黑球是碳，红球是氧。碳和每个氧之间的两根短棒表示一个双键。两组键朝相反的方向伸出去。水分子也有三个原子，形状却和它不同。",
  question: "转动模型时，哪个原子始终在中间？",
  choices: ["碳","氧"], correct: 0,
  hint: "两端的球颜色相同。",
  answer: "碳在中间，两端各有一个氧。"
},
{
  id: "ammonia", subject: "化学", topic: "分子结构", form: "diagram", model: true, accent: "#97532f",
  title: "氨分子\u200b能平贴在\u200b纸上吗？",
  keywords: "氨气 NH₃ 三角锥",
  related: ["methane","water-angle"],
  sources: [["Chemistry 2e §7.6 · 分子结构","https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity"]],
  scene: ["lab",2,"实验桌上摆着一只塞紧的玻璃瓶。"],
  prompt: "把三颗白球当成小凳子的三只脚。转到侧面看，蓝球和它们一样高吗？",
  heading: "三个氢围出一个底面",
  essence: "三个氢原子围成三角形，氮原子在上方。这样的形状叫三角锥形。",
  explain: "蓝球是氮，白球是氢。氮周围有三对电子参与成键，还有一对没参与成键。相邻两条氮氢键的夹角约为 107°。图里的上下取决于我们从哪边看。",
  question: "如果三个白球都碰到桌面，蓝球的球心在哪里？",
  choices: ["和白球球心一样高","比白球球心高"], correct: 1,
  hint: "想想三脚凳的凳面放在哪儿。",
  answer: "蓝球的球心在三个白球球心围出的平面上方。"
},
{
  id: "salt", subject: "化学", topic: "晶体结构", form: "diagram", model: true, accent: "#97532f",
  title: "一粒盐里，\u200b谁挨着谁？",
  keywords: "食盐 氯化钠 离子 晶格 NaCl",
  related: ["diamond","cube-net"],
  sources: [["Chemistry 2e §7.1 · 离子键","https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding"],["Chemistry 2e §10.6 · 晶格","https://openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids"]],
  scene: ["lab",3,"木勺里的盐粒像一颗颗小方块。"],
  prompt: "把远处的球藏起来。数数紧挨着中间紫球的绿球，别漏了背后的。",
  heading: "前后左右，上面下面",
  essence: "食盐晶体里，每个钠离子最近的邻居是六个氯离子。",
  explain: "紫球是带正电的钠离子，绿球是带负电的氯离子。它们按一定规律反复排列。一个氯离子也紧挨六个钠离子。邻居是共享的，整个晶体中两种离子的数目比是 1∶1。",
  question: "晶体内部，一个氯离子最近的邻居是什么？",
  choices: ["六个钠离子","六个氯离子"], correct: 0,
  hint: "想想紫球和绿球怎样交替排列。",
  answer: "换成绿球做中心，最近的六个位置都是紫球。"
},
{
  id: "diamond", subject: "化学", topic: "晶体结构", form: "diagram", model: true, accent: "#97532f",
  title: "钻石里的碳\u200b怎样牵手？",
  keywords: "金刚石 钻石 碳 四面体",
  related: ["methane","salt"],
  sources: [["Chemistry 2e §18.4 · 金刚石的结构","https://openstax.org/books/chemistry-2e/pages/18-4-structure-and-general-properties-of-the-nonmetals"]],
  scene: ["lab",4,"切磨过的钻石映出亮光。"],
  prompt: "想象短棒是一只只伸出的手。盯住中心的碳原子，看它牵住了几个伙伴。",
  heading: "四只手伸向四方",
  essence: "金刚石里，每个碳原子和四个邻近的碳原子相连，搭起坚固的立体网。",
  explain: "四个邻居的位置像正四面体的四个顶点。图里只取了很小的一部分。沿每个方向接下去，外面的碳还会连上更多碳。要划伤金刚石，得破坏这些牢固的连接。",
  question: "图中最外面的碳，在晶体内部还会连到别的碳吗？",
  choices: ["到这里就停了","还会继续连"], correct: 1,
  hint: "图里只截取了立体网的一小段。",
  answer: "每个外围的碳还会连上另外三个碳。"
},
{
  id: "dna", subject: "生物", topic: "遗传", form: "diagram", model: true, accent: "#4a7c59",
  title: "DNA 像一架\u200b怎样的梯子？",
  keywords: "DNA 脱氧核糖核酸 碱基 双螺旋",
  related: ["cell-size","germination"],
  sources: [["美国国家人类基因组研究所 · 双螺旋","https://www.genome.gov/genetics-glossary/Double-Helix"]],
  scene: ["lab",5,"彩色横档连着两条弯弯的长链。"],
  prompt: "从左往右追着蓝色的链看。它一直在上面，还是绕到了另一边？",
  heading: "把梯子扭一扭",
  essence: "DNA 的两条长链像梯子的两边，一起绕着同一根想象中的轴盘旋。",
  explain: "这种形状叫双螺旋。外面的蓝色和青色表示两条链的骨架。每一级横档由一对碱基组成，通常是 A 配 T，C 配 G。模型用颜色区分它们，横档的排列只是一个例子。",
  question: "模型里，哪一部分把两条长链连在一起？",
  choices: ["中间的横档","外侧的蓝链"], correct: 0,
  hint: "顺着一根横档看看它的两端。",
  answer: "一对碱基形成一级横档，一端连着一条链。"
},
{
  id: "germination", subject: "生物", topic: "植物生长", form: "diagram", model: true, accent: "#4a7c59",
  title: "豆子\u200b先长根\u200b还是\u200b先长叶？",
  keywords: "种子 萌发 胚根 发芽",
  related: ["xylem","wilt"],
  sources: [["佛罗里达大学 · 胚根萌发","https://propg.ifas.ufl.edu/04-seeds/03-germination/10-seedsgermination-radicle.html"]],
  scene: ["explore",0,"湿润的土里，一粒豆子冒出了嫩芽。"],
  prompt: "昨天埋下的豆子裂开了。先露出的是浅色的小尖，还是绿色的叶片？",
  heading: "先伸出一条小根",
  essence: "这粒豆子的胚根先钻出种皮，长成幼根。过一会儿，嫩叶才展开。",
  explain: "种子吸水后，里面的小植物开始生长。伸出来的幼根帮助它固定在土里，吸收水分。画面把几天的变化放在一起，省略了种皮脱落等细节。",
  question: "豆子还没长出绿叶时，哪一部分能帮它吸水？",
  choices: ["还没展开的叶","已经伸出的根"], correct: 1,
  hint: "找找最早伸进土里的部分。",
  answer: "先长出的根能从土里吸水。"
},
{
  id: "lunar-eclipse", subject: "地理", topic: "日月运动", form: "diagram", model: true, accent: "#24665f",
  title: "月亮\u200b为什么会\u200b变成\u200b暗红色？",
  keywords: "月食 月全食 本影 红月亮",
  related: ["moon","earth"],
  sources: [["NASA · 月食和日食","https://science.nasa.gov/moon/eclipses/"]],
  scene: ["explore",1,"山头升起了一轮暗红的满月。"],
  prompt: "左边是太阳。看月亮钻进谁的影子。",
  heading: "月亮走进地球的影子",
  essence: "月全食时，地球挡住直射的阳光。穿过地球大气的红橙光仍能照到月亮。",
  explain: "阳光穿过地球大气时，蓝光更容易被散射，一部分红橙光发生折射，进入地球的影子。月球轨道有点倾斜，满月时常从影子上方或下方经过。紫色表示本影，大小和距离未按比例绘制。",
  question: "月全食时，谁在太阳和月亮之间？",
  choices: ["地球","月亮"], correct: 0,
  hint: "顺着阳光的方向，找投下影子的天体。",
  answer: "地球在中间，月亮整个进入地球的本影。"
},
{
  id: "lever", subject: "物理", topic: "简单机械", form: "diagram", model: true, accent: "#3a6ea5",
  title: "一块砝码\u200b怎样\u200b跟两块\u200b打平？",
  keywords: "杠杆 力臂 平衡 跷跷板",
  related: ["pulley","pendulum"],
  sources: [["College Physics 第 9 章 · 力矩和平衡","https://openstax.org/books/college-physics/pages/9-section-summary"]],
  scene: ["explore",2,"操场上的跷跷板一头高一头低。"],
  prompt: "每块砝码一样重。左边两块离支点两格，右边一块要挪到第几格？",
  heading: "离支点远，也能压得住",
  essence: "左边两块放在第二格，右边一块放在第四格，两边就能平衡。",
  explain: "横杆本身左右平衡。水平时，把每边砝码的重量乘它到支点的距离。两边结果相等，横杆就能平衡。用一块的重量和一格的长度来算，左边 2 × 2，右边 1 × 4。动画演示摆放位置。",
  question: "左边两块改放在第一格，右边一块放在哪儿？",
  choices: ["第一格","第二格"], correct: 1,
  hint: "左边现在是 2 × 1。",
  answer: "2 × 1 和 1 × 2 一样大，右边放在第二格。"
},
{
  id: "pulley", subject: "物理", topic: "简单机械", form: "diagram", model: true, accent: "#3a6ea5",
  title: "往下拉，\u200b箱子\u200b为什么\u200b往上走？",
  keywords: "定滑轮 方向 拉力 绳子",
  related: ["lever","waterfall"],
  sources: [["College Physics §9.5 · 简单机械","https://openstax.org/books/college-physics/pages/9-5-simple-machines"]],
  scene: ["explore",3,"木箱挂在绕过轮子的绳子上。"],
  prompt: "右边的红球往下走。木箱和滑轮，谁升高了？",
  heading: "绳子绕了个弯",
  essence: "定滑轮的轴固定不动。拉下一头，另一头就带着箱子升起来。",
  explain: "绳子绕过轮子，两边共用同一根绳。绳子绷紧且不伸长时，右边多出多少，左边就缩短多少。忽略摩擦和绳重，匀速提起箱子需要的拉力等于箱子的重量。定滑轮能改变用力方向。",
  question: "红球向下移动 10 厘米，箱子升高多少？",
  choices: ["10 厘米","5 厘米"], correct: 0,
  hint: "一根绳子的总长度不变。",
  answer: "右边长了 10 厘米，左边就短了 10 厘米。"
},
{
  id: "cube-net", subject: "数学", topic: "立体几何", form: "diagram", model: true, accent: "#b8860b",
  title: "纸盒\u200b折起来，\u200b星星在\u200b哪一面？",
  keywords: "正方体 展开图 折纸 相对的面",
  related: ["platonic-solids","cylinder"],
  sources: [["Maths Is Fun · 正方体的六个面","https://www.mathsisfun.com/definitions/cube.html"],["Maths Is Fun · 哪些展开图能折成正方体？","https://www.mathsisfun.com/puzzles/cube-nets-solution.html"]],
  scene: ["explore",4,"桌上摊着一只还没折好的蓝色纸盒。"],
  prompt: "把深蓝色方块当盒底。先猜一猜，带星星的橙色方块会折到哪儿？",
  heading: "隔着一个面，折成一对",
  essence: "沿直排的折痕折两次，每次转直角，橙面就到了深蓝面的正对面。",
  explain: "把正方体沿着一些棱剪开，摊平就得到展开图。图里和盒底共用一条边的四个正方形，折起来围成四壁。星星连在其中一面墙上，再折一次就能盖住盒口。试着倒放，找出哪条边是盒盖的折痕。",
  question: "折好后，星星面和盒底有共同的棱吗？",
  choices: ["有一条","没有"], correct: 1,
  hint: "想一想，盒盖和盒底之间还隔着什么？",
  answer: "它们是相对的两个面，中间隔着盒子的高度。"
},
{
  id: "equal-parts", subject: "数学", topic: "分数", form: "diagram", model: true, accent: "#b8860b",
  title: "两块比萨\u200b一定\u200b比一块\u200b多吗？",
  keywords: "等值分数 通分 约分 披萨 平均分",
  related: ["triangle-sum","golden-ratio"],
  sources: [["《Prealgebra》4.1　用图形理解分数","https://openstax.org/books/prealgebra/pages/4-1-visualize-fractions"]],
  scene: ["explore",5,"两张一样大的比萨，你会怎么分？"],
  prompt: "左边平分成两块，右边平分成四块。看抬起来的部分，哪边更多？",
  heading: "块数变了，总量一样",
  essence: "同样大的比萨，一块二分之一和两块四分之一正好一样多。",
  explain: "左边拿起一半。想象沿中线再切一刀，这一半就变成了两个四分之一。块数翻倍，每块只有原来的一半大，拿起的总量没变。所以 1/2 = 2/4。比较不同的比萨时，还得先看整张是否一样大。",
  question: "同一张比萨平分成八块，拿几块正好是一半？",
  choices: ["四块","两块","六块"], correct: 0,
  hint: "分成两堆，每堆一样多，合起来正好八块。",
  answer: "八块平分成两堆，每堆四块。所以 4/8 = 1/2。"
},
{
  id: "triangle-sum", subject: "数学", topic: "平面几何", form: "diagram", model: true, accent: "#b8860b",
  title: "三角形的\u200b三个角\u200b能拼成什么？",
  keywords: "三角形 内角和 平角 一百八十度",
  related: ["equal-parts","cube-net"],
  sources: [["Maths Is Fun · 三角形内角和的证明","https://www.mathsisfun.com/proof180deg.html"]],
  scene: ["workshop",0,"一张三角形纸片，能把它的三个角拼在一起吗？"],
  prompt: "把三个彩色角的尖端对在一起。看最外面的两条边，弯了还是平了？",
  heading: "三个角拼成一个平角",
  essence: "在平面上，三角形的三个内角合起来刚好是一个平角，也就是 180°。",
  explain: "拼角帮我们猜到答案。想知道为什么每个三角形都行，可以过顶点画一条与底边平行的直线。两条斜边各自穿过这两条平行线，两个底角就能在顶点旁各找到一个相等的角。它们和顶角合在一起，正好铺满平角。",
  question: "两个内角分别是 50° 和 70°，第三个是多少？",
  choices: ["120°","60°","90°"], correct: 1,
  hint: "把已知的两个角加起来，再看离平角还差多少。",
  answer: "180° 减去 50° 和 70°，还剩 60°。"
},
{
  id: "cylinder", subject: "数学", topic: "立体几何", form: "diagram", model: true, accent: "#b8860b",
  title: "圆柱\u200b长高一倍，\u200b体积怎么变？",
  keywords: "圆柱 体积 底面积 高 圆片",
  related: ["cube-net","stack"],
  sources: [["Maths Is Fun · 圆柱的体积","https://www.mathsisfun.com/geometry/cylinder.html"]],
  scene: ["workshop",1,"一块块圆泥片叠出了圆柱的样子。"],
  prompt: "每片一样大、一样厚。左边四片，右边再加四片，哪一个占的空间更大？",
  heading: "一层一层算体积",
  essence: "圆柱的体积等于底面积乘高。底面积不变，高变成两倍，体积也变成两倍。",
  explain: "把圆柱想成一摞圆片。每层都和底面一样大，层数加倍，体积就加倍。比如底面积是 10 平方厘米，高 4 厘米，体积就是 40 立方厘米。高变成 8 厘米，体积就有 80 立方厘米。",
  question: "底面相同，想把四层圆柱的体积变成三倍，要叠到几层？",
  choices: ["十二层","七层","八层"], correct: 0,
  hint: "每四层算一份，需要三份。",
  answer: "三份都是四层，一共 4 × 3 = 12 层。"
},
{
  id: "stack", subject: "计算机", topic: "数据结构", form: "diagram", model: true, accent: "#2a7f7f",
  title: "最后放的\u200b盘子，\u200b为什么\u200b最先拿？",
  keywords: "栈 入栈 出栈 后进先出 LIFO",
  related: ["queue","recursion"],
  sources: [["美国国家标准与技术研究院《算法与数据结构词典》· 栈","https://xlinux.nist.gov/dads/HTML/stack.html"]],
  scene: ["workshop",2,"橱柜里的盘子，整整齐齐叠成了一摞。"],
  prompt: "左边有三只盘子。把红盘放到最上面，再从顶上拿一只，会拿到哪种颜色？",
  heading: "栈只从顶端进出",
  essence: "放上去叫入栈，从顶上取走叫出栈。最后放进去的，最先出来。",
  explain: "在计算机里，栈是一种存放数据的方式。试着想象一摞只能从顶上取放的盘子。依次放入蓝、黄、绿、红四只盘子。拿走红盘，绿盘就重新露出来。继续取，就会按绿、黄、蓝的顺序拿到其余三只。",
  question: "红盘已经拿走，再从左边这摞取一只，会拿到哪只？",
  choices: ["绿盘","蓝盘","黄盘"], correct: 0,
  hint: "暂停在红盘刚离开的时候，看看它下面是什么颜色。",
  answer: "绿盘就在红盘下面。红盘一走，它就成了栈顶。"
},
{
  id: "queue", subject: "计算机", topic: "数据结构", form: "diagram", model: true, accent: "#2a7f7f",
  title: "排队\u200b买冰淇淋，\u200b电脑也会\u200b这样排吗？",
  keywords: "队列 先进先出 FIFO 入队 出队",
  related: ["stack","bubble-sort"],
  sources: [["美国国家标准与技术研究院《算法与数据结构词典》· 队列","https://xlinux.nist.gov/dads/HTML/queue.html"]],
  scene: ["workshop",3,"冰淇淋小摊前，大家排成了一队。"],
  prompt: "红帽子先来，蓝帽子最后来。谁先拿到冰淇淋？",
  heading: "队尾进，队头出",
  essence: "普通队列按到达先后办事。新来的排到队尾，队头的那一位先得到服务。",
  explain: "把每个小朋友想象成一个等待处理的任务。红、黄、蓝依次进入队列，红帽子先得到服务。红帽子离队后，黄帽子成为新的队头。队列两端分工不同，顺序和只能从顶端取放的栈不一样。",
  question: "红帽子离队后，黄帽子和蓝帽子谁先得到服务？",
  choices: ["蓝帽子","黄帽子"], correct: 1,
  hint: "想想谁排在红帽子身后。",
  answer: "黄帽子比蓝帽子早到，排在前面。"
},
{
  id: "bubble-sort", subject: "计算机", topic: "算法", form: "diagram", model: true, accent: "#2a7f7f",
  title: "只跟邻居比，\u200b能找出\u200b最高的\u200b积木吗？",
  keywords: "冒泡排序 比较 交换 相邻",
  related: ["binary-search","queue"],
  sources: [["美国国家标准与技术研究院《算法与数据结构词典》· 冒泡排序","https://xlinux.nist.gov/dads/HTML/bubblesort.html"]],
  scene: ["workshop",4,"五块高矮不同的积木，谁该排在最右边？"],
  prompt: "从左往右看白条指着的两块。左高右低就交换，一轮后 5 号到了哪儿？",
  heading: "最高的一路向右",
  essence: "冒泡排序每次比较相邻两块。按从矮到高排，走完第一轮，最高的就到了最右边。",
  explain: "先比 2 和 5，顺序正确，保留。再比 5 和 1，交换。接着 5 又和 4、3 各换了一次。现在从左往右是 2、1、4、3、5。继续这样的比较和交换，直到整轮都不用交换，才算排好。",
  question: "第一轮结束，五块积木都排好了吗？",
  choices: ["都排好了","还没排好"], correct: 1,
  hint: "看看最左边两块，较矮的在前面吗？",
  answer: "现在 2 还排在 1 前面，4 也在 3 前面，还要继续排。"
},
{
  id: "binary-search", subject: "计算机", topic: "算法", form: "diagram", model: true, accent: "#2a7f7f",
  title: "找 12 号书，\u200b为什么\u200b从中间找？",
  keywords: "二分查找 折半查找 有序 中间",
  related: ["bubble-sort","binary"],
  sources: [["美国国家标准与技术研究院《算法与数据结构词典》· 二分查找","https://xlinux.nist.gov/dads/HTML/binarySearch.html"]],
  scene: ["workshop",5,"一排按编号放好的书里，藏着想找的那一本。"],
  prompt: "书号从小到大排好。先抽出中间的 8 号，还需要翻它左边的书吗？",
  heading: "一次排除一半左右",
  essence: "二分查找先看有序范围的中间。用它和目标比较，就能排除大约一半。",
  explain: "目标是 12，比 8 大，左边的书号都比 8 小，可以连同 8 一起排除。剩下 12、15、19。中间的 15 太大，再排除 15 和 19，就找到了 12。图里把排除的书压低，方便辨认范围。",
  question: "如果书号是乱序的，看到中间的 8 还能直接排除左边吗？",
  choices: ["不能","能"], correct: 0,
  hint: "打乱后，12 号书有没有可能在 8 号左边？",
  answer: "乱序时，12 可能在任何一边。要这样折半查找，编号得先排好。"
},
{
  id: "arch", subject: "历史", topic: "古代建筑", form: "diagram", model: true, accent: "#a0522d",
  title: "石拱\u200b中间的\u200b木架\u200b能拆吗？",
  keywords: "古罗马 拱券 拱心石 木架",
  related: ["aqueduct","dome"],
  sources: [["亚利桑那州立大学 · 拱心石","https://askabiologist.asu.edu/what-keystone"],["伊利诺伊大学 · 拱的支撑与推力","https://iopn.library.illinois.edu/pressbooks/designbuiltenvironment/back-matter/glossary/"]],
  scene: ["ruins",0,"拱顶中央嵌着一块楔形石。"],
  prompt: "盯住橙色石块。它落到什么位置，木架才撤走？",
  heading: "拱顶最后一块石头",
  essence: "拱顶的楔形石块叫拱心石。它嵌进去后，整圈拱石就能相互挤紧。",
  explain: "古罗马人修石拱时，会先搭木架撑住石块。拱心石上宽下窄，填上最后的空隙。合龙后，石块互相挤压，把力传到两侧。两端还得有稳固的支撑，才能撤去木架。",
  question: "合龙后，哪一部分还要留下来承受推力？",
  choices: ["两侧石墩","中间木架"], correct: 0,
  hint: "把动画拖到最后，看石拱两端落在哪里。",
  answer: "石墩托住拱的两端，也抵住向外的推力。"
},
{
  id: "aqueduct", subject: "历史", topic: "古代建筑", form: "diagram", model: true, accent: "#a0522d",
  title: "桥上\u200b为什么\u200b还要走水？",
  keywords: "古罗马 输水道 加尔水道桥 尼姆 重力",
  related: ["arch","column"],
  sources: [["加尔水道桥管理机构 · 桥顶的水渠","https://pontdugard.fr/sites/default/files/2021-07/plan_du_site_2019_1.pdf#page=2"]],
  scene: ["ruins",1,"河面上有三层石拱，桥顶还藏着一条水道。"],
  prompt: "找两股水。一股在桥下，另一股顺着哪一层走？",
  heading: "让水渠跨过河谷",
  essence: "古罗马人把水渠架在桥顶，让远处的泉水沿着缓坡流向城市。",
  explain: "法国南部的加尔水道桥是古罗马尼姆输水道的一段。三层拱托起最上面的水渠。整条输水道利用高低差，靠重力送水。蓝点表示水流方向，模型只截取一段，省去了水渠盖板。实际坡度很小，图中未画出。",
  question: "桥顶的水靠什么流向城市？",
  choices: ["桥下的河水推它","沿途的高低差"], correct: 1,
  hint: "想想水落到斜坡上会往哪边走。",
  answer: "水渠从高处通向低处，水就在重力作用下向前流。"
},
{
  id: "dome", subject: "历史", topic: "古代建筑", form: "diagram", model: true, accent: "#a0522d",
  title: "万神殿的\u200b屋顶\u200b怎么有个洞？",
  keywords: "古罗马 万神殿 穹顶 天窗 采光",
  related: ["arch","shadows"],
  sources: [["罗马万神殿 · 穹顶圆孔与日光","https://www.pantheonroma.com/en/pantheon-with-official-audio-guide/"]],
  scene: ["ruins",2,"一束阳光从罗马万神殿顶上照了进来。"],
  prompt: "想象你走进罗马万神殿。看地面的光斑，它会一直照着同一块砖吗？",
  heading: "头顶的圆窗",
  essence: "穹顶上的圆孔让日光照进大厅。太阳在天空中的位置变化，光斑也跟着移动。",
  explain: "万神殿的圆屋顶叫穹顶，顶部中央留着一个圆孔。阳光斜着照进来，有时落在墙上，有时照到地面。想看清光斑怎么走，我们剖开了模型的前半边，加快了时间。",
  question: "圆孔的位置没变，光斑为什么会移动？",
  choices: ["地砖在转动","光照方向在变"], correct: 1,
  hint: "想想操场上旗杆的影子，早晚朝向一样吗？",
  answer: "阳光照进来的方向变了，落到地面上的位置也会改变。"
},
{
  id: "column", subject: "历史", topic: "古代建筑", form: "diagram", model: true, accent: "#a0522d",
  title: "神庙的柱子\u200b是一整块\u200b石头吗？",
  keywords: "希腊 帕特农神庙 多立克 柱鼓 石柱",
  related: ["arch","aqueduct"],
  sources: [["哥伦比亚大学 · 帕特农神庙建筑图解","https://projects.mcah.columbia.edu/arthumanities/pdfs/arthum_parthenon_diagram.pdf#page=1"]],
  scene: ["ruins",3,"石柱上的长槽从上到下连成一线。"],
  prompt: "看圆石一节节叠起来。合好以后，顺着竖槽还能找到接缝吗？",
  heading: "石柱也可以分节",
  essence: "古希腊帕特农神庙的柱身由多节石块叠成。每一节都像鼓，叫柱鼓。",
  explain: "看柱子的中段。横向接缝分开一节节柱鼓，竖向的凹槽则沿着柱身延伸。顶上那一组托住横梁的构件叫柱头。动画用深浅不同的石块标出分节，节数作了简化。",
  question: "想数清模型里有几节柱鼓，应该找什么？",
  choices: ["横向接缝","竖向凹槽"], correct: 0,
  hint: "两节柱鼓相接的地方，是横着的还是竖着的？",
  answer: "柱鼓上下叠放，横向接缝就标出了每一节的边界。"
},
{
  id: "beacon", subject: "历史", topic: "科技史", form: "diagram", model: true, accent: "#a0522d",
  title: "烽火台\u200b为什么\u200b常建在高处？",
  keywords: "明代 烽燧 长城 烽火台 通信 狼烟",
  related: ["movable-type","tower"],
  sources: [["靖远县人民政府 · 靖远境内的长城及烽燧","https://www.jingyuan.gov.cn/zjjy/rwjy/wwgj/art/2023/art_324c846b6df64e20a567371dcd8c8d44.html"]],
  scene: ["ruins",4,"山梁上，一座烽火台冒起了烟。"],
  prompt: "白天，左边山头升起一股烟。盯住中间的台子，接着会发生什么？",
  heading: "让下一座台看得见",
  essence: "高处视野开阔。守卫看到邻台发出警报，就能接着把消息传下去。",
  explain: "甘肃靖远一带的明代烽燧常设在高地，方便守卫瞭望。遇到敌情，白天可以燃烟，夜晚可以举火。只要相邻的台子看得见信号，警报就能一站站传远。图中简化了台子的形状和距离。",
  question: "如果山峰恰好挡住两座烽火台之间的视线，会怎样？",
  choices: ["可能漏掉警报","传得更快"], correct: 0,
  hint: "守卫靠什么知道邻台发出了警报？",
  answer: "守卫看不见信号，就可能错过接力的时机。"
},
{
  id: "geese", subject: "文学", topic: "诗歌鉴赏", form: "diagram", model: true, accent: "#8e44ad",
  title: "白鹅游水，\u200b为什么用\u200b两个动词？",
  keywords: "骆宾王 咏鹅 动词 红掌拨清波 白毛浮绿水",
  related: ["lotus","duizhang"],
  sources: [["骆宾王《咏鹅》","https://zh.wikisource.org/zh-hans/詠鵝"]],
  scene: ["ruins",5,"白鹅悠悠地游过水面，身后留下一串波纹。"],
  prompt: "读「白毛浮绿水，红掌拨清波」。先看白鹅的身体，再看红脚掌。",
  heading: "身体在浮，脚掌在拨",
  essence: "「浮」写出白鹅身体停在水面的样子，「拨」让人看见脚掌划水的动作。",
  explain: "骆宾王的《咏鹅》先写「曲项向天歌」，让人仿佛听见鹅叫。接着把目光移到水面，写白毛、绿水、红掌。把「拨」换成「在」试试，颜色还在，脚掌划水的劲儿却不见了。",
  question: "哪个字最能写出脚掌把水推开的动作？",
  choices: ["浮","拨"], correct: 1,
  hint: "停在水面上也能浮。哪一个字写出了划水？",
  answer: "「拨」让我们仿佛看见脚掌在水里划了一下。"
},
{
  id: "snow", subject: "文学", topic: "诗歌鉴赏", form: "diagram", model: true, accent: "#8e44ad",
  title: "《江雪》里，\u200b哪里\u200b最显得静？",
  keywords: "柳宗元 江雪 千山鸟飞绝 万径人踪灭 孤舟 对比",
  related: ["tower","negative-space"],
  sources: [["柳宗元《江雪》","https://zh.wikisource.org/zh-hans/江雪"]],
  scene: ["poems",0,"群山落雪，江面上只有一叶小舟。"],
  prompt: "读「千山鸟飞绝，万径人踪灭」。再看江面，能找到几个钓鱼的人？",
  heading: "从群山看到孤舟",
  essence: "「千山」「万径」把天地写得很大，「孤舟」「独钓」只写一船一人，显得格外静。",
  explain: "柳宗元先写山里看不见飞鸟，小路上没有人的踪迹。读到「孤舟蓑笠翁，独钓寒江雪」，才发现有个披着蓑衣、戴着斗笠的老人。前面写得越空旷，后面的小船就越显眼。",
  question: "如果把「孤舟」改成「群舟」，哪种感觉会变弱？",
  choices: ["孤寂感","寒冷感"], correct: 0,
  hint: "一个「孤」字告诉我们，旁边还有别的船吗？",
  answer: "一只船独自在江面上，更能衬出孤寂。"
},
{
  id: "tower", subject: "文学", topic: "诗歌鉴赏", form: "diagram", model: true, accent: "#8e44ad",
  title: "「更上一层楼」\u200b想看什么？",
  keywords: "王之涣 登鹳雀楼 欲穷千里目 更上一层楼 黄河",
  related: ["snow","beacon"],
  sources: [["《全唐诗》卷二百五十三 · 登鹳雀楼","https://zh.wikisource.org/zh-hans/登鸛雀樓_(王之渙)"]],
  scene: ["poems",1,"夕阳往山后落，黄河一直伸向远处。"],
  prompt: "读「欲穷千里目，更上一层楼」。一边看太阳，一边看登楼的人，谁在往上走？",
  heading: "想望得更远",
  essence: "「穷」在这里是尽的意思。「欲穷千里目」就是想把远处的景物尽收眼底。",
  explain: "《登鹳雀楼》先写「白日依山尽，黄河入海流」。视线从落日追向远方。接着，诗里的人想看得更远，于是又登上一层。「千里」写眼界开阔，不必当成实际量出的距离。楼梯是想象的场景。",
  question: "「欲穷千里目」的「穷」在这里是什么意思？",
  choices: ["贫穷","尽，看到最远"], correct: 1,
  hint: "后一句写登高，想想登高是为了看得怎样。",
  answer: "这里的「穷」是尽的意思，写出想把远景看个够的愿望。"
},
{
  id: "lotus", subject: "文学", topic: "诗歌鉴赏", form: "diagram", model: true, accent: "#8e44ad",
  title: "蜻蜓\u200b为什么\u200b来得这么巧？",
  keywords: "杨万里 小池 小荷才露尖尖角 早有蜻蜓立上头",
  related: ["geese","dragonfly"],
  sources: [["杨万里《小池》","https://zh.wikisource.org/zh-hans/小池"]],
  scene: ["poems",2,"一片嫩荷还没展开，蜻蜓已经停在叶尖。"],
  prompt: "读「小荷才露尖尖角，早有蜻蜓立上头」。蜻蜓停下时，嫩荷展开了吗？",
  heading: "「才」和「早」挨得近",
  essence: "荷叶才冒尖，蜻蜓早就停上去了。「才」和「早」一前一后，让人感到惊喜。",
  explain: "杨万里的《小池》先写泉眼、树荫，接着让人注意到一点小小的荷尖。「才」说荷尖刚露出来，「早」说蜻蜓已经到了。读诗时稍稍重读这两个字，听听是不是更能感到这一刻的巧合。",
  question: "「早有蜻蜓立上头」的「早」一定指清晨吗？",
  choices: ["一定是早晨","这里指已经"], correct: 1,
  hint: "把「早有」读成「已经有」，再和上一句连起来。",
  answer: "「早」和「才」呼应，写的是小荷刚露尖，蜻蜓已经来了。"
},
{
  id: "proximity", subject: "心理学", topic: "视觉与知觉", form: "diagram", model: true, accent: "#b03a2e",
  title: "六个苹果，\u200b怎么变成\u200b三对了？",
  keywords: "接近原则 距离 苹果",
  related: ["similarity","chunking"],
  sources: [["《Psychology 2e》5.6　知觉的格式塔原则","https://openstax.org/books/psychology-2e/pages/5-6-gestalt-principles-of-perception"]],
  scene: ["poems",3,"木桌上，几对红苹果挨得特别近。"],
  prompt: "看动画里的六个苹果。它们挪位置时，什么时候最像三对？",
  heading: "靠得近，容易看成一组",
  essence: "相邻苹果的间隔有大有小，我们容易把靠得近的看成一组。",
  explain: "苹果的数量和颜色一直没变。两两靠近后，每对中间的空隙比两对之间的小。我们常会按距离把东西分组，心理学里把这叫作接近原则。",
  question: "想让六个苹果看起来像两组，每组三个，哪里该多留空隙？",
  choices: ["第二个后面","第三个后面"], correct: 1,
  hint: "从左往右数，第一组在哪里结束？",
  answer: "在第三个后面留大空隙，两边就各有三个靠得近的苹果。"
},
{
  id: "similarity", subject: "心理学", topic: "视觉与知觉", form: "diagram", model: true, accent: "#b03a2e",
  title: "花没挪地方，\u200b怎么排成\u200b竖列了？",
  keywords: "相似原则 颜色 郁金香",
  related: ["proximity","complementary"],
  sources: [["《Psychology 2e》5.6　知觉的格式塔原则","https://openstax.org/books/psychology-2e/pages/5-6-gestalt-principles-of-perception"]],
  scene: ["poems",4,"红黄两色的郁金香一列挨着一列。"],
  prompt: "花的位置不变。等几列花变了颜色，试着一眼找出同一组的花。",
  heading: "颜色也能帮忙分组",
  essence: "颜色相同的花容易被看成一组。红黄相间时，同色的竖列就很显眼。",
  explain: "在花田里，间距、颜色、形状都能给我们分组的线索。动画只改变花色，帮助你单独观察颜色带来的影响。我们常把相像的东西归在一起，这叫相似原则。",
  question: "位置不动，想让横排更明显，怎么换花色？",
  choices: ["一横排一种颜色","所有花同色"], correct: 0,
  hint: "让同一横排里的花看起来更像。",
  answer: "相邻横排用不同颜色，同一横排里的花就更容易被看成一组。"
},
{
  id: "closure", subject: "心理学", topic: "视觉与知觉", form: "diagram", model: true, accent: "#b03a2e",
  title: "缺了几块，\u200b为什么\u200b还像个圆？",
  keywords: "闭合原则 视觉补全 圆 贝壳",
  related: ["continuity","negative-space"],
  sources: [["《Psychology 2e》5.6　知觉的格式塔原则","https://openstax.org/books/psychology-2e/pages/5-6-gestalt-principles-of-perception"]],
  scene: ["poems",5,"贝壳围成一圈，中间留着几处空隙。"],
  prompt: "海滩上，你摆了一圈贝壳。拿走其中几枚，还能看出原来的轮廓吗？",
  heading: "眼睛没看到的，心里能补上",
  essence: "贝壳之间有空隙，只要剩下的轮廓足够清楚，我们仍可能看出一个圆。",
  explain: "剩下的贝壳都沿着同一条圆周排列。看到不完整的线索时，我们常会把它们组织成完整的图形，这叫闭合原则。要是把贝壳随意打散，圆形就难认了。",
  question: "哪种摆法更容易让人看出一个缺角的方框？",
  choices: ["随意撒开","沿四条边摆"], correct: 1,
  hint: "哪种摆法还保留着方框的轮廓？",
  answer: "沿着四条边摆，虽然缺了一个角，剩下的线索仍能让人看出方框。"
},
{
  id: "continuity", subject: "心理学", topic: "视觉与知觉", form: "diagram", model: true, accent: "#b03a2e",
  title: "两条小路\u200b交叉，\u200b眼睛会\u200b怎么走？",
  keywords: "连续原则 交叉 平滑 小路",
  related: ["closure","perspective"],
  sources: [["《Psychology 2e》5.6　知觉的格式塔原则","https://openstax.org/books/psychology-2e/pages/5-6-gestalt-principles-of-perception"]],
  scene: ["gallery",0,"两条小路在草地中央交叉。"],
  prompt: "从左下角出发。小球到路口前按暂停，猜猜哪条路看起来是原路的延续？",
  heading: "视线爱顺着线条走",
  essence: "在交叉处，我们通常更容易把方向连贯的两段看成同一条路。",
  explain: "从左下走到右上，方向一直很顺。要去右下，就得在路口突然转弯。我们更容易把走向平滑的线段连起来，这叫连续原则。它说的是看图的习惯，并不规定实际该走哪条路。",
  question: "小球从左下过来，沿原方向穿过路口，会到哪里？",
  choices: ["右上角","右下角"], correct: 0,
  hint: "用手指顺着来路一直划过去，别拐弯。",
  answer: "沿原方向穿过路口，路线一直通到右上角。"
},
{
  id: "chunking", subject: "心理学", topic: "学习与记忆", form: "diagram", model: true, accent: "#b03a2e",
  title: "一串数字，\u200b怎样读\u200b更好记？",
  keywords: "组块 数字 记忆策略 分组",
  related: ["spacing","proximity"],
  sources: [["《Psychology 2e》8.4　记忆策略","https://openstax.org/books/psychology-2e/pages/8-4-ways-to-enhance-memory"]],
  scene: ["gallery",1,"九块积木，按颜色分成三组。换成数字也能这样记吗？"],
  prompt: "请记住整排数字。等积木分开，试着每三位停一下，再闭眼念一遍。",
  heading: "把长串分成小段",
  essence: "把一长串数字分成几个容易读的小段，有时会更好记。这种办法叫组块。",
  explain: "前后两次的数字和顺序都相同。读成“314、159、265”，你可以试着把每段当成一个单位。要是能找到熟悉的日期或号码，也可以按自己的方式分段。",
  question: "要记住 20240815，哪种做法用了组块？",
  choices: ["分成年、月、日","逐位抄写一遍"], correct: 0,
  hint: "想想哪种办法把八个数字变成了几个有意义的单位。",
  answer: "读成 2024 年、08 月、15 日，就把八位数字组成了三个熟悉的单位。"
},
{
  id: "value", subject: "艺术", topic: "光与空间", form: "diagram", model: true, accent: "#c0392b",
  title: "画白瓷瓶，\u200b为什么\u200b要用灰色？",
  keywords: "明暗 素描 明度 体积感 光源",
  related: ["shadows","perspective"],
  sources: [["盖蒂博物馆 · 用明暗表现立体感","https://getty.edu/education/teachers/classroom_resources/tips_tools/downloads/exploring_value.pdf#page=1"]],
  scene: ["gallery",2,"画室里，一束光照亮了白瓷瓶的一侧。"],
  prompt: "灯从左边移到右边。盯住瓶肚，最亮的地方也跟着走了吗？",
  heading: "用深浅画出弧度",
  essence: "瓶身是弯的，各处受到的光不一样。画出从亮到暗的变化，就能表现它的圆润。",
  explain: "画面里颜色的明暗程度叫明度。想画一只白瓷瓶，可以把明亮的地方留白，再用浅灰、深灰画出转向背光处的变化。灯挪到另一边后，原来暗的那面也能亮起来。",
  question: "灯移到右边后，瓶肚哪边更亮？",
  choices: ["左边","右边"], correct: 1,
  hint: "停在最后一帧，比较瓶肚两侧。",
  answer: "右边更亮。灯换了位置，瓶子本身的颜色没有改变。"
},
{
  id: "perspective", subject: "艺术", topic: "光与空间", form: "diagram", model: true, accent: "#c0392b",
  title: "铁轨\u200b越往远处\u200b越窄吗？",
  keywords: "一点透视 平行 消失点 铁轨 近大远小",
  related: ["value","continuity"],
  sources: [["Smarthistory · 画面的空间与透视","https://smarthistory.org/space/"]],
  scene: ["gallery",3,"两条铁轨一直伸向远方，看起来快碰在一起了。"],
  prompt: "从上面看模型，再把视线放低。画面里，远处的两条钢轨离得更近了吗？",
  heading: "看上去近，实际仍平行",
  essence: "模型里的钢轨始终平行。从低处顺着铁轨看，远处的间距看起来更小。",
  explain: "把两条钢轨在画面里的线向远处延长，它们会在地平线上的一点相遇。这一点叫消失点。画家可以让路边、墙脚等向远处延伸的平行线朝同一个消失点汇拢，画出纵深。",
  question: "画一条笔直、等宽的小路，怎样让它看起来通向远方？",
  choices: ["画得近宽远窄","画得近窄远宽"], correct: 0,
  hint: "把路的两边想成模型里的两条钢轨。",
  answer: "近处画宽，远处画窄，平纸上就有了向远处延伸的感觉。"
},
{
  id: "balance", subject: "艺术", topic: "构图", form: "diagram", model: true, accent: "#c0392b",
  title: "左右不一样，\u200b画面\u200b也能稳吗？",
  keywords: "视觉重量 均衡 非对称 静物",
  related: ["negative-space","rhythm"],
  sources: [["盖蒂博物馆 · 设计原理","https://www.getty.edu/education/for_teachers/curricula/landscapes/downloads/worksheet03.pdf#page=1"]],
  scene: ["gallery",4,"一个大橙子和三颗小李子，怎样摆进同一幅画？"],
  prompt: "左边的橙子没动，三颗李子一起往右挪。你觉得哪一刻画面最稳？",
  heading: "大小、颜色和位置都算数",
  essence: "一个大橙子和几颗深色李子也能让两边看起来均衡，左右不必一模一样。",
  explain: "画面里，有些东西特别吸引注意，看起来就更有分量。物体的大小、颜色、位置和周围的空白都会影响这种感觉。两边的样子不同，整体看起来却很稳，这叫不对称均衡。",
  question: "画面看起来均衡，左右一定得各放同样多的水果吗？",
  choices: ["一定","不一定"], correct: 1,
  hint: "一个大水果和几个小水果，哪边更吸引你？",
  answer: "不一定。数量不同，也能通过大小、颜色和位置取得均衡。"
},
{
  id: "rhythm", subject: "艺术", topic: "构图", form: "diagram", model: true, accent: "#c0392b",
  title: "不出声的\u200b画面\u200b也有节奏吗？",
  keywords: "节奏 重复 拱门 韵律",
  related: ["balance","similarity"],
  sources: [["盖蒂博物馆 · 画面的节奏","https://www.getty.edu/education/teachers/building_lessons/ufa_rhythm_pr2.pdf#page=1"]],
  scene: ["gallery",5,"走廊里，相似的拱门一座接一座。"],
  prompt: "拱门一座座出现。等画面停下，再让目光从左往右走一遍，试着打拍子。",
  heading: "重复的形状带着目光走",
  essence: "相似的拱门隔一段就出现一次。目光一路跟着走，静止的画面也会有节奏。",
  explain: "画家会重复使用形状、颜色或线条，让视线有规律地移动，这种感觉就是视觉节奏。这里既有大拱门的重复，也有拱门上深浅两色砖块的交替。",
  question: "除了整座拱门，哪里还有重复的节奏？",
  choices: ["深浅交替的砖块","底板的一角"], correct: 0,
  hint: "沿着一个拱的弧线看一遍。",
  answer: "深色、浅色、深色……交替的颜色也能形成节奏。"
}
];

// 水边的纸景共用水面、草叶和石岸。图解的最后一帧也是静态读图。
function waterside(picture, captions) {
  return `<svg class="plate" viewBox="0 0 320 200">
    <defs>
      <linearGradient id="pool" x2=".2" y2="1"><stop stop-color="#c8f4e8"/><stop offset=".55" stop-color="#69c9c9"/><stop offset="1" stop-color="#277899"/></linearGradient>
      <linearGradient id="reed" x2=".8" y2="1"><stop stop-color="#c3d954"/><stop offset=".5" stop-color="#639638"/><stop offset="1" stop-color="#195b46"/></linearGradient>
      <linearGradient id="rock" x2=".25" y2="1"><stop stop-color="#fae1b8"/><stop offset=".47" stop-color="#b49273"/><stop offset="1" stop-color="#674945"/></linearGradient>
      <radialGradient id="bead" cx=".32" cy=".23" r=".79"><stop stop-color="white"/><stop offset=".45" stop-color="#7ae9fc"/><stop offset="1" stop-color="#196391"/></radialGradient>
      <g id="rush" fill="url(#reed)">
        <path d="M0 0Q-2-32-23-64Q-4-51 3-10Q0-71 14-94Q6-49 7-19Q18-54 32-54Q14-35 10 0Z"/>
        <path stroke="#eaf995" stroke-width="1" d="M4-7Q3-41 10-65M-2-14L-9-40"/>
      </g>
      <path id="glint" d="M15 0h23m4 0h5m56 8h21m75-11h31m6 0h8m33 8h16" stroke="white" opacity=".77"/>
      <g id="eye"><circle r="6" fill="#162824" stroke="#e8ac42"/><circle cx="-2" cy="-2" r="1.8" fill="white"/></g>
    </defs>
    ${picture}
    ${captions.map((label,i) => `<text x="${320*(i+.5)/captions.length}" y="181">${label}</text>`).join("")}
  </svg>`;
}
