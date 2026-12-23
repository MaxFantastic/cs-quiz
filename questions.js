// 计科导论选择题题库 · 2026
// 数据结构见 data/questions.json；答案索引已按选项轮换平衡。
window.LECTURES = [
  {
    "code": "L1",
    "nr": 1,
    "title": "计算机是什么",
    "short": "计算机是什么",
    "en": "What is Computer",
    "color": "#2F5D8A",
    "desc": "CS、冯·诺依曼、数据与信息"
  },
  {
    "code": "L2",
    "nr": 2,
    "title": "计算机如何工作",
    "short": "计算机如何工作",
    "en": "How Computer Works",
    "color": "#2E6E9E",
    "desc": "加法器、编程语言、软件与 OS 案例"
  },
  {
    "code": "L3",
    "nr": 3,
    "title": "数据结构",
    "short": "数据结构",
    "en": "Data Structure",
    "color": "#2C7A78",
    "desc": "逻辑结构、存储结构与生活实例"
  },
  {
    "code": "L4",
    "nr": 4,
    "title": "算法",
    "short": "算法",
    "en": "Algorithm",
    "desc": "正确性证明、复杂度与插入排序",
    "color": "#3B6798"
  },
  {
    "code": "L5",
    "nr": 5,
    "title": "计算思维",
    "short": "计算思维",
    "en": "Computational Thinking",
    "color": "#575CA6",
    "desc": "图灵机、P vs NP 与计算思维"
  },
  {
    "code": "L6",
    "nr": 6,
    "title": "操作系统",
    "short": "操作系统",
    "en": "Operating Systems",
    "color": "#4568A8",
    "desc": "OS 角色、中断、系统调用与结构"
  },
  {
    "code": "L7",
    "nr": 7,
    "title": "云计算",
    "short": "云计算",
    "en": "Cloud Computing",
    "color": "#B8672C",
    "desc": "网络/OSI、云服务与 Docker"
  },
  {
    "code": "L8",
    "nr": 8,
    "title": "大数据",
    "short": "大数据",
    "en": "Big Data",
    "color": "#A95536",
    "desc": "Monty Hall、4V/5V、MapReduce 与 GFT"
  },
  {
    "code": "L9",
    "nr": 9,
    "title": "机器学习与 AI",
    "short": "机器学习与 AI",
    "en": "ML & AI",
    "color": "#754B96",
    "desc": "AI/ML/DL 层级、四类定义与理性智能体"
  },
  {
    "code": "L10",
    "nr": 10,
    "title": "计算之美",
    "short": "计算之美",
    "en": "Beauty of Computing",
    "color": "#963D70",
    "desc": "LLM、Transformer、RAG 与计算应用"
  },
  {
    "code": "L11",
    "nr": 11,
    "title": "如何学习 CS",
    "short": "如何学习 CS",
    "en": "How to Learn CS",
    "color": "#347454",
    "desc": "CC2020、能力模型与 Bloom 六层"
  },
  {
    "code": "综合",
    "nr": 12,
    "title": "跨讲综合",
    "short": "跨讲综合",
    "en": "Big Picture",
    "color": "#3E4C59",
    "desc": "跨讲对比、补码、P/NP 与 AI 爆发"
  }
];

