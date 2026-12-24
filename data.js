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
  title: "黄金比例 φ ≈ 1.618",
  essence: "整体与较长部分的比，等于较长与较短部分的比。",
  svg: `<svg viewBox="0 0 320 200"><g stroke="#2b2620" stroke-width="1.5"><rect x="30" y="20" width="258.885" height="160" fill="none"/><rect x="30" y="20" width="160" height="160" fill="#b8860b" fill-opacity=".14"/><rect x="190" y="20" width="98.885" height="98.885" fill="#b8860b" fill-opacity=".28"/></g><g text-anchor="middle" font-size="16" fill="#2b2620"><text x="110" y="107">1</text><text x="239" y="76">≈ 0.618</text></g></svg>`,
  explain: "设长段为 a、短段为 b。若 (a + b)/a = a/b，这个比值就是黄金比例 φ，约为 1.618。图中大正方形的边长是 1，右侧小正方形的边长约为 0.618。切去大正方形，余下的矩形转过 90°，长宽比仍是 φ。斐波那契数列 1、1、2、3、5、8……中，从第三项起，每项是前两项之和，后一项与前一项的比值逐渐趋近 φ。",
  question: "斐波那契数列 34、55 之后一项是多少？55/34 约等于多少？",
  answer: "34 + 55 = 89。55 ÷ 34 ≈ 1.618。",
  aesthetic: "遮住左边的大正方形。剩下的窄长矩形里，还能切出哪个正方形？"
},
{
  id: "dispersion", form: "interactive-2d", subject: "物理", accent: "#3a6ea5",
  topic: "几何光学", sources: [
    ["《University Physics》第 3 卷 1.3　折射", "https://openstax.org/books/university-physics-volume-3/pages/1-3-refraction"],
    ["《University Physics》第 3 卷 1.5　色散", "https://openstax.org/books/university-physics-volume-3/pages/1-5-dispersion"]
  ],
  title: "光的色散", heading: "为什么紫光偏折得更多？", prompt: "把入射角从 52° 调到 65°，红光和紫光张得更开，还是更靠近？",
  essence: "白光穿过普通玻璃三棱镜，紫光比红光偏折得更多。",
  explain: "入射角是光线与入射面法线（虚线）的夹角。普通玻璃对紫光的折射率比对红光的大，所以进入玻璃时，紫光更靠近法线。光离开玻璃时再次折射，红光与紫光分得更开。这里用六条光线代表连续光谱，棱镜顶角为 60°，折射率取 1.62 到 1.67 的示例值。在滑杆范围内，入射角越大，两束出射光的夹角越小。",
  question: "如果三棱镜对所有颜色的折射率都相同，白光穿过后会怎样？",
  answer: "光束仍可能改变方向，但各色光走同一条路径，不会展开成彩色光带。",
  aesthetic: "从入射点开始追踪红光和紫光。两条线在玻璃里已经略微分开，沿着出射光看得更清楚。"
},
{
  id: "pendulum", form: "interactive-2d", subject: "物理", accent: "#3a6ea5",
  topic: "机械振动", sources: [
    ["《University Physics》第 1 卷 15.4　单摆", "https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums"]
  ],
  title: "单摆的周期", heading: "怎样才算一个周期？", prompt: "摆长变成四倍，来回摆一次要多久？",
  essence: "同一地点小幅摆动，摆长变为四倍，周期约为两倍。",
  explain: "摆球从最右端出发，经过最低点，摆到最左端，再回到最右端，才算一个周期。左边的摆长固定在 0.25 米。把右边调到 1 米，长摆走一个来回，短摆正好走两个。小角度下，理想单摆的周期近似为 T = 2π√(L/g)。L 是悬点到摆球质心的距离，图中取 g = 9.81 m/s²。",
  question: "想让摆钟走慢一点，应该把摆长调长还是调短？换个更重的摆球呢？",
  answer: "调长。周期变大，摆钟就走得慢些。保持摆长和摆幅不变，理想单摆的周期与摆球质量无关。",
  aesthetic: "两个悬点一样高，两根线从相同的角度放开。看两颗摆球什么时候一起回到右端，就能比较它们的节奏。"
},
{
  id: "phyllotaxis", form: "interactive-2d", subject: "生物", accent: "#4a7c59",
  topic: "植物形态", sources: [
    ["《Biology 2e》30.4　叶的排列", "https://openstax.org/books/biology-2e/pages/30-4-leaves"],
    ["Okabe（2015）叶序与黄金角", "https://www.nature.com/articles/srep15358"],
    ["向日葵花盘上的小花排列", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9974144/"]
  ],
  title: "叶序与黄金角", heading: "发散角怎样影响叶片的排列？", prompt: "从茎顶俯看，为什么左边的叶片只排成三列？",
  flowerPrompt: "把右边的角度从 120° 调到 137.5°，小花的排列有什么变化？",
  flowerHeading: "花盘上的螺旋是怎样排出来的？",
  flowerExplain: "向日葵的花盘由许多小花组成。图中两边各用 180 个点代表 180 朵小花。左边每次转 120°，每三步就回到同一方向，许多点挤在一起。右边调到 137.5°，相邻的点错开，能看见向两个方向延伸的螺旋。这里用固定角度模拟排列，真实花盘的小花数目和间距会有变化。",
  essence: "从茎顶俯看，叶片有的排成几列，有的沿螺旋错开。",
  explain: "叶序是叶片在茎上的排列。先找到茎上长叶的地方，叫作节。每节两片叶相对叫对生，三片或更多围成一圈叫轮生。图里每节只有一片叶。相邻两片叶绕茎错开的角度叫发散角，用红弧标出。每次转 120°，三步就回到原方向。许多植物在茎尖形成新叶时，发散角接近黄金角。模型取 137.5°，恰好 144 步转完 55 圈。这是取近似值后的结果。",
  question: "发散角为 120° 时，为什么只能看到三列？换成 90° 呢？",
  answer: "360° ÷ 120° = 3，第四片叶与第一片同向。换成 90°，每四步回到原方向，会看到四列。",
  aesthetic: "试着在叶片和向日葵花盘之间切换。沿着大叶片的中脉或一列小花看向中心，比较同一角度下两种图案有哪些相似之处。"
},
{
  id: "duizhang", form: "diagram", subject: "文学", accent: "#8e44ad",
  topic: "诗歌格律", sources: [
    ["王维《山居秋暝》", "https://zh.wikisource.org/zh/山居秋暝"],
    ["《重编国语辞典修订本》「对仗」", "https://dict.revised.moe.edu.tw/dictView.jsp?ID=48195"]
  ],
  title: "诗句中的对仗",
  essence: "上下两句结构相应，位置相同的词语也互相对应。",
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
  title: "诗里的明月意象",
  essence: "读诗时，把眼前的景物和诗中寄托的感情联系起来。",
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
  title: "活字印刷术",
  essence: "每个字单独制成字模，印完一版再拆开重排。",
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
  title: "色相环上的互补色",
  essence: "在同一个色相环上，正对的两种颜色互为补色。",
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
  title: "留白：空也是形",
  essence: "主体周围和主体之间的空处也有形状。",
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
  title: "二进制的位值",
  essence: "从个位向左，每移一位，位值就翻一倍。",
  svg: `<svg viewBox="0 0 320 200">${[1,0,1,1,0,1].map((b,i)=>{const x=38+i*42;return `<rect x="${x}" y="52" width="36" height="48" rx="4" fill="${b?"#2a7f7f":"#efe7d6"}" stroke="#2a7f7f" stroke-width="1.5"/><text x="${x+18}" y="84" font-size="24" text-anchor="middle" fill="${b?"#fff":"#2b2620"}" font-family="monospace">${b}</text><text x="${x+18}" y="122" font-size="13" text-anchor="middle" fill="#666">${2**(5-i)}</text>`}).join("")}<text x="160" text-anchor="middle" y="158" font-size="16" fill="#2b2620">101101₂ = 32+8+4+1 = 45</text><text x="160" text-anchor="middle" y="40" font-size="13" fill="#666">位值（2 的幂）</text></svg>`,
  explain: "二进制每一位只能写 0 或 1。从个位向左，位值依次是 1、2、4、8、16、32……读 101101₂ 时，只把数字为 1 的各位对应的位值相加，得到 32 + 8 + 4 + 1 = 45。",
  question: "8 个二进制位（1 字节）能表示多少种不同状态？10 位呢？",
  answer: "8 位有 2⁸ = 256 种，10 位有 2¹⁰ = 1024 种。每增加一位，原来的每种组合都可以接上 0 或 1，组合数就翻倍。",
  aesthetic: "把绿色格子下方的数相加。若从右边数第二格也变绿，结果会增加多少？"
},
{
  id: "recursion", form: "diagram", subject: "计算机", accent: "#2a7f7f",
  topic: "算法", sources: [
    ["Runestone · Visualizing Recursion　用递归画树", "https://author.runestone.academy/ns/books/published/httlacs/intro-recursion_visualizing-recursion.html"]
  ],
  title: "用递归画一棵树",
  essence: "每根枝条末端都按同一规则分叉，直到达到指定层数。",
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
  title: "遗忘曲线与间隔效应",
  essence: "同样的学习时间，分散练习通常更有利于长期记忆。",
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
  title: "分子的形状", prompt: "纸上画成十字的甲烷，四个氢原子在同一平面上吗？",
  essence: "甲烷的四个氢原子位于正四面体的四个顶点。",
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
  title: "地球自转与昼夜", heading: "红点什么时候越过晨昏线？", prompt: "北半球冬至这天，为什么赤道上有日出日落，北纬 70° 却整天看不到太阳？",
  essence: "地球自转带来昼夜交替，地轴倾斜影响昼夜长短。",
  svg: `<svg viewBox="0 0 320 200"><g stroke="#97532f" fill="none" stroke-width="2"><path d="M15 70h57l-8 -5m8 5-8 5M15 100h57l-8 -5m8 5-8 5M15 130h57l-8 -5m8 5-8 5"/></g><circle cx="165" cy="100" r="74" fill="#203f43"/><path d="M165 26a74 74 0 0 0 0 148Z" fill="#b9d6c0"/><g transform="rotate(23.5 165 100)" fill="none"><path d="M165 0V200" stroke="#b03a2e" stroke-width="2"/><ellipse cx="165" cy="100" rx="39" ry="74" stroke="#709e91"/><path d="M91 100h148m-138 -37h128m-128 74h128" stroke="#709e91"/></g><g text-anchor="middle" font-size="15" stroke-width="5" paint-order="stroke"><text x="128" y="105" fill="#213f41" stroke="#b9d6c0">昼</text><text x="203" y="105" fill="#fffdf6" stroke="#203f43">夜</text></g><text x="218" y="30" fill="#97392c" font-size="14">23.5°</text></svg>`,
  explain: "地球自西向东转。图中太阳光从左边照来，昼夜的分界叫晨昏线。看赤道上的红点，从亮处转入暗处是日落，反过来是日出。地轴与公转轨道平面的垂线约成 23.5°。北半球冬至时，北极背向太阳，北纬 70° 的红点整圈都在暗处，南纬 70° 则整圈都在亮处。图中以太阳中心越过地平线为准，忽略大气折射和地形遮挡。",
  question: "假如地轴垂直于公转轨道平面，赤道上还会有昼夜交替吗？",
  answer: "会。只要地球仍像现在这样自转，赤道上的点就会轮流朝向和背向太阳。地轴倾斜主要影响各地昼夜长短的季节变化。",
  aesthetic: "看晨昏线和经线。明暗分界留在原处，经线却随地球一起转。用固定的光照作参照，就能看出地表在移动。"
},
{
  id: "platonic-solids", form: "scene-3d", subject: "数学", accent: "#b8860b",
  topic: "立体几何", sources: [
    ["《Discrete Mathematics: An Open Introduction》4.3　平面图与欧拉公式", "https://discrete.openmathbooks.org/preview/sec_planar.html"],
    ["MathWorld · 五种正多面体的顶点、棱和面", "https://mathworld.wolfram.com/PlatonicSolid.html"]
  ],
  title: "正多面体", prompt: "换一种正多面体，顶点、棱和面之间的什么关系没变？",
  essence: "五种凸正多面体都满足 V − E + F = 2。",
  svg: `<svg viewBox="0 0 320 200"><g stroke="#5c421a" stroke-width="2" stroke-linejoin="round"><path d="M90 53 177 25 230 60 143 88Z" fill="#f5dfa4"/><path d="M90 53 143 88V175L90 140Z" fill="#b27722"/><path d="M143 88 230 60V147L143 175Z" fill="#e8b855"/><path d="M177 25V112L90 140M177 112 230 147" fill="none" stroke-dasharray="4 5"/></g></svg>`,
  explain: "这里讨论凸正多面体。它的每个面都是全等的正多边形，每个顶点相接的面数也一样。转一转正方体，数出顶点 V、棱 E 和面 F，别漏掉背面。再换一种，看看哪一个结果始终不变。欧拉公式对所有凸多面体都成立。",
  question: "正十二面体有 12 个五边形面。它有多少条棱、多少个顶点？",
  answer: "每条棱由两个面共用，棱数是 12 × 5 ÷ 2 = 30。代入欧拉公式，顶点数是 2 + 30 − 12 = 20。",
  aesthetic: "同一种赭黄，朝向光源的面更亮。即使不画阴影，明暗交界处也能看出相邻两个面的折角。"
}
];
