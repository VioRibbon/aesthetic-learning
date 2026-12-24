// 知美学习 · 知识卡数据
// 每张卡: id, subject(学科), accent(学科色), title, essence(一句话本质),
// svg(图解, viewBox 0 0 320 200), explain(讲解), question/answer(提取练习), aesthetic(审美观察)
window.CARDS = [
{
  id: "golden-ratio", subject: "数学", accent: "#b8860b",
  title: "黄金比例 φ ≈ 1.618",
  essence: "整体与较长部分的比，等于较长与较短部分的比。",
  svg: `<svg viewBox="0 0 320 200"><rect x="30" y="25" width="260" height="160" fill="none" stroke="#2b2620" stroke-width="1.5"/><rect x="30" y="25" width="160" height="160" fill="#b8860b" opacity=".14"/><line x1="190" y1="25" x2="190" y2="185" stroke="#2b2620"/><rect x="190" y="25" width="100" height="100" fill="#b8860b" opacity=".28"/><line x1="190" y1="125" x2="290" y2="125" stroke="#2b2620"/><path d="M30 185 A160 160 0 0 1 190 25 A100 100 0 0 1 290 125 A60 60 0 0 1 230 185 A40 40 0 0 1 190 145" fill="none" stroke="#b03a2e" stroke-width="2.5"/><text x="95" y="110" font-size="15" fill="#2b2620">1</text><text x="232" y="80" font-size="15" fill="#2b2620">0.618</text><text x="118" y="205" font-size="0"></text></svg>`,
  explain: "把一条线段分成 a、b 两段，若 a/b = (a+b)/a，这个比值就是 φ≈1.618。它是斐波那契数列相邻两项之比的极限：1,1,2,3,5,8,13… 越往后越接近 φ。黄金矩形切掉一个正方形，剩下的仍是黄金矩形——自相似，是它显得「和谐」的结构原因。",
  question: "斐波那契数列 34、55 之后一项是多少？55/34 约等于多少？",
  answer: "下一项 89；55/34≈1.618，已经非常接近 φ。",
  aesthetic: "看那条红色螺旋：它穿过每个正方形的对角。画面为什么不呆板？因为分割点不在正中——不对称的平衡，往往比对半分更耐看。"
},
{
  id: "dispersion", subject: "物理", accent: "#3a6ea5",
  title: "光的色散",
  essence: "白光不是一种颜色，是许多颜色叠在一起。",
  svg: `<svg viewBox="0 0 320 200"><polygon points="150,35 195,150 105,150" fill="#ffffff" fill-opacity=".55" stroke="#2b2620" stroke-width="1.5"/><line x1="15" y1="95" x2="128" y2="105" stroke="#2b2620" stroke-width="3"/><g stroke-width="4" stroke-linecap="round"><line x1="172" y1="112" x2="305" y2="80" stroke="#d64541"/><line x1="174" y1="118" x2="305" y2="98" stroke="#e67e22"/><line x1="176" y1="124" x2="305" y2="116" stroke="#e9c46a"/><line x1="178" y1="130" x2="305" y2="134" stroke="#4caf7d"/><line x1="180" y1="136" x2="305" y2="152" stroke="#3a6ea5"/><line x1="182" y1="142" x2="305" y2="170" stroke="#7d5ba6"/></g><text x="18" y="82" font-size="13" fill="#2b2620">白光</text><text x="140" y="172" font-size="13" fill="#2b2620">三棱镜</text></svg>`,
  explain: "不同颜色的光在玻璃中的折射率不同：紫光折得最狠，红光最轻。白光穿过三棱镜，两次折射后被「摊开」成光谱。牛顿 1666 年用这个实验证明：颜色不在玻璃里，颜色本就在光里。彩虹是同一件事——雨滴代替了三棱镜。",
  question: "光谱里哪种颜色偏折角度最大？为什么天空是蓝的、晚霞是红的？",
  answer: "紫光偏折最大。空气分子更易散射短波的蓝紫光（瑞利散射），所以天空蓝；傍晚光线穿过更厚的大气，蓝光被散射殆尽，剩下红橙色。",
  aesthetic: "注意光谱的排列不是随机的：从红到紫是波长递减的连续渐变。设计里用渐变时，沿色相环相邻取色，画面就会有这种「自然的秩序感」。"
},
{
  id: "pendulum", subject: "物理", accent: "#3a6ea5",
  title: "单摆的周期",
  essence: "摆的快慢只由绳长决定，与摆球多重无关。",
  svg: `<svg viewBox="0 0 320 200"><line x1="60" y1="25" x2="260" y2="25" stroke="#2b2620" stroke-width="3"/><g stroke="#2b2620" stroke-width="1.5"><line x1="160" y1="25" x2="95" y2="140"/><line x1="160" y1="25" x2="160" y2="155" stroke-dasharray="4 4" opacity=".5"/><line x1="160" y1="25" x2="225" y2="140"/></g><circle cx="95" cy="148" r="13" fill="#3a6ea5"/><circle cx="225" cy="148" r="13" fill="#3a6ea5" opacity=".45"/><path d="M95 148 A135 135 0 0 0 225 148" fill="none" stroke="#b03a2e" stroke-width="2" stroke-dasharray="5 5"/><text x="128" y="192" font-size="14" fill="#2b2620">T = 2π√(L/g)</text></svg>`,
  explain: "单摆周期 T=2π√(L/g)：只与摆长 L 和重力加速度 g 有关。伽利略在教堂里看吊灯摆动，用脉搏计时，发现摆幅大小不影响周期（小角度时）——这叫等时性，摆钟因此诞生。绳长变 4 倍，周期只变 2 倍。",
  question: "想让摆钟走慢一点，应该把摆长调长还是调短？摆球换成更重的呢？",
  answer: "调长——周期变大、走得慢。换重摆球不影响周期（质量在公式里约掉了）。",
  aesthetic: "虚线弧是摆球走过的路。画面里实线与虚线、深球与浅球的对照，把「运动」画进了静止的图里——留白加暗示，比画满更动人。"
},
{
  id: "phyllotaxis", subject: "生物", accent: "#4a7c59",
  title: "叶序与黄金角",
  essence: "叶子每转 137.5° 长一片，阳光就谁也不挡谁。",
  svg: `<svg viewBox="0 0 320 200"><g fill="#4a7c59">${Array.from({length:60},(_,i)=>{const a=i*2.39996,r=4.2*Math.sqrt(i),x=160+r*Math.cos(a),y=100+r*0.62*Math.sin(a);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(2.5+i*0.07).toFixed(1)}" opacity="${(0.35+i*0.011).toFixed(2)}"/>`}).join("")}</g><text x="118" y="192" font-size="13" fill="#2b2620">黄金角 137.5°</text></svg>`,
  explain: "向日葵籽、松果鳞片、叶片在茎上的排列，常以约 137.5° 的「黄金角」逐个转出——360°×(1−1/φ)。这个角度是无理数比例，永远不会与之前的方向重合，于是每片叶子都错开、每粒籽都占满空隙。数学上的最优排布，被进化选中了。",
  question: "为什么不用整齐的 90° 或 120° 排列？",
  answer: "90° 转 4 次就回到原方向，叶子会层层正对、互相遮光；137.5° 永不重复，分布最均匀。",
  aesthetic: "盯着圆点看，螺旋会自己浮现出来——顺时针一组、逆时针一组，数目常是斐波那契数。美的图案常常不是画出来的，是规则运行出来的。"
},
{
  id: "duizhang", subject: "文学", accent: "#8e44ad",
  title: "对仗：汉语的对称美",
  essence: "上下两句字数相等、词性相对、平仄相拗。",
  svg: `<svg viewBox="0 0 320 200"><g font-size="21" fill="#2b2620" text-anchor="middle" font-family="'Noto Serif SC','Songti SC',serif"><text x="105" y="55">明月松间照</text><text x="215" y="55">清泉石上流</text></g><line x1="160" y1="30" x2="160" y2="150" stroke="#8e44ad" stroke-width="1.5" stroke-dasharray="4 4"/><g stroke="#8e44ad" stroke-width="1.2" opacity=".65"><path d="M62 68 Q160 92 258 68" fill="none"/><path d="M84 68 Q160 84 236 68" fill="none"/><path d="M105 68 Q160 78 215 68" fill="none"/></g><g font-size="13" fill="#2b2620" text-anchor="middle"><text x="62" y="112">明月</text><text x="258" y="112">清泉</text><text x="105" y="132">松间</text><text x="215" y="132">石上</text><text x="160" y="152">照 ↔ 流（动词对动词）</text></g><text x="96" y="185" font-size="12" fill="#666">王维《山居秋暝》</text></svg>`,
  explain: "对仗要求上下联结构镜像：名词对名词（明月/清泉）、方位对位方（松间/石上）、动词对动词（照/流），平仄还要相对。它不只是整齐——两幅画面并置，意义在对照中互相照亮：天上月与地上泉、静与动。这是汉语单音节、方块字独有的建筑感。",
  question: "「两个黄鹂鸣翠柳，一行白鹭上青天」中，哪几组词构成对仗？",
  answer: "两个/一行（数量）、黄鹂/白鹭（鸟）、鸣/上（动词）、翠柳/青天（景物，颜色字翠/青相对）。",
  aesthetic: "看弧线连接的词对：对仗的快感来自「预期被满足」——上句给了结构，下句严丝合缝地填上。版式设计中的网格对齐，满足的是同一种心理。"
},
{
  id: "yixiang", subject: "文学", accent: "#8e44ad",
  title: "意象：以象达意",
  essence: "不直接说情感，把情感寄放在一个具体物象里。",
  svg: `<svg viewBox="0 0 320 200"><circle cx="238" cy="52" r="30" fill="#e9c46a"/><circle cx="238" cy="52" r="30" fill="none" stroke="#b8860b"/><path d="M0 158 Q80 138 160 154 T320 148 L320 200 L0 200 Z" fill="#3a6ea5" opacity=".25"/><path d="M0 168 Q90 152 180 164 T320 160" fill="none" stroke="#3a6ea5" stroke-width="2"/><g stroke="#2b2620" stroke-width="2" fill="none"><path d="M60 150 l14 -26 l14 26"/><path d="M74 124 v-18"/></g><path d="M40 60 q10 -8 20 0 q10 -8 20 0" stroke="#2b2620" fill="none" stroke-width="1.8"/><text x="30" y="105" font-size="15" fill="#2b2620" font-family="'Noto Serif SC','Songti SC',serif">海上生明月</text><text x="30" y="128" font-size="15" fill="#2b2620" font-family="'Noto Serif SC','Songti SC',serif">天涯共此时</text></svg>`,
  explain: "「月」在中国诗里不只是月亮：它圆缺有时、千里共照，于是成了思念与团圆的意象。意象 = 物象 + 情感 + 文化积淀。诗人不说「我想你」，只说「海上生明月，天涯共此时」——读者自己把情感补全，这正是生成效应：自己补出的，比被喂的记得牢。",
  question: "柳、鸿雁、杜鹃分别常寄托什么情感？为什么是它们？",
  answer: "柳——送别（谐音「留」）；鸿雁——书信与远方（候鸟传书的传说）；杜鹃——哀怨思归（啼声似「不如归去」）。都源于物性与谐音、传说。",
  aesthetic: "画面大面积留白，只放月、海、孤帆。意象和留白是同一手法：给得越少，观者补得越多，参与感越强。克制，是高级感的来源。"
},
{
  id: "movable-type", subject: "历史", accent: "#a0522d",
  title: "活字印刷术",
  essence: "把一页字拆成可重组的零件，知识从此可复制。",
  svg: `<svg viewBox="0 0 320 200">${["知","美","学","习","印","刷","活","字","毕","昇","宋","版"].map((c,i)=>{const x=45+(i%6)*40,y=35+Math.floor(i/6)*62;const hot=i===7;return `<g transform="rotate(${(i%3-1)*3} ${x+17} ${y+17})"><rect x="${x}" y="${y}" width="34" height="34" rx="3" fill="${hot?"#b03a2e":"#f3e9d2"}" stroke="#a0522d" stroke-width="1.5"/><text x="${x+17}" y="${y+24}" font-size="19" text-anchor="middle" fill="${hot?"#fff":"#2b2620"}" font-family="'Noto Serif SC','Songti SC',serif">${c}</text></g>`}).join("")}<text x="88" y="185" font-size="13" fill="#2b2620">北宋 · 毕昇 · 胶泥活字（约 1040 年）</text></svg>`,
  explain: "雕版印刷一页一版、错一字毁整版；毕昇把每个字做成独立胶泥活字，排版、印刷、拆版复用——这是「模块化」思想的一千年前版本：标准化零件 + 任意组合。后来木活字、金属活字传至朝鲜与欧洲，古登堡的金属活字印刷引爆了欧洲的知识传播。",
  question: "活字印刷相对雕版，真正的革命性在哪？为什么它在中国没有像欧洲那样引爆出版业？",
  answer: "革命性在零件复用与任意重组，印量越大越划算。中国汉字数量数万、备字成本高，加上雕版业成熟、识字率与市场规模不同，优势没有被放大到临界点。",
  aesthetic: "方块字本身就是等宽网格——每个字占同样大小的方格。汉字排版的秩序感来自这套千年网格；现代等宽字体与栅格系统，是它的远亲。"
},
{
  id: "complementary", subject: "艺术", accent: "#c0392b",
  title: "互补色：对立产生张力",
  essence: "色相环上正对的两色并置，彼此都更鲜艳。",
  svg: `<svg viewBox="0 0 320 200"><g>${["#d64541","#e67e22","#e9c46a","#8bc34a","#4caf7d","#2a9d8f","#3a6ea5","#5b5ea6","#7d5ba6","#b0529e","#c94f7c","#e05b4b"].map((c,i)=>{const a1=(i*30-90)*Math.PI/180,a2=((i+1)*30-90)*Math.PI/180;return `<path d="M115 100 L${(115+72*Math.cos(a1)).toFixed(1)} ${(100+72*Math.sin(a1)).toFixed(1)} A72 72 0 0 1 ${(115+72*Math.cos(a2)).toFixed(1)} ${(100+72*Math.sin(a2)).toFixed(1)} Z" fill="${c}"/>`}).join("")}</g><circle cx="115" cy="100" r="30" fill="#faf5ea"/><line x1="62" y1="52" x2="168" y2="148" stroke="#2b2620" stroke-width="2" stroke-dasharray="5 4"/><rect x="218" y="48" width="72" height="44" fill="#d64541"/><rect x="218" y="92" width="72" height="44" fill="#2a9d8f"/><text x="210" y="162" font-size="13" fill="#2b2620">红 ↔ 青绿</text><text x="86" y="105" font-size="13" fill="#2b2620">色相环</text></svg>`,
  explain: "红与青绿、蓝与橙、黄与紫，在色相环上相距 180°，互为补色。并置时视网膜的拮抗通道被同时激发，两色都显得更饱和；混合时则互相抵消成灰。梵高《夜晚的咖啡馆》用红与绿的对撞画出不安——他说想表达「红色与绿色的可怕激情」。",
  question: "盯着红色看 30 秒再看白墙，会看到什么颜色？为什么？",
  answer: "青绿色残像。负责红色的感光细胞疲劳，白光中剩下的青绿信号占上风——补色关系写在视觉系统里。",
  aesthetic: "右边红与青绿等面积并置，张力拉满但有点吵。实用的诀窍是 7:3 甚至 9:1——主色大面积、补色小面积点缀，张力还在，画面先稳住了。"
},
{
  id: "negative-space", subject: "艺术", accent: "#c0392b",
  title: "留白：空也是形",
  essence: "不画的地方，和画了的地方同样在构图。",
  svg: `<svg viewBox="0 0 320 200"><rect x="25" y="18" width="270" height="164" fill="#fdfaf2" stroke="#2b2620" stroke-width="1.5"/><path d="M25 150 Q90 118 150 138 T295 128 L295 182 L25 182 Z" fill="#2b2620" opacity=".82"/><circle cx="248" cy="58" r="17" fill="#b03a2e"/><path d="M52 66 q9 -7 18 0 q9 -7 18 0" stroke="#2b2620" fill="none" stroke-width="1.8"/><text x="42" y="46" font-size="14" fill="#2b2620" font-family="'Noto Serif SC','Songti SC',serif">空山新雨后</text></svg>`,
  explain: "中国画的留白不是没画完：空白是水、是雾、是光、是呼吸。格式塔心理学说，人会自动把图形与背景组织起来——背景（负空间）参与构图，主体才成立。马远「一角」、夏圭「半边」，以少胜多。现代设计同理：间距与边距决定高级感，塞满即廉价。",
  question: "为什么把页面边距加大，内容反而显得更贵、更重要？",
  answer: "留白制造对比与层级：眼睛先落在被空包围的主体上；空也传递「不缺空间」的从容。认知负荷降低，主体更易被加工和记住。",
  aesthetic: "这张图 70% 是空的。试着用手遮住红日——画面立刻塌了。留白不是没有设计，是把设计压到只剩最关键的一笔。"
},
{
  id: "binary", subject: "计算机", accent: "#2a7f7f",
  title: "二进制：两个符号表示一切",
  essence: "只有 0 和 1，但位值让它们能数到无穷。",
  svg: `<svg viewBox="0 0 320 200">${[1,0,1,1,0,1].map((b,i)=>{const x=38+i*42;return `<rect x="${x}" y="52" width="36" height="48" rx="4" fill="${b?"#2a7f7f":"#efe7d6"}" stroke="#2a7f7f" stroke-width="1.5"/><text x="${x+18}" y="84" font-size="24" text-anchor="middle" fill="${b?"#fff":"#2b2620"}" font-family="monospace">${b}</text><text x="${x+18}" y="122" font-size="13" text-anchor="middle" fill="#666">${2**(5-i)}</text>`}).join("")}<text x="92" y="158" font-size="16" fill="#2b2620">101101₂ = 32+8+4+1 = 45</text><text x="118" y="40" font-size="13" fill="#666">位值（2 的幂）</text></svg>`,
  explain: "二进制每位只有 0/1，位值是 2 的幂：32、16、8、4、2、1。101101 就是 32+8+4+1=45。计算机选它不是因为数学优美，而是物理可靠：电路只需区分「通/断」两种状态，抗干扰、易制造。文字、图片、声音最终都被编码成 0/1 的序列——信息论的起点。",
  question: "8 个二进制位（1 字节）能表示多少种不同状态？10 位呢？",
  answer: "2⁸=256 种；2¹⁰=1024 种——这就是 1KB≈1000 的来历。每多一位，容量翻倍。",
  aesthetic: "六个方格、两种状态，节奏感来自重复与变化：1 是实、0 是虚。极简的视觉语言往往就是这样——元素越少，排列的秩序越显眼。"
},
{
  id: "recursion", subject: "计算机", accent: "#2a7f7f",
  title: "递归与分形",
  essence: "用自己的缩小版拼出自己，规则一条、形态无穷。",
  svg: `<svg viewBox="0 0 320 200">${(()=>{let s="";const branch=(x,y,len,ang,d)=>{if(d===0||len<3)return;const x2=x+len*Math.cos(ang),y2=y+len*Math.sin(ang);s+=`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${d>3?"#5d4037":"#4a7c59"}" stroke-width="${(d*0.7).toFixed(1)}" stroke-linecap="round"/>`;branch(x2,y2,len*0.72,ang-0.42,d-1);branch(x2,y2,len*0.72,ang+0.42,d-1)};branch(160,188,52,-Math.PI/2,8);return s})()}<text x="104" y="196" font-size="0"></text></svg>`,
  explain: "这棵树只有一条规则：枝干末端长出两根缩小 0.72 倍的枝，重复 8 层。递归 = 函数调用自己 + 一个终止条件（层数到 0 停）。自然界爱用这招：树枝、血管、河流、雪花都是分形——局部与整体自相似。编程里遍历文件夹、解析嵌套结构，用的也是递归。",
  question: "递归函数缺了终止条件会发生什么？这棵树第 8 层有多少根末梢？",
  answer: "无限调用直至栈溢出（stack overflow）。末梢数每层翻倍：第 8 层 2⁷=128 根。",
  aesthetic: "没有一片叶子被单独画过，美来自规则本身。观察粗细与颜色的渐变：主干褐、末梢绿——用连续变化暗示层级，是数据可视化的基本功。"
},
{
  id: "spacing", subject: "心理学", accent: "#b03a2e",
  title: "遗忘曲线与间隔效应",
  essence: "学完就忘是常态；复习的时机比时长更重要。",
  svg: `<svg viewBox="0 0 320 200"><line x1="42" y1="18" x2="42" y2="162" stroke="#2b2620" stroke-width="1.5"/><line x1="42" y1="162" x2="300" y2="162" stroke="#2b2620" stroke-width="1.5"/><path d="M42 30 Q90 120 300 152" fill="none" stroke="#999" stroke-width="2" stroke-dasharray="5 4"/><path d="M42 30 Q66 92 92 118 L92 34 Q128 96 158 116 L158 36 Q200 92 232 110 L232 38 Q272 84 300 98" fill="none" stroke="#b03a2e" stroke-width="2.5"/><g fill="#b03a2e"><circle cx="92" cy="118" r="4"/><circle cx="158" cy="116" r="4"/><circle cx="232" cy="110" r="4"/></g><g font-size="12" fill="#2b2620"><text x="74" y="180">1天</text><text x="140" y="180">3天</text><text x="214" y="180">7天</text><text x="8" y="34">记忆</text><text x="238" y="88">间隔复习</text><text x="222" y="146" fill="#888">不复习</text></g></svg>`,
  explain: "艾宾浩斯 1885 年发现：学完 1 天忘掉约 70%，之后遗忘变慢（灰色虚线）。但在快忘时复习一次（红点），记忆被拉回高位，且下一次遗忘更慢——间隔拉长到 1 天、3 天、7 天、30 天，记忆趋于牢固。这就是间隔效应：同样的总时间，分散复习远胜集中突击。本站的复习队列正是按这个节奏设计的。",
  question: "考前一夜突击 6 小时，和分 6 天每天 1 小时，哪种一个月后记得更多？为什么？",
  answer: "分 6 天。每次复习都在遗忘边缘重新编码，提取难度适中、记忆痕迹加深；突击时材料还新鲜，几乎没有真正的提取练习。",
  aesthetic: "红色折线每次回升都比上次平缓——图形把「越复习越省力」一眼讲清。好的图表让趋势自己说话，文字只做注脚。"
}
];