window.QUESTION_BANK = [
  {
    "id": "L1-01",
    "lecture": "L1",
    "topic": "CS 与计算",
    "difficulty": "基础",
    "question": "按照课件引用的 CC2020 定义，下列哪一项最准确地描述了 computing？",
    "options": [
      "一种目标导向的活动，需要、受益于或关联于计算机的创造与使用",
      "只研究计算机硬件电路设计与制造的技术",
      "仅指使用编程语言编写程序的过程",
      "只研究数字与算术运算的数学分支"
    ],
    "answer": 0,
    "explanation": "CC2020 将 computing 定义为 “a goal-oriented activity requiring, benefiting from, or associated with the creation and use of computers”。CS 则是用计算机解决现实世界目标问题的科学。",
    "source": "L1·02"
  },
  {
    "id": "L1-02",
    "lecture": "L1",
    "topic": "计算机的特性",
    "difficulty": "基础",
    "question": "除“自动、能做极快计算”之外，课件强调计算机还必须具备哪三项关键特性？",
    "options": [
      "Portable、Visualized、Open-source",
      "Networked、Wireless、Touchable",
      "Cheap、Compact、User-friendly",
      "Programmable、Memorable、Configurable"
    ],
    "answer": 3,
    "explanation": "计算机是自动且能做极快计算的机器，同时要 programmable（可编程）、memorable（可存储/记忆）、configurable（可配置）。",
    "source": "L1·08"
  },
  {
    "id": "L1-03",
    "lecture": "L1",
    "topic": "冯·诺依曼结构",
    "difficulty": "基础",
    "question": "从微观结构看，课件给出的 Von Neumann Architecture 由哪三部分组成？",
    "options": [
      "CPU + GPU + Monitor",
      "OS + Application + User",
      "Input + Output + Cache",
      "CPU + Memory + I/O"
    ],
    "answer": 3,
    "explanation": "冯·诺依曼结构可概括为 CPU + Memory + I/O；程序与数据都放在存储器中，由 CPU 逐条取指执行，并通过 I/O 与外界交互。",
    "source": "L1·10"
  },
  {
    "id": "L1-04",
    "lecture": "L1",
    "topic": "数据与信息",
    "difficulty": "基础",
    "question": "同一串比特 00110001 既可以表示十进制整数 49，也可以表示字符 ‘1’、颜色值或纯比特。这最能说明什么？",
    "options": [
      "比特本身没有物理意义，所以计算机无法处理信息",
      "I/O 设备决定比特串的唯一含义，软件不起作用",
      "给数据赋予含义（encoding）后，数据才成为对人有意义的信息",
      "二进制只能表示整数，不能表示字符或颜色"
    ],
    "answer": 2,
    "explanation": "数据是符号表示；通过赋予含义（encoding），并结合 I/O 设备与软件渲染，数据才成为信息。同样的比特串可以有不同解释。",
    "source": "L1·12"
  },
  {
    "id": "L1-05",
    "lecture": "L1",
    "topic": "计算机的定义",
    "difficulty": "易错",
    "question": "计算器也能极快做算术运算，但课件不把它视为完整意义上的通用计算机，最主要的原因是什么？",
    "options": [
      "它没有输入设备",
      "它通常缺少通用可编程、可存储与可配置的能力，不能按程序自动执行任意任务",
      "它不能显示十进制数字",
      "它不使用任何电子电路"
    ],
    "answer": 1,
    "explanation": "判断“是不是计算机”不能只看计算速度，还要看 programmable、memorable、configurable：能否存储并执行任意程序、按输入改变行为。",
    "source": "L1·05–08"
  },
  {
    "id": "L1-06",
    "lecture": "L1",
    "topic": "布尔代数与数字电路",
    "difficulty": "基础",
    "question": "关于计算的理论保证与物理实现，下列哪一项对应正确？",
    "options": [
      "NAND 门只能实现 NOT，不能实现 AND 或 OR",
      "晶体管发明后，布尔代数不再用于计算机设计",
      "Boolean algebra 是理论保证；digital circuit 是物理实现；NAND 可组合出各种逻辑",
      "Boolean algebra 是物理实现；digital circuit 是理论保证；NAND 只能做加法"
    ],
    "answer": 2,
    "explanation": "Boolean algebra 提供理论保证，组合 NAND 门可以完成一切逻辑；数字电路（晶体管、门电路、VLSI）是物理实现。",
    "source": "L1·13–14"
  },
  {
    "id": "L1-07",
    "lecture": "L1",
    "topic": "摩尔定律",
    "difficulty": "基础",
    "question": "课件中 Moore’s Law 的核心表述是什么？",
    "options": [
      "晶体管的尺寸每两年增大一倍",
      "CPU 的处理能力大约每两年翻一倍",
      "CPU 的处理能力大约每十年翻一倍",
      "单位时间生产的计算机数量每两年减半"
    ],
    "answer": 1,
    "explanation": "课件表述为：Moore’s Law states that CPU processing power will double approximately every two years；图中晶体管数量从 4004 的约 2,300 个增长到 Pentium 4 的约 1 亿个。",
    "source": "L1·15"
  },
  {
    "id": "L1-08",
    "lecture": "L1",
    "topic": "一维随机游走",
    "difficulty": "进阶",
    "question": "一维随机游走中，每一步以相同概率向上或向下走 1 步，共走 N 步。当 N 很大时，下列描述正确的是？",
    "options": [
      "平均绝对距离约按 N 线性增长",
      "平均绝对距离约按 N² 增长",
      "位移的期望为 0，但平均绝对距离约按 √N 增长",
      "位移的期望和平均绝对距离都恒为 0"
    ],
    "answer": 2,
    "explanation": "位移期望 E[S_N]=0；但平均绝对距离不等于 0，课件给出精确式 E|S_n| = n/2^(n−1)·C(n−1,⌊n/2⌋)，渐近约为 √(2n/π)，即 O(√n) 增长。",
    "source": "L1·20–22"
  },
  {
    "id": "L1-09",
    "lecture": "L1",
    "topic": "图灵机",
    "difficulty": "基础",
    "question": "在“为什么要引入 Turing machine”这一问题下，下列哪项最符合课件观点？",
    "options": [
      "TM 提供统一的参考模型；TM 能做的称为 computing，计算机应 TM-compatible",
      "TM 是第一种商用的 CPU 芯片型号",
      "TM 只用于描述操作系统中的进程调度",
      "TM 是一种高级编程语言，编译器把 TM 翻译成机器码"
    ],
    "answer": 0,
    "explanation": "图灵机为各种不同的计算提供统一参考模型；在 TM 上得出的结论可推广到所有计算机；所谓 computer 应该 TM-compatible。",
    "source": "L1·24"
  },
  {
    "id": "L1-10",
    "lecture": "L1",
    "topic": "计算机分类",
    "difficulty": "基础",
    "question": "关于计算机的分类，下列哪一项是正确的？",
    "options": [
      "智能手机不是计算机，因为它没有键盘",
      "服务器、PC、笔记本等属于按规模分类；通用计算机与专用计算机属于按用途分类",
      "PC 属于专用计算机，因为没有安装通用操作系统",
      "通用计算机与专用计算机是按体积大小划分的"
    ],
    "answer": 1,
    "explanation": "课件给出两种维度：size-oriented（服务器、PC、笔记本、智能手机等）与 purpose-oriented（general purpose vs specific purpose）。",
    "source": "L1·18"
  },
  {
    "id": "L2-01",
    "lecture": "L2",
    "topic": "半加器",
    "difficulty": "基础",
    "question": "关于 1-bit half adder（半加器），下列描述正确的是？",
    "options": [
      "只有 1 个输入和 1 个输出，真值表共 2 行",
      "有 2 个输入位，但产生 3 个输出位，真值表共 8 行",
      "有 2 个输入位 A、B，产生 2 个输出位（和与进位），真值表共 4 行",
      "有 3 个输入位（含低位进位），产生 2 个输出位，真值表共 8 行"
    ],
    "answer": 2,
    "explanation": "半加器不考虑低位进位：输入 A、B 两位，输出 Sum、Carry 两位，故有 2²=4 行；全加器才含 Cin，3 输入、2 输出、8 行。",
    "source": "L2·05"
  },
  {
    "id": "L2-02",
    "lecture": "L2",
    "topic": "全加器",
    "difficulty": "基础",
    "question": "1-bit full adder（全加器）的输入、输出和真值表行数分别是什么？",
    "options": [
      "3 个输入（A、B、Cin），2 个输出（Sum、Cout），8 行",
      "2 个输入（A、B），2 个输出（Sum、Carry），4 行",
      "3 个输入，3 个输出（Sum、Cout、Borrow），8 行",
      "4 个输入，2 个输出，16 行"
    ],
    "answer": 0,
    "explanation": "全加器多了一个来自低位的进位 Cin：3 个二进制输入对应 2³=8 行，输出是当前位的和 Sum 与向高位的进位 Cout。",
    "source": "L2·05"
  },
  {
    "id": "L2-03",
    "lecture": "L2",
    "topic": "N 位加法器",
    "difficulty": "基础",
    "question": "关于 N-bit adder，下列哪种说法最符合课件？",
    "options": [
      "把 N 个 full adder 级联，低位的进位输出接到高位的进位输入",
      "把 N 个 half adder 并联，彼此之间不传递进位",
      "它只能做逻辑与运算，不能做算术加法",
      "N 位加法器内部使用十进制表示法"
    ],
    "answer": 0,
    "explanation": "CPU 擅长快速重复最简单的单位运算；N 位加法器由 N 个全加器级联，低位 Cout 连到高位 Cin，逐位完成加法。",
    "source": "L2·06"
  },
  {
    "id": "L2-04",
    "lecture": "L2",
    "topic": "CISC 与 RISC",
    "difficulty": "基础",
    "question": "根据课件对 CISC 与 RISC 的描述，下列对应正确的是？",
    "options": [
      "CISC 与 RISC 都只能做整数加法",
      "CISC 代表 ARM，RISC 代表 Intel",
      "CISC 按需要扩展复杂操作（如 Intel）；RISC 保留最少操作（如 ARM）",
      "CISC 只保留最少操作（如 ARM）；RISC 扩展复杂操作（如 Intel）"
    ],
    "answer": 2,
    "explanation": "课件把 CISC 与 Intel 关联（extend complex operations as need），把 RISC 与 ARM 关联（keep minimum such operations）。",
    "source": "L2·07"
  },
  {
    "id": "L2-05",
    "lecture": "L2",
    "topic": "编程与编译",
    "difficulty": "基础",
    "question": "关于程序、语言层次与编译器，下列哪一项是正确的？",
    "options": [
      "程序是指令序列；compiler 把机器码转换为高级语言",
      "汇编语言是最高层、最接近人类思维的语言",
      "机器语言比 Python 更面向人，因此更容易编写",
      "程序是指令序列；compiler 把高级语言转换为低级语言"
    ],
    "answer": 3,
    "explanation": "Program 是 a sequence of instructions；Compiler 将 high-level language 转换为 low-level language。语言层次从低到高为机器语言、汇编、面向人的高级语言。",
    "source": "L2·08–09"
  },
  {
    "id": "L2-06",
    "lecture": "L2",
    "topic": "存储程序思想",
    "difficulty": "易错",
    "question": "“程序本身也是特殊的数据”这一存储程序思想，最直接的含义是什么？",
    "options": [
      "CPU 每次执行程序时都必须先重新编译操作系统",
      "程序和数据一样存放在存储器中，CPU 从内存逐条取指令并执行",
      "程序必须写死在只读硬件电路中，无法修改",
      "程序只能存放在磁盘，不能加载到内存"
    ],
    "answer": 1,
    "explanation": "程序本身作为特殊数据存放在普通数据所在的存储器中；CPU 一条一条地从内存加载并执行指令，这是可编程通用计算机的关键。",
    "source": "L2·10"
  },
  {
    "id": "L2-07",
    "lecture": "L2",
    "topic": "软件的定义",
    "difficulty": "基础",
    "question": "课件把 Software 概括为哪些部分的组合？",
    "options": [
      "Program + Compiler + BIOS + CPU",
      "Algorithm + Database + Network + Hardware",
      "Program + Algorithm + Protocol + Document + Data（运行时）",
      "CPU + Memory + I/O + OS"
    ],
    "answer": 2,
    "explanation": "课件明确给出：Software = Program + Algorithm + Protocol + Document + Data (when running)。",
    "source": "L2·16"
  },
  {
    "id": "L2-08",
    "lecture": "L2",
    "topic": "软件分类",
    "difficulty": "基础",
    "question": "下列哪一项属于系统软件（system software）？",
    "options": [
      "视频游戏",
      "文字处理软件",
      "浏览器网页应用",
      "操作系统（Operating System）"
    ],
    "answer": 3,
    "explanation": "系统软件面向开发者/系统，包括 OS、开发工具/平台环境、实用工具 utilities、第三方库；文字处理、游戏等面向终端用户，属于应用软件。",
    "source": "L2·21–22"
  },
  {
    "id": "L2-09",
    "lecture": "L2",
    "topic": "算法特征",
    "difficulty": "易错",
    "question": "在算法的重要特征中，下列哪一项不属于课件列出的五项特征？",
    "options": [
      "Compilability（可编译性）",
      "Finiteness（有限性）",
      "Definiteness（确定性）",
      "Effectiveness（有效性）"
    ],
    "answer": 0,
    "explanation": "五项特征是 Input、Output、Finiteness、Definiteness、Effectiveness；“可编译性”不是算法本身必须满足的特征。",
    "source": "L2·18"
  },
  {
    "id": "L2-10",
    "lecture": "L2",
    "topic": "Android 与 HarmonyOS",
    "difficulty": "易错",
    "question": "关于 Android 与 HarmonyOS（HOS）的对比，下列哪一项是正确的？",
    "options": [
      "Android 完全闭源，AOSP 是 Google 的私有代码库",
      "Android 包含 AOSP 与 GMS，其中 GMS 并非开源；HOS 采用 AOSP + LiteOS + HMS，LiteOS 部分体现微内核架构",
      "GMS 是开源项目，Google 无权限制厂商使用",
      "HarmonyOS 可以直接运行所有依赖 GMS 的应用"
    ],
    "answer": 1,
    "explanation": "AOSP 开源，GMS 不是开源且 Google 有权限制；HOS 为 AOSP + LiteOS + HMS，既保留 AOSP 兼容，又不能运行 GMS-based apps；LiteOS 部分是微内核/分布式亮点。",
    "source": "L2·23–26"
  },
  {
    "id": "L2-11",
    "lecture": "L2",
    "topic": "补码减法",
    "difficulty": "进阶",
    "question": "使用 4 位 full adder、不能改硬件，要用补码计算 5 − 3（5=0101，3=0011），下列哪种操作正确？",
    "options": [
      "直接相加：0101 + 0011，得到 1000",
      "把 3 取反但不加 1：0101 + 1100，得到 0001",
      "把 5 取反后加 3：1010 + 0011，得到 1101",
      "把 3 取反得 1100，并令初始 Cin=1：0101 + 1100 + 1，丢弃最高进位后得到 0010"
    ],
    "answer": 3,
    "explanation": "补码减法 A−B = A + (~B + 1)：~0011=1100，Cin=1 充当 +1；0101+1100+1=1 0010，丢弃进位得 0010=2。",
    "source": "L2·30（HW2 延伸）"
  },
  {
    "id": "L3-01",
    "lecture": "L3",
    "topic": "数据结构定义",
    "difficulty": "基础",
    "question": "课件把“数据结构”概括为哪三部分的组合？",
    "options": [
      "数据元素 + 元素关系 + 操作方法",
      "CPU + 内存 + 输入输出",
      "程序 + 算法 + 协议",
      "数据 + 网络 + 数据库"
    ],
    "answer": 0,
    "explanation": "数据结构是计算机中存储、组织数据的方式，是带关系的数据元素集合；课件常概括为“数据元素 + 元素关系 + 操作方法”，重点关注组织方式而非数据本身。",
    "source": "L3·10"
  },
  {
    "id": "L3-02",
    "lecture": "L3",
    "topic": "逻辑结构",
    "difficulty": "基础",
    "question": "关于逻辑结构 Logical Structure，下列说法正确的是？",
    "options": [
      "它必须依赖内存地址是否连续才能确定",
      "它等价于哈希表的桶数组布局",
      "它只研究一个数据元素的二进制位数",
      "它描述数据元素之间的内在关系，独立于计算机与具体存储方式，可写成 (D, R)"
    ],
    "answer": 3,
    "explanation": "逻辑结构是从具体问题中抽象出的数学模型，独立于计算机；D 是数据元素的有限集合，R 是 D 上关系的有限集合。",
    "source": "L3·22–24"
  },
  {
    "id": "L3-03",
    "lecture": "L3",
    "topic": "四种逻辑结构",
    "difficulty": "基础",
    "question": "下列四种逻辑结构与其元素关系特征配对正确的是？",
    "options": [
      "线性结构—松散；树形结构—多对多；图状结构—一对多；集合—一对一",
      "线性结构—一对一；树形结构—一对多；图状结构—多对多；集合—松散",
      "线性结构—一对多；树形结构—一对一；图状结构—松散；集合—多对多",
      "线性结构—多对多；树形结构—一对多；图状结构—一对一；集合—一对一"
    ],
    "answer": 1,
    "explanation": "课件用关系数量概括四类逻辑结构：线性 1:1，树形 1:n，图状 m:n，集合元素松散地同属一个集合。",
    "source": "L3·22–23"
  },
  {
    "id": "L3-04",
    "lecture": "L3",
    "topic": "栈与队列",
    "difficulty": "基础",
    "question": "超市排队结账与自助餐厅叠放餐盘，分别最典型地对应哪种数据结构？",
    "options": [
      "栈（LIFO）与队列（FIFO）",
      "树与图",
      "哈希表与索引表",
      "队列（FIFO）与栈（LIFO）"
    ],
    "answer": 3,
    "explanation": "排队结账：先到先服务、队尾插入队头删除，是队列 FIFO；叠放餐盘：从最上面取放，是栈 LIFO。",
    "source": "L3·15–16"
  },
  {
    "id": "L3-05",
    "lecture": "L3",
    "topic": "树的实例",
    "difficulty": "基础",
    "question": "图书馆按“计算机类 → 程序设计类 → Python 类 → 具体书”逐层分类查找，这种组织方式最典型地属于哪种逻辑结构？",
    "options": [
      "树形结构（Tree）",
      "队列（Queue）",
      "集合（Set）",
      "线性表（Linear List）"
    ],
    "answer": 0,
    "explanation": "按总类到子类逐层细分，是一对多的分层组织，属于树形结构；分层分类便于查找、插入、删除。",
    "source": "L3·17"
  },
  {
    "id": "L3-06",
    "lecture": "L3",
    "topic": "图的实例",
    "difficulty": "基础",
    "question": "地图导航中每个地点是顶点、道路是边、距离或时间为权值；求最快到达与规划连通所有区域的最小总造价，分别对应什么典型问题？",
    "options": [
      "进程同步问题与分页置换问题",
      "最短路径问题与最小生成树问题",
      "队列调度问题与栈回退问题",
      "哈希冲突问题与顺序查找问题"
    ],
    "answer": 1,
    "explanation": "城市导航是带权图，最快到达对应最短路径；连通所有区域并使总造价最小对应最小生成树。",
    "source": "L3·18–20"
  },
  {
    "id": "L3-07",
    "lecture": "L3",
    "topic": "顺序存储",
    "difficulty": "基础",
    "question": "关于顺序存储结构（contiguous implementation），下列说法正确的是？",
    "options": [
      "用一组连续的存储空间依次存放元素，逻辑相邻关系由物理位置相邻来表示",
      "结点单独分配，逻辑关系必须靠指针域表示",
      "每个元素后面都附加一个索引表",
      "元素位置完全由关键字经哈希函数决定"
    ],
    "answer": 0,
    "explanation": "顺序存储把元素放在连续空间里，<x,y> 的逻辑相邻直接由物理相邻体现；链式存储才用指针域。",
    "source": "L3·32"
  },
  {
    "id": "L3-08",
    "lecture": "L3",
    "topic": "链式存储",
    "difficulty": "基础",
    "question": "在链式存储结构（linked implementation）中，下列说法正确的是？",
    "options": [
      "它不需要存储任何地址信息，因此比顺序存储更省空间",
      "它只能表示集合，不能表示线性关系",
      "结点由值域和指针域组成，结点内存可不连续，逻辑关系由指针域指示",
      "所有结点必须存放在一段连续内存中，否则无法访问"
    ],
    "answer": 2,
    "explanation": "链式存储中结点 = 元素值 + 指针域；每个结点单独分配，内存不要求连续；通过 head 与指针链接每个结点。",
    "source": "L3·33–34"
  },
  {
    "id": "L3-09",
    "lecture": "L3",
    "topic": "索引与哈希存储",
    "difficulty": "易错",
    "question": "关于索引存储与哈希存储，下列哪一项描述正确？",
    "options": [
      "索引存储中块内必须严格有序，因此不需要索引表",
      "哈希存储把元素按关键字从小到大连续排列，查找只能顺序扫描",
      "哈希存储只适用于树形结构，不能用于集合查找",
      "索引存储用顺序主表加索引表，块间有序、块内可无序；哈希存储由关键字值决定元素位置"
    ],
    "answer": 3,
    "explanation": "索引表记录各块最大关键字与起始地址，块间有序、块内可无序；哈希表由 key 通过 hash 直接定位，适合集合快速查找，字典/集合底层常用。",
    "source": "L3·35–36"
  },
  {
    "id": "L3-10",
    "lecture": "L3",
    "topic": "存储结构选择",
    "difficulty": "易错",
    "question": "关于逻辑结构与存储结构的关系，下列哪一项最符合课件？",
    "options": [
      "顺序存储在任何场景下都优于链式存储",
      "存储结构只决定数据元素的类型，与元素间关系无关",
      "同一逻辑结构可采用不同存储方案；选择时需权衡空间性能、常用操作时间与实现简便性",
      "一种逻辑结构只能对应唯一一种存储结构"
    ],
    "answer": 2,
    "explanation": "逻辑结构独立于计算机，同一逻辑结构可用顺序、链式等不同方案；实际要结合空间、常用操作时间和算法简便性选择，且常组合使用。",
    "source": "L3·37"
  },
  {
    "id": "L4-01",
    "lecture": "L4",
    "topic": "计算问题",
    "difficulty": "基础",
    "question": "课件把 Computational Problem 定义为哪三部分？",
    "options": [
      "Input set、Output set、输入与合法输出之间的关系",
      "CPU、Memory、I/O",
      "程序、编译器、操作系统",
      "数据、索引、哈希函数"
    ],
    "answer": 0,
    "explanation": "计算问题由输入集合、输出集合以及输入到合法输出的关系定义；常用 predicate（谓词）检验某个输出是否合法。",
    "source": "L4·03"
  },
  {
    "id": "L4-02",
    "lecture": "L4",
    "topic": "算法定义",
    "difficulty": "基础",
    "question": "为什么课件强调算法是“函数”，而不仅仅是一种“关系”？",
    "options": [
      "因为函数比关系运行得更快",
      "因为算法不需要输出，只需要输入",
      "因为算法必须把每个输入映射到恰好一个确定的输出，且对合法输入始终正确",
      "因为算法只能用数学公式表示，不能写成程序"
    ],
    "answer": 2,
    "explanation": "算法是 function 而非一般 relation：每个输入对应唯一输出；还要求有限步、适用于所有输入规模、始终产生正确结果。",
    "source": "L4·04"
  },
  {
    "id": "L4-03",
    "lecture": "L4",
    "topic": "正确性证明",
    "difficulty": "基础",
    "question": "为证明“生日问题”算法对任意学生人数都正确，课件使用了哪种证明方法？",
    "options": [
      "反证法：假设算法错误后推出 1=0",
      "穷举法：对所有班级逐一运行程序",
      "蒙特卡洛模拟：跑多次随机实验取平均",
      "数学归纳法：Base case → Inductive hypothesis → Inductive step → Conclusion"
    ],
    "answer": 3,
    "explanation": "课件用数学归纳法：验证 k=0；假设处理 k 人后命题成立；考察第 k+1 人；最后得出对所有 n≥0 正确。",
    "source": "L4·09–13"
  },
  {
    "id": "L4-04",
    "lecture": "L4",
    "topic": "归纳步骤",
    "difficulty": "易错",
    "question": "生日问题算法的归纳步骤中，若第 k+1 个学生的生日“不在”记录中，接下来发生什么？",
    "options": [
      "算法必须重新从第 1 个学生开始询问",
      "把生日加入记录；此时仍无重复，归纳假设继续成立",
      "立刻返回 match found",
      "删除记录中所有已有生日，再返回 no match"
    ],
    "answer": 1,
    "explanation": "若生日已在记录中则发现匹配并返回 yes；若不在则加入记录，记录仍只含唯一生日，因此假设对 k+1 仍成立。",
    "source": "L4·12"
  },
  {
    "id": "L4-05",
    "lecture": "L4",
    "topic": "效率分析动机",
    "difficulty": "基础",
    "question": "为什么不直接通过给程序计时来比较算法效率？",
    "options": [
      "实际运行时间依赖数据集大小、硬件速度等；应改为统计基本操作次数，做与硬件无关的分析",
      "因为任何程序都无法被测量运行时间",
      "因为时间复杂度只看代码行数，和输入无关",
      "因为编译器会保证所有算法运行时间相同"
    ],
    "answer": 0,
    "explanation": "实际耗时受数据规模、硬件、实现细节影响；课件采用 Word RAM 模型，把算术、比较、内存读写等基本操作按单位时间计数。",
    "source": "L4·18–21"
  },
  {
    "id": "L4-06",
    "lecture": "L4",
    "topic": "Word RAM 模型",
    "difficulty": "基础",
    "question": "关于 Word RAM 模型，下列哪项假设是正确的？",
    "options": [
      "CPU 每处理 1 bit 都要花费与内存大小成正比的时间",
      "内存按 TB 而不是字节寻址",
      "比较操作耗时 O(n)，算术操作耗时 O(1)",
      "CPU 对固定大小的 word 操作；算术、比较、内存读/写均视为常数时间"
    ],
    "answer": 3,
    "explanation": "Word RAM 中 CPU 操作固定大小 word；算术、比较、内存读/写均计为常数时间；内存按字节（8 bits）寻址，如 64-bit CPU 一次处理 64 bits。",
    "source": "L4·19"
  },
  {
    "id": "L4-07",
    "lecture": "L4",
    "topic": "输入规模",
    "difficulty": "基础",
    "question": "关于输入规模 n 的取法，下列对应正确的是？",
    "options": [
      "图：n=|V|；字符串：n=不同的字符种类数",
      "N×N 数组：n=N²；图：n=|V|+|E|；字符串：字符个数",
      "N×N 数组：n=N；图：n=|V|×|E|；字符串：n=字节数×8",
      "任何输入都统一取 n=1024"
    ],
    "answer": 1,
    "explanation": "课件例子：N×N 数组规模是 N²；图的规模是顶点数+边数 |V|+|E|；字符串规模是字符数（不是种类数）。",
    "source": "L4·22"
  },
  {
    "id": "L4-08",
    "lecture": "L4",
    "topic": "插入排序",
    "difficulty": "易错",
    "question": "关于 INSERTION-SORT 的最好与最坏情况，下列哪项正确？",
    "options": [
      "无论输入是否有序，时间复杂度都恒为 O(n log n)",
      "最好情况发生在逆序输入，因为每次都要移动元素",
      "已排序时内层 while 不执行，T(n)=an+b=O(n)；逆序时比较次数最大，T(n)=an²+bn+c=O(n²)",
      "已排序时 O(n²)；逆序时 O(n)"
    ],
    "answer": 2,
    "explanation": "最好情况数组已排序，内层 while 不进入，运行时间为线性 an+b；最坏情况逆序，Σ_{j=2..n}(j−1)=n(n−1)/2 次比较，为二次。",
    "source": "L4·25–27"
  },
  {
    "id": "L4-09",
    "lecture": "L4",
    "topic": "渐近记号",
    "difficulty": "基础",
    "question": "下列哪一项是 f(n)=Θ(g(n)) 的严格定义？",
    "options": [
      "存在 c1>0、c2>0、n0>0，使对所有 n≥n0 有 0 ≤ c1·g(n) ≤ f(n) ≤ c2·g(n)",
      "存在 c>0、n0>0，使对所有 n≥n0 有 0 ≤ f(n) ≤ c·g(n)",
      "存在 c>0、n0>0，使对所有 n≥n0 有 0 ≤ c·g(n) ≤ f(n)",
      "对任意 c>0，都有 f(n)=c·g(n)"
    ],
    "answer": 0,
    "explanation": "Θ 是紧界：f 被 g 的常数倍从上下同时夹住，等价于同时满足 f=O(g) 与 f=Ω(g)；第二个选项是 Big-O，第三个是 Big-Omega。",
    "source": "L4·30–32"
  },
  {
    "id": "L4-10",
    "lecture": "L4",
    "topic": "空间复杂度",
    "difficulty": "易错",
    "question": "关于空间复杂度，下列哪项符合课件定义与例子？",
    "options": [
      "空间复杂度只统计源代码文件的字节数",
      "只衡量算法执行时的辅助空间，不包含输入本身；max 算法为 O(1)，递归 fib 因调用栈为 O(n)",
      "空间复杂度必须把输入数组本身占用的空间算进去",
      "递归 fib 的空间复杂度是 O(1)，因为没有创建数组"
    ],
    "answer": 1,
    "explanation": "空间复杂度衡量 temporary/auxiliary storage，不含输入参数；maxe 只需固定个变量 O(1)，递归 fib 每层保存返回地址与局部变量，调用栈深度为 O(n)。",
    "source": "L4·34–36"
  },
  {
    "id": "L4-11",
    "lecture": "L4",
    "topic": "增长率",
    "difficulty": "进阶",
    "question": "考虑 T(n)=n⁴+10000，下列哪种说法最准确？",
    "options": [
      "渐近分析认为 T(n)=O(1)，因为后面没有 n 项",
      "必须保留 10000，写成 T(n)=n⁴+10000 才能比较增长阶",
      "n 很大时由最高阶项 n⁴ 主导；但 n 较小时常数 10000 仍可能重要",
      "因为常数 10000 大于 4，所以任何 n 下 T(n) 都是常数阶"
    ],
    "answer": 2,
    "explanation": "数量级由最高次项决定，取 g(n)=n⁴ 并忽略常数；但渐近结论针对 n→∞，小 n 时常数/低阶项仍可能影响实际表现。",
    "source": "L4·28"
  },
  {
    "id": "L5-01",
    "lecture": "L5",
    "topic": "图灵机动机",
    "difficulty": "基础",
    "question": "课件认为为什么需要 Turing machine？",
    "options": [
      "因为图灵机可以自动修复硬件故障",
      "为各种不同的计算机提供统一参考模型，使在其上得到的结论可推广到所有计算机",
      "因为它是第一台实际制造出来的电子计算机",
      "因为只有图灵机才能运行 Python 程序"
    ],
    "answer": 1,
    "explanation": "若结论依赖某台具体计算机，就难以推广；TM 是统一参考模型，从 TM 得出的分析结论适用于所有计算机。",
    "source": "L5·05"
  },
  {
    "id": "L5-02",
    "lecture": "L5",
    "topic": "图灵机形式定义",
    "difficulty": "基础",
    "question": "在图灵机四元组 T=(Q, Σ, s, δ) 中，下列说明正确的是？",
    "options": [
      "Q 是无限纸带，Σ 是状态集合，s 是停机状态，δ 是输出函数",
      "Q 是输入长度，Σ 是内存大小，s 是速度，δ 是编译规则",
      "δ 只决定读符号，不决定写符号、移动方向和新状态",
      "Q 是有限状态集合，Σ 是有限符号集合，s 是初始状态，δ 是转移函数 Q×Σ → Σ×{L,R}×Q"
    ],
    "answer": 3,
    "explanation": "Q 有限状态；Σ 有限符号；s∈Q 初始状态；δ 决定读当前状态与符号后，写入什么符号、向左还是向右移动、进入哪个新状态。",
    "source": "L5·06"
  },
  {
    "id": "L5-03",
    "lecture": "L5",
    "topic": "图灵机加法例",
    "difficulty": "进阶",
    "question": "在加法图灵机 TAdd 的一元表示中，数字 3 和数字 0 分别如何表示？",
    "options": [
      "3 用二进制 11 表示；0 用空串表示；加数之间用 # 分隔",
      "3 用 4 个 0 表示；0 用单个 1 表示；加数之间用 1 分隔",
      "3 用 4 个连续的 1 表示；0 用单个 1 表示；两个加数之间用 0 分隔",
      "3 用 3 个 1 表示；0 用单个 0 表示；加数之间用 1 分隔"
    ],
    "answer": 2,
    "explanation": "课件规定数字 n 用 n+1 个 ‘1’ 的块表示：0 是单个 1，3 是四个 1；两个加数之间用 0 分隔，以便图灵机通过状态移动实现加法。",
    "source": "L5·07"
  },
  {
    "id": "L5-04",
    "lecture": "L5",
    "topic": "computing 的第三定义",
    "difficulty": "基础",
    "question": "课件中的“第三种 computing 定义”（客观参考模型视角）是什么？",
    "options": [
      "只有带 GPU 的计算机所做的操作才叫 computing",
      "What TM can do is called computing；无限纸带体现 programmable 与 general-purpose",
      "只有能在 1 秒内算完的才叫 computing",
      "computing 就是使用图形用户界面操作软件"
    ],
    "answer": 1,
    "explanation": "第三种定义面向客观参考模型：TM 能做的叫 computing；无限纸带意味着程序可以不断扩展、通用可编程。",
    "source": "L5·28–29"
  },
  {
    "id": "L5-05",
    "lecture": "L5",
    "topic": "可判定问题",
    "difficulty": "基础",
    "question": "在决策问题（decision problems）的讨论中，一个问题是 undecidable 的含义是什么？",
    "options": [
      "它属于 NP 但不属于 P",
      "它的解无法被验证，但一定可在指数时间求解",
      "不存在图灵机能解决它",
      "它可以在多项式时间内被 DTM 解决"
    ],
    "answer": 2,
    "explanation": "decision problems 先分 decidable / undecidable：decidable 是 TM 可解；undecidable 是 TM 也不能解决。之后再讨论可判定问题需要多长时间，才进入 P/NP。",
    "source": "L5·34"
  },
  {
    "id": "L5-06",
    "lecture": "L5",
    "topic": "P 与 NP",
    "difficulty": "基础",
    "question": "根据课件，下列对 P 与 NP 的表述哪一项正确？",
    "options": [
      "P：deterministic TM 能在多项式时间解决；NP：non-deterministic TM 能在多项式时间解决，等价于解可在 P 时间内验证",
      "P：non-deterministic TM 多项式时间；NP：deterministic TM 多项式时间",
      "P 类问题都不能被验证，NP 类问题都能被快速求解",
      "NP 表示“Not Polynomial”，即所有不能在多项式时间解决的问题"
    ],
    "answer": 0,
    "explanation": "P 是 DTM 多项式时间可解；NP 是 NDTM 多项式时间可解，也等价于给定候选解后可在多项式时间验证；P⊆NP，是否相等未知。",
    "source": "L5·35–36"
  },
  {
    "id": "L5-07",
    "lecture": "L5",
    "topic": "NP 家族",
    "difficulty": "易错",
    "question": "关于 NP-hard 与 NP-complete，下列哪项正确？",
    "options": [
      "NP-hard 一定属于 NP；NP-complete 一定不属于 NP",
      "NP-complete 只要求能在指数时间枚举，不要求属于 NP",
      "所有 NP-hard 问题都是不可判定的",
      "NP-hard：所有 NP 问题都可多项式归约到它，但不必属于 NP；NP-complete = NP-hard ∩ NP"
    ],
    "answer": 3,
    "explanation": "NP-hard 比 NP 难，其他 NP 问题都可在 P 时间内转换到它，但不要求它自身在 NP；NP-complete 同时满足 NP-hard 且属于 NP。",
    "source": "L5·38"
  },
  {
    "id": "L5-08",
    "lecture": "L5",
    "topic": "NP 例子",
    "difficulty": "进阶",
    "question": "下列例子与复杂类别的对应，哪一项最符合课件？",
    "options": [
      "SAT 是 NP-complete；Halting problem 不可判定、不在 NP；在 n 个数中找最大值属于 P",
      "Halting problem 是 NP-complete；SAT 是不可判定问题",
      "在 n 个数中找最大值是 NP-hard 但不在 NP",
      "Game24 的普通实例是不可判定的，因此不在 NP"
    ],
    "answer": 0,
    "explanation": "课件：SAT（Game24 的一般版）是 NP-complete；Halting problem 不可判定，因此 not in NP（列为 NP-hard 例子）；验证 8/(3−8/3)=24、找最大值等属于 P。",
    "source": "L5·39–41"
  },
  {
    "id": "L5-09",
    "lecture": "L5",
    "topic": "P vs NP",
    "difficulty": "进阶",
    "question": "根据 P/NP 关系示意图，下列哪种说法正确？",
    "options": [
      "P=NP 已被证明，所有 NP 问题都已有多项式算法",
      "NP-complete 与 NP 没有交集，因此不属于 NP",
      "P⊆NP；若 P=NP，则 P=NP=NP-complete；若 P≠NP，则 NP-complete 位于 NP 内、P 之外",
      "P 严格包含 NP，因此 P=NP 永远不可能"
    ],
    "answer": 2,
    "explanation": "P 是 NP 的子集；P=NP 时三者重合；P≠NP 时 P 是 NP 内的小圈，NP-complete 在 NP 内但在 P 外。P 是否等于 NP 仍是开放问题。",
    "source": "L5·38、L5·42"
  },
  {
    "id": "L5-10",
    "lecture": "L5",
    "topic": "计算思维的本质",
    "difficulty": "基础",
    "question": "根据 Wing (2006) 与课件的 “Computational thinking is and is not”，下列哪一项不符合计算思维？",
    "options": [
      "它既是 fundamental 的，不是死记硬背的技能；又结合数学与工程思维",
      "它只是编程，最终产物是代码，因此等同于软件工件（artifacts）",
      "它是概念化（conceptualizing），不只是编程",
      "它是人的思维方式，不是计算机的思维方式"
    ],
    "answer": 1,
    "explanation": "Wing 强调：Conceptualizing, not just programming；Fundamental, not rote skill；a way that humans, not computers, think；complements and combines mathematical and engineering thinking；ideas, not artifacts。",
    "source": "L5·55"
  },
  {
    "id": "L5-11",
    "lecture": "L5",
    "topic": "问题规模 N 的定义",
    "difficulty": "进阶",
    "question": "课件用“判定 N 是否为素数”说明 P/NP 与问题规模 N 的定义有关。下列哪种理解正确？",
    "options": [
      "无论把 N 定义为数值还是位数，复杂度结论完全相同",
      "素数判定已经证明是 NP-complete，因此它不在 P",
      "只要程序用 Python 写，复杂度就必须按 Python 解释器速度计算",
      "若 N 指数值本身，试除 O(N) 看似多项式；若输入是 m 位十进制数（N≈10^m），则需要 10^m 级操作，关于输入长度 m 是指数级"
    ],
    "answer": 3,
    "explanation": "复杂度必须相对于输入编码与规模定义；N 当作数值时 O(N)，但当 N≈10^m 时 O(N)=O(10^m) 对输入长度 m 是指数级，因此这个例子说明先说明 N 的含义很重要。",
    "source": "L5·57"
  },
  {
    "id": "L6-01",
    "lecture": "L6",
    "topic": "OS 的定义",
    "difficulty": "基础",
    "question": "关于操作系统（OS）的定义，下列哪项最符合课件？",
    "options": [
      "OS 有唯一公认的数学定义，就是图形用户界面",
      "kernel 是只在外设上运行的程序，不属于 OS",
      "middleware 是硬件电路，负责连接 CPU 与内存",
      "没有 universally accepted definition；kernel 是始终运行的程序，现代 OS 还常包含 middleware"
    ],
    "answer": 3,
    "explanation": "课件指出没有统一公认定义：厂商视角是出货的整套软件；内核视角是始终运行的 kernel；现代通用/移动 OS 还包括 middleware（数据库、多媒体、图形等框架）。",
    "source": "L6·04"
  },
  {
    "id": "L6-02",
    "lecture": "L6",
    "topic": "OS 的目标",
    "difficulty": "基础",
    "question": "操作系统的主要目标不包括下列哪一项？",
    "options": [
      "让所有用户程序绕过保护机制，直接随意访问任意硬件",
      "执行用户程序，使解决用户问题更容易",
      "让计算机系统更便于使用（convenient to use）",
      "以高效方式利用计算机硬件"
    ],
    "answer": 0,
    "explanation": "OS 目标：execute user programs and make solving user problems easier；make the computer system convenient to use；use hardware in an efficient manner。它同时要防止错误与不当使用，而不是取消保护。",
    "source": "L6·05、L6·08"
  },
  {
    "id": "L6-03",
    "lecture": "L6",
    "topic": "计算机系统组成",
    "difficulty": "基础",
    "question": "从系统组成看，下列哪一项正确描述了四层关系以及 OS 的双重角色？",
    "options": [
      "Hardware → OS → Application programs → Users；OS 既是 Resource Allocator 又是 Control Program",
      "OS → Hardware → Users → Application；OS 只是用户界面",
      "Users → Hardware → OS → Application；OS 只负责编译程序",
      "Application → OS → Hardware → Users；OS 不管理任何资源"
    ],
    "answer": 0,
    "explanation": "四层：硬件提供资源，OS 控制协调，应用定义用户如何使用资源，用户是人/机器/其他计算机；系统视角下 OS 是资源分配者与控制程序。",
    "source": "L6·06、L6·08"
  },
  {
    "id": "L6-04",
    "lecture": "L6",
    "topic": "OS 核心功能",
    "difficulty": "基础",
    "question": "下列 OS 核心功能与类比的配对，哪一项不正确？",
    "options": [
      "Memory Management — Disk’s Librarian（磁盘的图书管理员）",
      "Process Management — CPU’s Secretary（CPU 的秘书）",
      "File System — Disk’s Librarian（磁盘的图书管理员）",
      "Device Management — Hardware’s Translator（硬件的翻译）"
    ],
    "answer": 0,
    "explanation": "Memory Management 是 RAM’s Architect（负责分配、保护、虚拟内存）；File System 才是 Disk’s Librarian；Process 是 CPU’s Secretary，Device 是 Translator，UI 是 OS’s Face/Human–Computer Bridge。",
    "source": "L6·09"
  },
  {
    "id": "L6-05",
    "lecture": "L6",
    "topic": "中断",
    "difficulty": "基础",
    "question": "根据课件，中断处理三步 “Shout → Jump → Fix” 分别对应什么？",
    "options": [
      "用户敲键盘 → CPU 重启操作系统 → 重新登录",
      "程序调用 open() → 编译器优化 → 写回磁盘",
      "设备发中断信号 → CPU 查中断向量（Interrupt Vector）→ 执行 ISR 并返回",
      "CPU 发中断信号 → 设备查缓存 → 删除进程"
    ],
    "answer": 2,
    "explanation": "设备需要处理时发中断信号；CPU 查中断向量（服务程序电话簿）；执行 ISR（Interrupt Service Routine）处理完后返回。OS 是 interrupt driven。",
    "source": "L6·10–11"
  },
  {
    "id": "L6-06",
    "lecture": "L6",
    "topic": "设备驱动",
    "difficulty": "基础",
    "question": "关于 OS 的设备驱动（device driver），下列描述最准确的是？",
    "options": [
      "它是用户界面中的图标主题",
      "它是管理某类 controller 的软件模块：向 controller 发命令、处理其中断、在内存与 local buffer 之间传数据，是 OS 与硬件之间的翻译",
      "它是直接替代 CPU 执行所有用户程序的硬件芯片",
      "它是磁盘控制器内部的物理马达"
    ],
    "answer": 1,
    "explanation": "Device driver 是 OS 中管理 controller 类型的软件模块；类比 translator between OS and hardware，负责命令、中断与数据传输。",
    "source": "L6·12"
  },
  {
    "id": "L6-07",
    "lecture": "L6",
    "topic": "磁盘读取与并行",
    "difficulty": "易错",
    "question": "OS 通过驱动从磁盘读取数据时，下列哪项顺序与关键点正确？",
    "options": [
      "CPU 必须逐字节手工旋转磁盘，因此不能与磁盘并行工作",
      "磁盘先把数据直接写入 CPU 寄存器，然后才通知控制器",
      "读取过程完全不使用中断，也不需要设备驱动",
      "CPU 发命令 → 磁盘控制器让磁盘读取 → 数据进入控制器 local buffer → 控制器发中断 → CPU 把数据搬到 main memory；期间 CPU 与控制器并行工作"
    ],
    "answer": 3,
    "explanation": "读盘时 CPU 发 I/O 命令后即可做别的事；控制器与磁盘独立完成读取并在 local buffer 准备好数据，随后中断通知 CPU 搬到主存；OS 通过驱动协调，实现并行与高效率。",
    "source": "L6·13–14"
  },
  {
    "id": "L6-08",
    "lecture": "L6",
    "topic": "双模式运行",
    "difficulty": "易错",
    "question": "关于 dual-mode operation，下列哪一项是正确的？",
    "options": [
      "用户程序可以直接把 mode bit 改为 kernel，以便更快访问硬件",
      "系统调用运行在 user mode，因此不能访问内核函数",
      "mode bit 由编译器用软件变量维护，与硬件无关",
      "硬件 mode bit 区分 user mode 与 kernel mode；特权指令只能在内核态执行；system call 切到内核态，返回时复位为 user mode"
    ],
    "answer": 3,
    "explanation": "双模式保护 OS 与其他系统组件；mode bit 由硬件提供；用户只能通过 system call 进入内核态，返回时恢复用户态；privileged instructions 仅内核可执行。",
    "source": "L6·16"
  },
  {
    "id": "L6-09",
    "lecture": "L6",
    "topic": "系统调用与 API",
    "difficulty": "基础",
    "question": "关于 system call 与 API 的关系，下列哪项正确？",
    "options": [
      "system call 只能用汇编语言调用，高级语言无法封装",
      "API 是高层编程接口，程序通常通过 API 间接使用 system call；system call 经 system-call interface 进入 kernel mode",
      "API 完全在用户态实现，因此永远不会触发 system call",
      "Win32、POSIX、Java API 都是硬件中断向量表"
    ],
    "answer": 1,
    "explanation": "System call 是 OS 服务的编程接口；常用 C/C++ 编写，多数程序通过 Win32/POSIX/Java API 访问；如 open() 从用户应用到系统调用接口，切到内核执行实现，再返回。",
    "source": "L6·17–18"
  },
  {
    "id": "L6-10",
    "lecture": "L6",
    "topic": "OS 结构",
    "difficulty": "易错",
    "question": "关于操作系统结构，下列哪一项描述正确？",
    "options": [
      "Loadable kernel modules（LKMs）只能静态编译进内核，无法运行时加载",
      "macOS 是纯单层 MS-DOS 结构，不含 Mach 或 BSD 组件",
      "Microkernel 把文件系统、设备驱动等尽量移到 user space，用 message passing 通信；现代 OS 多为 hybrid",
      "Layered approach 中，每一层都可以任意调用比它高或低的层"
    ],
    "answer": 2,
    "explanation": "微内核尽量把功能移到用户态并用消息传递；分层只调用更低层；LKM 可动态加载；现代 OS 多为混合，如 macOS = Mach microkernel + BSD Unix + I/O Kit + kexts。",
    "source": "L6·26–31"
  },
  {
    "id": "L6-11",
    "lecture": "L6",
    "topic": "OS 类型",
    "difficulty": "基础",
    "question": "下列 OS 类型与特征的对应，哪一项是正确的？",
    "options": [
      "Distributed system 是把多台联网计算机管理成单一连贯系统，因此不涉及资源共享",
      "Cluster system 的节点只能通过低速广域网松散连接，不能做负载均衡",
      "Embedded OS 常需 real-time 响应，资源受限且可能几乎没有用户界面",
      "Mainframe 只适合单用户运行单个游戏，不具备批处理能力"
    ],
    "answer": 2,
    "explanation": "Embedded 资源受限、常需严格时限实时响应、UI 极少；Mainframe 强在计算/I/O、批处理、分时与 RAS；Distributed 强调资源共享与统一接口；Cluster 紧耦合、高速 LAN、负载均衡与高可用。",
    "source": "L6·34–39"
  },
  {
    "id": "L7-01",
    "lecture": "L7",
    "topic": "计算机网络",
    "difficulty": "基础",
    "question": "课件如何从“虚拟计算机”的角度理解 computer networking？",
    "options": [
      "把所有计算机的操作系统替换成同一个内核",
      "连接多台计算机 A、B……形成一台虚拟计算机 C，可访问彼此的资源，仿佛 C=A+B+……",
      "把多台计算机合并成一个更大的 CPU 核心，只共享内存",
      "用一台计算机模拟另一台计算机的键盘输入"
    ],
    "answer": 1,
    "explanation": "计算机网络通过连接计算机提供虚拟计算机 C，能够访问驻留在 A、B 等机器上的资源，就像一个整体 C=A+B+…。",
    "source": "L7·03"
  },
  {
    "id": "L7-02",
    "lecture": "L7",
    "topic": "资源子网与通信子网",
    "difficulty": "基础",
    "question": "关于资源子网（resource subnet）与通信子网（communication subnet），下列哪项正确？",
    "options": [
      "资源子网高层、面向服务，包含主机/终端/软件/数据；通信子网低层、面向设备，包含通信控制器/线路/设备",
      "资源子网只负责物理信号传输；通信子网只负责数据入库",
      "资源子网由路由器和光纤组成；通信子网由数据库和应用程序组成",
      "两者完全等价，只是名称不同"
    ],
    "answer": 0,
    "explanation": "资源子网做数据处理、面向用户/服务；通信子网做数据通信、面向设备。课件用“道路网之上的商业活动”与“公共道路网”作类比。",
    "source": "L7·04"
  },
  {
    "id": "L7-03",
    "lecture": "L7",
    "topic": "网络分类",
    "difficulty": "基础",
    "question": "下列哪一组网络类型是按“交换方式（switching）”划分的？",
    "options": [
      "Circuit switching、Message switching、Packet switching、Cell switching",
      "LAN、WAN、MAN",
      "Bus、Star、Token ring、Tree、Ad Hoc",
      "Wireless、Wired、Fiber"
    ],
    "answer": 0,
    "explanation": "地理范围是 LAN/WAN/MAN；交换方式是电路/报文/分组/信元；介质是无线/有线/光纤；拓扑是总线/星形/令牌环/树/自组网。",
    "source": "L7·05"
  },
  {
    "id": "L7-04",
    "lecture": "L7",
    "topic": "OSI 数据单元",
    "difficulty": "基础",
    "question": "OSI 模型中，Transport、Network、Data Link、Physical 四层对应的数据单元依次是什么？",
    "options": [
      "Packets → Segments → Bits → Frames",
      "Frames → Packets → Segments → Data",
      "Segments → Packets → Frames → Bits",
      "Bits → Frames → Packets → Segments"
    ],
    "answer": 2,
    "explanation": "传输层处理段（segments）；网络层处理分组/包（packets）；数据链路层处理帧（frames）；物理层处理比特（bits）。",
    "source": "L7·06"
  },
  {
    "id": "L7-05",
    "lecture": "L7",
    "topic": "传输层",
    "difficulty": "基础",
    "question": "OSI 传输层（Transport）的主要职责和典型协议是什么？",
    "options": [
      "负责 MAC/LLC 物理寻址，典型协议为 Ethernet",
      "负责数据表示与加密，典型格式为 JPEG、MPEG",
      "提供端到端连接与可靠性，典型协议为 TCP、UDP，数据单元是 segment",
      "进行路径选择与逻辑 IP 寻址，典型协议为 IP、ICMP"
    ],
    "answer": 2,
    "explanation": "Transport 负责 end-to-end connections & reliability，协议有 TCP、UDP、SPX，数据单元为 segment；路径选择属于网络层。",
    "source": "L7·06–07"
  },
  {
    "id": "L7-06",
    "lecture": "L7",
    "topic": "各层协议",
    "difficulty": "易错",
    "question": "下列哪一组协议或技术全部位于应用层（Application layer）？",
    "options": [
      "HTTP、FTP、SMTP、DNS、SNMP",
      "TCP、UDP、SPX",
      "IP、ICMP、IGMP、ARP",
      "Ethernet、Wi‑Fi、PPP"
    ],
    "answer": 0,
    "explanation": "HTTP、FTP、TFTP、SMTP、SNMP、DNS、Telnet、HTTPS、POP3、DHCP 等属于应用层；TCP/UDP 在传输层；IP/ICMP/ARP 在网络层；Ethernet/Wi‑Fi/PPP 在数据链路层。",
    "source": "L7·07"
  },
  {
    "id": "L7-07",
    "lecture": "L7",
    "topic": "协议封装",
    "difficulty": "基础",
    "question": "关于 OSI 模型中的封装（encapsulation），下列哪项正确？",
    "options": [
      "发送端自下而上逐层删除首部，接收端反之",
      "封装只在应用层发生一次，其他层不添加任何控制信息",
      "物理层会把所有上层首部删除，只传纯用户数据",
      "发送端自上而下逐层添加首部（有时加尾部），到物理层变成 bits；接收端逐层解封装"
    ],
    "answer": 3,
    "explanation": "应用数据向下经过各层依次加上 AH、PH、SH、TH、NH、DH 等首部（Data Link 还有尾部 DT），物理层以 bits 传输；接收端逆过程解封装。",
    "source": "L7·09"
  },
  {
    "id": "L7-08",
    "lecture": "L7",
    "topic": "云计算定义与特征",
    "difficulty": "基础",
    "question": "关于云计算，下列哪一项最符合课件？",
    "options": [
      "云计算保证任何任务都比本地计算机更快，不存在任何权衡",
      "云一定是单台超级计算机，不能由大量普通服务器组成",
      "云计算只能用于存储照片，不能提供计算服务",
      "整合联网计算机，像本地计算机一样提供统一服务但价格更低；代价是速度可能略慢于本地资源"
    ],
    "answer": 3,
    "explanation": "Cloud 具有 huge、remote、loose 特点；云计算用较低价格提供统一服务，但用“稍慢一点的速度”换低成本；其特征还包括大规模、虚拟化、高可靠、可扩展、按需、低成本等。",
    "source": "L7·13、L7·18"
  },
  {
    "id": "L7-09",
    "lecture": "L7",
    "topic": "云计算成本",
    "difficulty": "基础",
    "question": "云计算能够以更低价格提供服务，主要不是因为“硬件凭空变快”，而是因为下列哪组机制？",
    "options": [
      "禁止多租户同时付费",
      "资源共享、集中维护、边际效用与分时复用（不同用户通常不会同时占满资源）",
      "取消所有网络传输，只在本机运行",
      "让每个用户独享一整套机房并忽略利用率"
    ],
    "answer": 1,
    "explanation": "课件列出的原因：share networked computers；centralized maintenance；marginal utility；time-sharing。不同用户不会同时用满计算资源，却同时付费，因而能降低成本。",
    "source": "L7·16"
  },
  {
    "id": "L7-10",
    "lecture": "L7",
    "topic": "云服务三层",
    "difficulty": "基础",
    "question": "关于 IaaS、PaaS、SaaS，下列哪一项正确？",
    "options": [
      "IaaS 卖应用软件；PaaS 卖网络光纤；SaaS 卖 CPU 芯片",
      "三者完全相同，只是价格不同",
      "SaaS 只提供裸虚拟机，不运行任何应用",
      "IaaS 卖硬件；PaaS 再提供平台（硬件+系统软件）；SaaS 再提供应用软件服务"
    ],
    "answer": 3,
    "explanation": "课件表述：IaaS—sell hardware；PaaS—加 sell platform（hardware + system software）；SaaS—加 sell service（application software）。",
    "source": "L7·17"
  },
  {
    "id": "L7-11",
    "lecture": "L7",
    "topic": "Docker",
    "difficulty": "基础",
    "question": "关于 Docker 的基本对象与关系，下列哪一项正确？",
    "options": [
      "Docker 要求所有应用必须绑定同一个操作系统版本，无法保证跨平台一致",
      "Dockerfile 是构建配方；Image 是静态持久化镜像；Container 是运行中的镜像实例；Registry 存放镜像",
      "Dockerfile 是运行中的进程；Image 是仓库；Container 是静态文件；Registry 是编译器",
      "Container 必须先运行，才能由它生成 Dockerfile"
    ],
    "answer": 1,
    "explanation": "Dockerfile → Image → Container；Image 是 static/persisted container image；Container 是 image instance running an app process；Registry（Docker Hub/私有/云端）存储镜像。口号：Standardization outside, wrapping variety inside。",
    "source": "L7·24–26"
  },
  {
    "id": "L8-01",
    "lecture": "L8",
    "topic": "蒙提霍尔问题",
    "difficulty": "基础",
    "question": "三门游戏中，你随机选一扇门，知道答案的主持人排除一扇空门，此时若换到剩下的那扇门，获胜概率是多少？",
    "options": [
      "0",
      "2/3",
      "1/2",
      "1/3"
    ],
    "answer": 1,
    "explanation": "最初猜中概率 1/3；主持人排除一扇空门后，换门等价于押“另外两扇门”，中奖概率为 2/3。它不是一次全新的 1/2 赌局。",
    "source": "L8·05–11"
  },
  {
    "id": "L8-02",
    "lecture": "L8",
    "topic": "建模与计算模拟",
    "difficulty": "进阶",
    "question": "为什么计算模拟能得到正确结果，但仍不能盲目相信它解决了现实问题？",
    "options": [
      "因为只要程序运行快，模型是否对应现实并不重要",
      "模拟完美求解的是 modeled problem；只有该模型忠实对应 target problem 时结果才可信，而建模通常会丢失信息",
      "因为计算机永远无法执行随机数模拟",
      "因为数学分析一定比计算模拟更精确，所以计算没有价值"
    ],
    "answer": 1,
    "explanation": "课件强调两点：模型化问题要对应目标问题；计算完美求解模型化问题。但建模会丢失信息，解出模型不等于解决现实问题。",
    "source": "L8·14–16"
  },
  {
    "id": "L8-03",
    "lecture": "L8",
    "topic": "科学范式",
    "difficulty": "基础",
    "question": "课件把 Computing 视作科学研究的什么？",
    "options": [
      "继 Theory（逻辑推理）与 Experiment（实验）之后的第三大范式",
      "对 Theory 与 Experiment 的完全替代，后两者已经过时",
      "只用于工程实现、与科学发现无关的技术",
      "一种只适用于计算机专业、不适用于其他学科的方法"
    ],
    "answer": 0,
    "explanation": "课件将科学方法概括为 Theory、Experiment 两大传统范式，并把 Computing 称为第三范式；蒙提霍尔问题同时展示了数学、实验模拟与计算方法。",
    "source": "L8·18"
  },
  {
    "id": "L8-04",
    "lecture": "L8",
    "topic": "数据驱动",
    "difficulty": "易错",
    "question": "按照课件对数据驱动与 AI 资源的讨论，下列哪项正确？",
    "options": [
      "即使不知道 f(x) 的解析式，只要有足够数据也能回答 f(x)；课件把 Algorithm、Computing power、Data 列为 AI 三资源",
      "如果没有 sin(x) 的公式，任何数据都无法告诉你 sin(x) 的值",
      "数据只能作为算法的输出，不能被当作字典使用",
      "AI 只需要算法，数据和算力都无关紧要"
    ],
    "answer": 0,
    "explanation": "课件用 sin(x) 与查表说明数据本身可承载函数关系，甚至把 Game24 实例列表当作字典；AI 三资源：算法、算力、数据。",
    "source": "L8·21–23"
  },
  {
    "id": "L8-05",
    "lecture": "L8",
    "topic": "大数据定义",
    "difficulty": "基础",
    "question": "根据课件，下列哪一项最准确地描述“大数据”？",
    "options": [
      "大数据就是把所有数据都存进一个 Excel 表格",
      "它是相对概念：超出普通计算机处理能力的数据；没有固定绝对阈值，量变可能引起质变",
      "只要数据量达到 100 TB 就一定叫大数据，低于 100 TB 一定不是",
      "大数据只由数据量决定，与处理能力、数据类型和变化速度无关"
    ],
    "answer": 1,
    "explanation": "课件指出 big is not absolute in fixed scale，是相对于处理能力而言的：“beyond the processing capacities of regular computers”；量变引起质变，但临界点并非固定 TB 数。",
    "source": "L8·27"
  },
  {
    "id": "L8-06",
    "lecture": "L8",
    "topic": "4V 与 5V",
    "difficulty": "基础",
    "question": "在 IBM 的 4V 模型（Volume、Variety、Velocity、Veracity）基础上，5V 模型增加了哪一维？",
    "options": [
      "Version（版本）",
      "Visibility（可见性）",
      "Value（价值）",
      "Virtualization（虚拟化）"
    ],
    "answer": 2,
    "explanation": "IBM 4V：Volume、Variety、Velocity、Veracity；5V 再加 Value：拥有数据还不够，必须能把数据转化为价值。",
    "source": "L8·24–25"
  },
  {
    "id": "L8-07",
    "lecture": "L8",
    "topic": "V 的含义",
    "difficulty": "易错",
    "question": "下列哪一对“V 及其含义”匹配正确？",
    "options": [
      "Velocity—数据总量；Volume—数据变化速度",
      "Variety—数据质量；Veracity—数据仓库价格",
      "Value—数据存储格式；Volume—数据适用行业数",
      "Velocity—数据产生与变化的速度；Veracity—数据差异、不确定性与质量"
    ],
    "answer": 3,
    "explanation": "Volume 是体量；Variety 是多种形式/来源；Velocity 是产生与变化速率；Veracity 是不确定性/偏差/质量；Value 是应用价值。",
    "source": "L8·24–25"
  },
  {
    "id": "L8-08",
    "lecture": "L8",
    "topic": "MapReduce 与方差",
    "difficulty": "进阶",
    "question": "在“1 TB 记录、100 台计算机并行处理”的例子中，为了用少于两遍扫描计算方差，下列方案最符合课件？",
    "options": [
      "只能运行两遍以上完整扫描，否则方差公式不成立",
      "单机扫描 10 天后把结果复制 100 份即可",
      "利用 Var(x)=E(x²)−E(x)²；100 个 Mapper 并行累计 Σx 与 Σx²，1 个 Reducer 汇总",
      "每个 Mapper 先排序全部 1 TB 数据，再互相交换完整记录"
    ],
    "answer": 2,
    "explanation": "方差可写成 E(x²)−E(x)²；每个 Mapper 只需并行计算和与平方和（两个子任务），Reducer 汇总。课件用 100 Mappers + 1 Reducer，要求扫描少于 2 passes。",
    "source": "L8·32–34"
  },
  {
    "id": "L8-09",
    "lecture": "L8",
    "topic": "大数据挑战",
    "difficulty": "基础",
    "question": "大数据五个 V 与挑战/需求的对应，下列哪一项正确？",
    "options": [
      "Volume→只增加屏幕分辨率；Velocity→只换更快键盘",
      "Variety→关闭所有数据源只保留数字；Veracity→忽略数据质量",
      "Value→只做硬件采购，不考虑应用场景",
      "Volume→分布式存储/CPU；Velocity→新算法；Variety→新建模技术；Value→应用"
    ],
    "answer": 3,
    "explanation": "课件映射：Volume→distributed storage/CPU；Variety→new data modeling techs；Velocity→new algorithms；Veracity→new modeling techs；Value→application。",
    "source": "L8·36"
  },
  {
    "id": "L8-10",
    "lecture": "L8",
    "topic": "Google Flu Trends",
    "difficulty": "易错",
    "question": "关于 Google Flu Trends（GFT）的失败，下列哪一项最符合课件总结？",
    "options": [
      "原因包括 big data hubris 与 algorithm dynamics；教训是关注透明性、可复现性、算法研究，而不只是数据规模",
      "GFT 失败是因为数据量太小，只要把搜索记录再扩大一万倍就必然准确",
      "GFT 证明大数据完全无用，应当禁止用搜索数据做预测",
      "GFT 与算法变化无关，唯一问题是 CDC 数据造假"
    ],
    "answer": 0,
    "explanation": "GFT 在流感季明显高估；原因：大数据傲慢（以为数据大就能替代传统方法与理论）与算法动态变化（用户搜索行为、Google 产品变化）；教训：transparency and replicability、understand the unknown、study the algorithm、not just data size。",
    "source": "L8·39–42"
  },
  {
    "id": "L9-01",
    "lecture": "L9",
    "topic": "AI/ML/DL 关系",
    "difficulty": "基础",
    "question": "按照课件的嵌套关系，下列哪一个包含顺序是正确的？",
    "options": [
      "Machine Learning ⊃ AI ⊃ Deep Learning ⊃ Representation Learning",
      "AI ⊃ Deep Learning ⊃ Machine Learning ⊃ Representation Learning",
      "AI ⊃ Machine Learning ⊃ Representation Learning ⊃ Deep Learning",
      "Deep Learning ⊃ AI ⊃ Machine Learning ⊃ Representation Learning"
    ],
    "answer": 2,
    "explanation": "最外层是 AI（如 knowledge bases）；里面是 ML（如 logistic regression）；再里是 Representation Learning（如 shallow autoencoders）；最内是 DL（如 MLPs）。",
    "source": "L9·05"
  },
  {
    "id": "L9-02",
    "lecture": "L9",
    "topic": "机器学习定义",
    "difficulty": "基础",
    "question": "Tom Mitchell (1997) 对机器学习的定义中，T、P、E 分别代表什么？",
    "options": [
      "Tree（决策树）、Probability（概率）、Embedding（嵌入）",
      "Task（任务）、Performance measure（性能度量）、Experience（经验）",
      "Time（时间）、Power（功耗）、Energy（能量）",
      "Training set（训练集）、Prediction（预测）、Error（误差）"
    ],
    "answer": 1,
    "explanation": "Mitchell：程序在任务 T 上的性能度量 P 随经验 E 的提升而提升，就称为学习。Arthur Samuel (1959) 则强调无需显式编程即可获得学习能力。",
    "source": "L9·06"
  },
  {
    "id": "L9-03",
    "lecture": "L9",
    "topic": "监督与无监督",
    "difficulty": "基础",
    "question": "关于分类（classification）与聚类（clustering），下列哪项正确？",
    "options": [
      "分类是无监督学习，因为不需要任何样本；聚类是监督学习，因为簇标签已知",
      "分类与聚类都必须事先知道每个样本的正确答案",
      "聚类只能用于有标签数据，分类只能用于无标签数据",
      "分类是监督学习，学习 F(X)=Y 且 Y 已知；聚类是无监督学习，学习 F(X)=c∈C"
    ],
    "answer": 3,
    "explanation": "课件：Classification—supervising learning，find best F(X)=Y where Y is known；Clustering—unsupervising learning，find best F,C s.t. F(X)=c∈C。",
    "source": "L9·07"
  },
  {
    "id": "L9-04",
    "lecture": "L9",
    "topic": "浅层 ML 与深度学习",
    "difficulty": "基础",
    "question": "浅层机器学习（如 SVM）与深度学习的 key difference，最准确的表述是？",
    "options": [
      "DL 只能做聚类，不能做分类",
      "浅层 ML 的成功关键是人工 feature engineering；DL 能够从数据中自动学习分层特征",
      "浅层 ML 不需要任何特征，DL 必须由人手工标注每一个像素特征",
      "SVM 一定比所有深度网络需要更多 GPU 和更多数据"
    ],
    "answer": 1,
    "explanation": "浅层 ML 的成功关键是 feature engineering by human（如 SVM 找 hyperplane）；DL 用多层神经网络自动把简单特征映射为更抽象特征（representation learning）。",
    "source": "L9·09–11"
  },
  {
    "id": "L9-05",
    "lecture": "L9",
    "topic": "深度学习定义",
    "difficulty": "基础",
    "question": "关于 Deep Learning，下列哪一项最符合课件？",
    "options": [
      "只能处理表格数据，不能处理图像、语音或文本",
      "它不需要任何数据，只靠人工编写的 if-else 规则",
      "本质上是三层或更多层的神经网络，试图模拟大脑，并能从大量数据中自动学习特征",
      "必须恰好只有一层神经元，否则不能反向传播"
    ],
    "answer": 2,
    "explanation": "课件定义：DL 本质上是 neural network with three or more layers；从大量数据中学习，模拟人脑行为但远未达到；特征是自动学习的，属于 representation learning。",
    "source": "L9·11"
  },
  {
    "id": "L9-06",
    "lecture": "L9",
    "topic": "AI 四类定义",
    "difficulty": "易错",
    "question": "AI 的四种学术视角与代表方法，下列配对正确的是？",
    "options": [
      "Thinking humanly—Turing Test；Acting humanly—laws of thought；Thinking rationally—rational agent；Acting rationally—cognitive modeling",
      "四种视角都只指让机器模仿人脑神经元，不允许用逻辑符号",
      "Acting rationally 要求智能体必须像人一样有意识，否则不能行动",
      "Thinking humanly—cognitive modeling；Thinking rationally—laws of thought；Acting humanly—Turing Test；Acting rationally—rational agent"
    ],
    "answer": 3,
    "explanation": "四类：像人一样思考→认知建模；理性思考→思维法则（Aristotle 逻辑）；像人一样行动→图灵测试；理性行动→rational agent。",
    "source": "L9·21–26"
  },
  {
    "id": "L9-07",
    "lecture": "L9",
    "topic": "图灵测试",
    "difficulty": "基础",
    "question": "关于 Turing (1950) 提出的 Turing Test / Imitation Game，下列哪项正确？",
    "options": [
      "它把“机器能思考吗”转化为“机器能否表现出智能行为”，由 interrogator 通过交互进行区分",
      "它要求机器内部必须拥有和人类完全相同的大脑结构",
      "它是一道证明 P=NP 的数学题",
      "它只测试机器的运算速度，对话内容不重要"
    ],
    "answer": 0,
    "explanation": "图灵 1950 论文《Computing machinery and intelligence》提出 Imitation Game：通过 interrogator 与 human、AI system 的交互判断机器是否表现出智能行为，是“acting humanly”视角。",
    "source": "L9·14"
  },
  {
    "id": "L9-08",
    "lecture": "L9",
    "topic": "理性智能体",
    "difficulty": "进阶",
    "question": "关于 rational agent，下列哪项最符合课件？",
    "options": [
      "可抽象为从感知历史到动作的函数 f: P*→A；追求在可用信息下最大化目标，但完美理性因计算限制无法达到",
      "必须是完美理性的，否则不能称为 agent",
      "它只能在没有时间限制时工作，因此不能处理眨眼反射等本能行为",
      "它不接收任何感知输入，只按固定随机序列输出动作"
    ],
    "answer": 0,
    "explanation": "Agent 是 perceives and acts 的实体，f:P*→A；rational behavior 是在已有信息下最大化目标达成；思考服务于理性行动，不必都靠 deliberation；计算限制使 perfect rationality 不可达，应设计资源约束下最好的程序。",
    "source": "L9·26–28"
  },
  {
    "id": "L9-09",
    "lecture": "L9",
    "topic": "AI 跨学科",
    "difficulty": "基础",
    "question": "课件用多个学科说明 AI 为什么难。下列学科与问题的对应哪一项正确？",
    "options": [
      "Control theory：如何证明素数有无穷多个",
      "Economics：在收益可能遥远、他人可能不配合时，如何决策以最大化 payoff",
      "Linguistics：如何设计更快的 CPU 时钟频率",
      "Neuroscience：如何规定国际贸易关税"
    ],
    "answer": 1,
    "explanation": "Economics 关注决策与 payoff；Linguistics 关注语言与思维；Neuroscience 关注大脑信息处理；Control theory/cybernetics 关注人工物如何自主控制。",
    "source": "L9·30–37"
  },
  {
    "id": "L9-10",
    "lecture": "L9",
    "topic": "AI 的发展方向",
    "difficulty": "基础",
    "question": "课件结尾指出，现在的 AI 基本基于 computers，但不限于 computers，需要更多机器参与哪三个环节？",
    "options": [
      "Store（存储）→ Encrypt（加密）→ Delete（删除）",
      "Boot（启动）→ Login（登录）→ Shutdown（关机）",
      "Observe（更多输入）→ Decide（更多推理）→ Control（更多输出）",
      "Compile（编译）→ Link（链接）→ Deploy（部署）"
    ],
    "answer": 2,
    "explanation": "课件强调需要更多机器参与：Observe（more input）、Decide（more inference）、Control（more output），使 AI 从纯软件走向与更多设备/物理世界结合。",
    "source": "L9·38"
  },
  {
    "id": "L10-01",
    "lecture": "L10",
    "topic": "计算与信息处理",
    "difficulty": "基础",
    "question": "关于 Calculation 与 Processing information 的对比，下列哪一项最符合课件？",
    "options": [
      "Calculation 只研究算法，Processing information 只研究晶体管",
      "Processing information 不需要编码，输入永远是自然语言字符串",
      "两者完全相同，只是英文写法不同",
      "Calculation 是微观/物理层面，对二进制做算术逻辑运算；Processing information 是宏观/心智层面，对带含义编码运行算法，且 Algorithm + Data Structure = Program"
    ],
    "answer": 3,
    "explanation": "课件用 y=f(x) 统一：Calculation 中 f 是逻辑/算术运算，x、y 是二进制位；Processing information 中 f 是算法/程序，x、y 是带编码含义的位；编码 x 是一切的第一步。",
    "source": "L10·03–06"
  },
  {
    "id": "L10-02",
    "lecture": "L10",
    "topic": "自然语言与 LLM",
    "difficulty": "基础",
    "question": "为什么 LLM 适合自然语言（NL），而不适合人工语言？下列解释最符合课件的是？",
    "options": [
      "NL 是动态、开放、不受严格语法限制的，歧义是固有属性；LLM 用 “Large” 枚举既有语言文本，而人工语言追求精确无歧义",
      "NL 没有语法，因此任何模型都能自动理解；人工语言过于简单",
      "LLM 只能处理数字，不能处理文字",
      "人工语言不需要任何符号定义，因此无法学习"
    ],
    "answer": 0,
    "explanation": "NL 动态、开放、非严格语法受限；LLM 通过海量文本建模自然语言；数学、物理、代码等人工语言精确无歧义，通常由 external solver 处理。",
    "source": "L10·08–10、L10·21–22"
  },
  {
    "id": "L10-03",
    "lecture": "L10",
    "topic": "LLM 的核心能力",
    "difficulty": "基础",
    "question": "课件如何概括 LLM 的核心能力与模型结构？",
    "options": [
      "只做图像卷积，不处理词序或上下文",
      "把所有自然语言句子直接映射为一个固定整数，不能生成文本",
      "建模自然语言、按语法生成正确句子；可由多层 Transformer 表示 y=f_n(…f_1(x;θ_1)…;θ_n)，x、y 是表示自然语言的二进制编码",
      "在数据库中精确执行 SQL，且模型内部只有一张哈希表"
    ],
    "answer": 2,
    "explanation": "LLM 核心是 modeling natural language：生成语法正确的句子；f 为 transformers，x、y 为表示 NL 的二进制数字，层叠结构与深度学习相呼应。",
    "source": "L10·11"
  },
  {
    "id": "L10-04",
    "lecture": "L10",
    "topic": "Embedding",
    "difficulty": "基础",
    "question": "课件用 King、Queen、Woman、Man 说明 Embedding 的什么性质？",
    "options": [
      "把所有单词都映射到同一个向量，方便统一处理",
      "用像素坐标存储单词，和语义无关",
      "把词/语义映射到向量空间，使语义关系可以通过向量之间的相对位置/平移来体现",
      "把每个单词压缩成一个无意义的随机整数 ID"
    ],
    "answer": 2,
    "explanation": "Embedding 把离散词映射到连续向量空间；语义相近或关系相似的词在空间中靠近，例如经典关系 King−Man+Woman≈Queen（延伸说明）。",
    "source": "L10·12"
  },
  {
    "id": "L10-05",
    "lecture": "L10",
    "topic": "Transformer",
    "difficulty": "基础",
    "question": "在课件展示的 Transformer 结构中，下列哪组组件最恰当地描述了其核心信息处理方式？",
    "options": [
      "Multi-Head Attention、Positional Encoding、Feed Forward、Add & Norm、Linear + Softmax，并以 N× 堆叠",
      "中断向量、页表、哈希桶与磁盘扇区",
      "只用一层 if-else 规则，不需要概率输出",
      "仅有卷积核与池化层，没有注意力机制或位置编码"
    ],
    "answer": 0,
    "explanation": "Transformer 由 Encoder/Decoder 堆叠而成：输入/输出 embedding、positional encoding、multi-head attention（Decoder 含 masked attention）、feed forward、add & norm、linear、softmax 输出概率。",
    "source": "L10·13"
  },
  {
    "id": "L10-06",
    "lecture": "L10",
    "topic": "AI 三要素",
    "difficulty": "基础",
    "question": "课件 “Put all in one” 所总结的 AI 三要素是什么？",
    "options": [
      "IaaS、PaaS、SaaS",
      "Algorithm（Transformer + optimizing）、Data（big data）、Computing power（millions of GPUs / networked computers）",
      "CPU、键盘、显示器",
      "HTML、CSS、JavaScript"
    ],
    "answer": 1,
    "explanation": "第 10 讲把 AI 三要素汇合：Transformer 算法与优化 + 大数据 + 海量 GPU/联网算力，因此 AIGC 走向中央舞台；也呼应第 8 讲的算法、算力、数据三资源。",
    "source": "L10·14"
  },
  {
    "id": "L10-07",
    "lecture": "L10",
    "topic": "GPT 与 ChatGPT",
    "difficulty": "易错",
    "question": "关于 GPT 与 ChatGPT 的关系，下列哪一项最准确？",
    "options": [
      "ChatGPT 是底层模型；GPT 只是聊天窗口的名称",
      "两者完全等价，GPT 不需要任何自然语言输入",
      "GPT 是操作系统，ChatGPT 是数据库管理系统",
      "GPT 是强大的 LLM、是内核；ChatGPT = Chat + LLM，是 LLM 的应用，类似 OS 与 app 的区别"
    ],
    "answer": 3,
    "explanation": "课件：GPT is a powerful LLM, fundamental core；ChatGPT is Chat + LLM, an application of LLM；并提醒用 OS vs app 的关系理解。",
    "source": "L10·15"
  },
  {
    "id": "L10-08",
    "lecture": "L10",
    "topic": "外部求解器",
    "difficulty": "进阶",
    "question": "LLM 做多位数加法可能出错。按照第 10 讲，GPT-4+ 处理这类“精确推理”问题的核心思路是什么？",
    "options": [
      "把自然语言当 I/O 接口，识别并分离客观部分，调用 external solver（数学/代码等人工语言工具），主观部分仍由 LLM 处理",
      "让 LLM 把数字再多重复几遍，依靠更大的上下文就能保证精确",
      "禁止用户问任何数学问题",
      "把所有计算都交给随机猜测，再由用户自行验证"
    ],
    "answer": 0,
    "explanation": "课件：employ external Solver；NL 只是 host language，常嵌入数学/物理/代码等精确人工语言；挑战是把 objective parts 与 subjective parts 分离，客观部分交给 solver。",
    "source": "L10·21–22"
  },
  {
    "id": "L10-09",
    "lecture": "L10",
    "topic": "RAG 与 Prompt",
    "difficulty": "进阶",
    "question": "关于 RAG（检索增强生成）与 Prompt，下列哪项最符合课件观点？",
    "options": [
      "chunks 是全局摘要，因此查询与局部块天然一一对应",
      "Prompt 与编程无关，只是随便说一句自然语言",
      "RAG 仍存在 gap：tokenization、embedding 都会影响检索，chunks 是局部的，未必与全局 query 对得上；Prompt 本质是用自然语言编程，需要调 x0 获得主观可接受的 y",
      "只要接入 RAG，LLM 就不再有任何幻觉或检索问题"
    ],
    "answer": 2,
    "explanation": "课件提问 RAG is the solution? Gap is still gap：tokenization/embedding matter；chunks are local，与 RAG 全局目标不一致；query 与 local chunks 如何关联仍是问题。Prompt 则是 programming in natural language。",
    "source": "L10·23–24"
  },
  {
    "id": "L10-10",
    "lecture": "L10",
    "topic": "核酸混检",
    "difficulty": "进阶",
    "question": "在 2021 年武汉全员核酸检测的 10:1 混检分析中，课件给出混检人数 s 与概率 p 之间的哪一组条件？",
    "options": [
      "s·p > s，等价变形为 p > 1",
      "s + p > 1，等价变形为 s > 1 − p",
      "p^s < 1/s，等价变形为 ln s / s < ln(1/p)",
      "s·p^s > 1，等价变形为 ln s / s > ln(1/p)"
    ],
    "answer": 3,
    "explanation": "课件用 s·p^s > 1 判断混检节省的条件；两边取对数并整理可得 ln s / s > ln(1/p)。这说明混检比例需由概率模型决定，而不是越大越好。",
    "source": "L10·27"
  },
  {
    "id": "L10-11",
    "lecture": "L10",
    "topic": "子串匹配与靶点筛选",
    "difficulty": "进阶",
    "question": "在寻找 COVID-19 检测靶点的计算方案中，下列哪项描述正确？",
    "options": [
      "匹配问题只能用穷举，字符串算法没有改进空间",
      "长度 t 的串共有 t(t+1)/2 个连续子串；常规匹配 O(nm)，KMP 为 O(n+m)；多词检查可构造 bit 矩阵并用 m bits OR 快速判断",
      "长度 t 的串只有 t 个子串；KMP 复杂度为 O(nm)，比常规匹配更慢",
      "必须保存每一层的 2-word、3-word 矩阵，无法递推计算"
    ],
    "answer": 1,
    "explanation": "连续子串数为 t(t+1)/2（去重前）；KMP O(n+m)；1-word matrix 用 m bits OR 判断是否有病毒串包含候选词；2-word、3-word matrix 可从前一层递推，不必保存所有矩阵。",
    "source": "L10·30–32"
  },
  {
    "id": "L11-01",
    "lecture": "L11",
    "topic": "学习总则",
    "difficulty": "基础",
    "question": "课件给出的三条 General Tips 不包括下列哪一项？",
    "options": [
      "No pain, no gain.（不付出就没有收获）",
      "只精通一种固定编程语言，不接触其他范式或工具",
      "Seeking and staying true to your interest（寻找并坚持兴趣）",
      "No silver bullet! No free lunch.（没有银弹，也没有免费午餐）"
    ],
    "answer": 1,
    "explanation": "三条总则是兴趣、没有银弹/免费午餐、付出才有收获；课件反而建议学习多种编程范式并尽早进实验室，而不是把自己限制在单一语言。",
    "source": "L11·02–04、L11·19"
  },
  {
    "id": "L11-02",
    "lecture": "L11",
    "topic": "CC2020 学科",
    "difficulty": "基础",
    "question": "Computing Curricula 2020（CC2020）覆盖的计算学科不包括下列哪一项？",
    "options": [
      "Cybersecurity（网络安全）",
      "Data Science（数据科学）",
      "Medicine（临床医学）",
      "Computer Engineering（计算机工程）"
    ],
    "answer": 2,
    "explanation": "CC2020 涵盖 Computer Engineering、Computer Science、Cybersecurity、Information Systems、Information Technology、Software Engineering，并纳入 Data Science 与 AI；临床医学不在其中。",
    "source": "L11·05–06"
  },
  {
    "id": "L11-03",
    "lecture": "L11",
    "topic": "学科定位",
    "difficulty": "易错",
    "question": "按照课件对 CC2020 各学科的定位，下列对应哪一项最准确？",
    "options": [
      "Computer Engineering 源于 EE，偏硬件与体系结构；Information Systems 关注计算机进入组织/工作环境；Information Technology 偏基础设施",
      "Computer Science 只研究硬件电路，不研究算法与理论",
      "Information Systems 只研究 CPU 微架构，与组织流程无关",
      "Software Engineering 源于医学，主要研究人体解剖"
    ],
    "answer": 0,
    "explanation": "CE from EE；CS 是成熟学术学科，偏计算基础/理论；IS 关注 computers into organization/working environment；IT 偏 infrastructure；SE 是在 CS/CE 基础上发展出的软件工程学科。",
    "source": "L11·06–13"
  },
  {
    "id": "L11-04",
    "lecture": "L11",
    "topic": "能力模型",
    "difficulty": "基础",
    "question": "CC2020 Competency Model 中 Knowledge、Skills、Dispositions 分别对应什么？",
    "options": [
      "Knowledge—know-what；Skills—know-how；Dispositions—know-why；结合 Task 形成 Competency",
      "Knowledge—know-why；Skills—know-what；Dispositions—know-how",
      "三者都只是考试成绩，与任务无关",
      "Dispositions 指硬件设备，Knowledge 指编程语言，Skills 指键盘速度"
    ],
    "answer": 0,
    "explanation": "Competency = 在 Task（role、goal、objectives、constraints）中综合 Knowledge（know-what）、Skills（know-how）、Dispositions（know-why）。",
    "source": "L11·14"
  },
  {
    "id": "L11-05",
    "lecture": "L11",
    "topic": "Bloom 认知层级",
    "difficulty": "基础",
    "question": "根据 Bloom’s Taxonomy，下列哪一条认知层级顺序（由低到高）正确？",
    "options": [
      "Creating → Remembering → Applying → Evaluating → Understanding → Analyzing",
      "Remembering → Creating → Understanding → Applying → Analyzing → Evaluating",
      "Applying → Remembering → Evaluating → Understanding → Creating → Analyzing",
      "Remembering → Understanding → Applying → Analyzing → Evaluating → Creating"
    ],
    "answer": 3,
    "explanation": "Bloom 六级：Remembering、Understanding、Applying、Analyzing、Evaluating、Creating；最高层是 Creating（综合重组形成新方案）。",
    "source": "L11·17"
  },
  {
    "id": "L11-06",
    "lecture": "L11",
    "topic": "Bloom 层级应用",
    "difficulty": "易错",
    "question": "“把信息分解成部分，识别原因/动机，进行推断并寻找证据支持”最对应 Bloom 的哪一层？",
    "options": [
      "Remembering（记忆）",
      "Applying（应用）",
      "Creating（创造）",
      "Analyzing（分析）"
    ],
    "answer": 3,
    "explanation": "Analyzing：examine and break information into parts by identifying motives or causes; make inferences and find evidence；Creating 是把信息以新方式组合成新模式/方案。",
    "source": "L11·17"
  },
  {
    "id": "L11-07",
    "lecture": "L11",
    "topic": "Dispositions",
    "difficulty": "基础",
    "question": "下列哪一组最典型地属于 Dispositions（素养/倾向，know-why）而非具体知识或技能？",
    "options": [
      "O(n)、O(log n)、Θ(n²)、Ω(1)",
      "Adaptable、Meticulous、Proactive、Self-directed",
      "FTP、HTTP、SMTP、DNS",
      "CPU、RAM、SSD、GPU"
    ],
    "answer": 1,
    "explanation": "Dispositions 包括 Adaptable、Collaborative、Inventive、Meticulous、Passionate、Proactive、Professional、Purpose-driven、Responsible、Responsive、Self-directed 等；协议、硬件、复杂度记号不是 disposition。",
    "source": "L11·18"
  },
  {
    "id": "L11-08",
    "lecture": "L11",
    "topic": "学习建议",
    "difficulty": "基础",
    "question": "关于“如何学习 CS”，下列哪一项是课件明确建议的做法？",
    "options": [
      "只做被完全澄清的课后语法题，避免接触真实问题",
      "等所有理论都学完后再第一次写代码",
      "亲手做、为别人写程序、尝试解决真实世界问题、学习多种编程范式并尽早进入实验室",
      "只看别人写好的程序，不需要自己动手"
    ],
    "answer": 2,
    "explanation": "课件 5 条建议：doing by your own hands；programming for others；solve real world problems；学习 general/tensor/parallel/distributed programming；enter lab as early as possible。",
    "source": "L11·19"
  },
  {
    "id": "L11-09",
    "lecture": "L11",
    "topic": "名言与态度",
    "difficulty": "基础",
    "question": "“Talk is cheap. Show me the code.” 这句话在课件中主要强调什么？",
    "options": [
      "代码越短越好，不需要考虑正确性",
      "只要会说话就能学好计算机",
      "编程只需要记忆语法，不需要理解原理",
      "强调动手实践与写出代码，而不是只停留在讨论或空想"
    ],
    "answer": 3,
    "explanation": "该句出自 Linus Torvalds，课件用它呼应“Doing by your own hands”：实践与实现比空谈更重要，但不等于忽视正确性与原理。",
    "source": "L11·19–20"
  },
  {
    "id": "X-01",
    "lecture": "综合",
    "topic": "数据、信息与计算",
    "difficulty": "易错",
    "question": "综合第 1、2、10 讲，下列哪一组对应最准确？",
    "options": [
      "Information 与 encoding 无关，只由显示器尺寸决定",
      "Data 是现实世界的符号表示；Information 是赋予含义后可被感知的内容；Calculation 偏微观二进制运算，Processing information 偏宏观算法与语义处理",
      "Data 必须带有人类语义，否则不能称为比特；Information 是没有含义的原始 0/1 串",
      "Calculation 处理自然语言语义，Processing information 只处理晶体管电压"
    ],
    "answer": 1,
    "explanation": "Data 是符号表示；encoding + I/O + 软件渲染赋予含义成为 Information；Calculation 是 y=f(x) 的物理/位级运算，Processing information 则运行算法处理带含义编码。",
    "source": "L1·12、L10·03–06"
  },
  {
    "id": "X-02",
    "lecture": "综合",
    "topic": "算法、程序与软件",
    "difficulty": "基础",
    "question": "关于 Algorithm、Program 与 Software 的关系，下列哪项正确？",
    "options": [
      "Algorithm 是有限规则/函数；Program 是指令序列且作为特殊数据存入内存；Software 还包含 Algorithm、Protocol、Document 与运行数据",
      "Algorithm 与 Program 完全同义，Software 只指源代码文件",
      "Program 不能作为数据存储，只能固化在电路中",
      "Software 就是 CPU 加内存的物理集合"
    ],
    "answer": 0,
    "explanation": "Algorithm 是有限规则/函数；Program 是指令序列并作为特殊数据存放；Software = Program + Algorithm + Protocol + Document + Data(running)。",
    "source": "L2·08–16、L4·04–05"
  },
  {
    "id": "X-03",
    "lecture": "综合",
    "topic": "逻辑结构与存储结构",
    "difficulty": "易错",
    "question": "关于 logical structure 与 storage structure，下列哪一项最准确？",
    "options": [
      "线性结构只能用顺序存储，绝不能用链式存储",
      "存储结构只保存元素值，不保存元素间关系",
      "逻辑结构是元素间内在关系 (D,R)，独立于计算机；存储结构是其在内存中的映像；同一逻辑结构可采用不同存储方案",
      "逻辑结构就是内存地址布局；存储结构是抽象数学关系"
    ],
    "answer": 2,
    "explanation": "逻辑结构独立于计算机，是 (D,R)；存储结构既表示元素本身也表示元素关系（顺序/链式/索引/哈希）；同一逻辑结构可用不同存储方案，应权衡空间、操作时间与实现简便性。",
    "source": "L3·22–24、L3·29–37"
  },
  {
    "id": "X-04",
    "lecture": "综合",
    "topic": "时间与空间复杂度",
    "difficulty": "基础",
    "question": "关于渐近复杂度，下列哪项表述是正确的？",
    "options": [
      "Θ(g(n)) 只要求 f(n) 不超过 c·g(n)，不要求下界",
      "时间复杂度统计基本操作次数随输入规模的增长；空间复杂度只算辅助空间（不含输入）；Θ 表示紧界，等价于同时 O 与 Ω",
      "Big-O 给出的是算法的精确运行秒数，与硬件有关",
      "空间复杂度必须包含输入数组本身占用的空间"
    ],
    "answer": 1,
    "explanation": "时间看基本操作计数；空间看 auxiliary space，不含输入；O 是上界、Ω 是下界、Θ 是紧界（同时满足 O 与 Ω）。",
    "source": "L4·20–21、L4·30–35"
  },
  {
    "id": "X-05",
    "lecture": "综合",
    "topic": "云计算与大数据",
    "difficulty": "基础",
    "question": "综合第 7、8 讲，下列哪项关系与事实都正确？",
    "options": [
      "云计算是大数据的处理平台；云通过资源共享、集中维护与分时复用降低成本；大数据则是相对普通计算机处理能力而言的概念",
      "大数据必须依赖单台超级计算机，云计算与此无关",
      "云计算的价格一定高于本地，因为网络传输要收费",
      "大数据有固定门槛：恰好 100 TB，低于该值就不需要并行计算"
    ],
    "answer": 0,
    "explanation": "课件明确：Cloud computing is the processing platform for big data；云省钱靠共享/集中运维/边际效用/分时；大数据没有固定 TB 阈值，是相对处理能力的概念。",
    "source": "L7·16、L7·21、L8·27、L8·35"
  },
  {
    "id": "X-06",
    "lecture": "综合",
    "topic": "AI 家族",
    "difficulty": "易错",
    "question": "下列哪项对 AI、ML、DL、LLM、AIGC 的关系描述最准确？",
    "options": [
      "DL 与 AI 完全等价，ML 只是 DL 的旧名称",
      "LLM 属于操作系统，ChatGPT 才属于机器学习",
      "AIGC 与 Transformer、大数据、GPU 算力都没有关系",
      "AI ⊃ ML ⊃ Representation Learning ⊃ DL；LLM 是 Transformer 系大语言模型；AIGC 是生成式 AI 的应用结果"
    ],
    "answer": 3,
    "explanation": "AI⊃ML⊃Representation Learning⊃DL；LLM 是 Transformer 系大语言模型；GPT 是内核，ChatGPT 是应用；AIGC 由 Transformer+大数据+海量 GPU 三要素推动。",
    "source": "L9·05、L10·14–15"
  },
  {
    "id": "X-07",
    "lecture": "综合",
    "topic": "补码减法",
    "difficulty": "进阶",
    "question": "用 4 位 full adder 和补码计算 3 − 5（3=0011，5=0101），正确过程与结果是什么？",
    "options": [
      "直接相加：0011+0101=1000，解释为 +8",
      "~0101=1010，Cin=0：0011+1010=1101，解释为 −3",
      "~0011=1100，Cin=1：0101+1100+1=0010，解释为 +2",
      "~0101=1010，Cin=1：0011+1010+1=1110，解释为 −2"
    ],
    "answer": 3,
    "explanation": "A−B=A+(~B+1)：B=0101 取反 1010，Cin=1 加一；0011+1010+1=1 1110，丢弃最高进位得 1110，4 位补码为 −2。最后一个选项是 5−3。",
    "source": "L2·30（HW2 延伸）"
  },
  {
    "id": "X-08",
    "lecture": "综合",
    "topic": "数据质量与模型",
    "difficulty": "易错",
    "question": "有人说：“只要数据足够多，预测就一定越来越准，不再需要领域知识和模型。”下列哪项最能反驳这一观点？",
    "options": [
      "GFT 说明数据规模不是全部：big data hubris、algorithm dynamics、数据质量（Veracity）与建模都会影响结果，仍需透明、可复现与算法研究",
      "因为数据量越大，计算一定越慢，所以预测必然变差",
      "因为任何模型都完全没有价值，只能靠随机猜测",
      "因为只要不用计算机，预测就一定准确"
    ],
    "answer": 0,
    "explanation": "GFT 单独表现反而不如 CDC 滞后模型，组合模型更好；课件总结失败来自大数据傲慢与算法动态变化，教训包括透明、可复现、理解未知、研究算法，不能只看数据量；Veracity 也强调质量。",
    "source": "L8·24–25、L8·39–42"
  },
  {
    "id": "X-09",
    "lecture": "综合",
    "topic": "P/NP 与不可判定",
    "difficulty": "进阶",
    "question": "下列关于可计算性与复杂类的综合陈述，哪一项正确？",
    "options": [
      "凡解能被快速验证的问题都属于 P",
      "P⊆NP，P 是否等于 NP 尚未解决；NP-complete=NP-hard∩NP；Halting problem 不可判定，不在 NP",
      "所有 NP-hard 问题都属于 NP，因此都是 NP-complete",
      "P=NP 已被证明，所以 Halting problem 可在多项式时间求解"
    ],
    "answer": 1,
    "explanation": "P⊆NP 且是否相等开放；NP-complete 要求 NP-hard 且属于 NP；Halting problem 不可判定，不在 NP；解可多项式验证是 NP 的特征，不保证问题属于 P。",
    "source": "L5·34–42"
  },
  {
    "id": "X-10",
    "lecture": "综合",
    "topic": "为什么 AI 在今天爆发",
    "difficulty": "基础",
    "question": "用第 7–10 讲的知识解释“为什么 AIGC/AI 在今天爆发”，下列哪一组最完整？",
    "options": [
      "只靠单核 CPU 频率提升，不需要数据和算法改进",
      "只靠关系数据库替代神经网络",
      "Algorithm（Transformer + 优化）+ Data（大数据）+ Computing power（海量 GPU/联网计算，云计算提供平台）",
      "只靠 HTML 与 CSS 的流行"
    ],
    "answer": 2,
    "explanation": "第 10 讲把 AI 三要素汇合：Transformer 算法、大数据、海量 GPU/联网算力；第 7/8 讲云是大数据平台、联网计算机是巨大虚拟计算机；第 9 讲 AI 是跨学科方向。",
    "source": "L7·21、L8·23、L9·38、L10·14"
  }
];
