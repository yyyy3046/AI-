window.SUBJECTS = window.SUBJECTS || {};

/* 高等数学：内容按用户提供的教材扫描件（第一章 第13—24页）整理 */
window.SUBJECTS.math = {
  id: 'math',
  course: {
    name: '高等数学', code: 'MATH-101', teacher: '张老师',
    className: '人工智能 2401 班', studentCount: 24
  },
  courseware: {
    fileName: '高等数学·第一章 第四、五节 + 第二章 导数与微分（P13-40）.pdf', size: '7.2 MB', pages: 40,
    uploadedAt: '11-27 20:40', status: 'done'
  },
  mindMap: [
    {
      id: 'm-c1', title: '第一章 函数、极限与连续', meta: '第四、五节 · 教材 P13—24',
      sections: [
        { id: 'm-s1', title: '第四节 函数的极限', points: ['m-k1', 'm-k2', 'm-k3', 'm-k4', 'm-k5'] },
        { id: 'm-s2', title: '第五节 极限的运算法则', points: ['m-k6', 'm-k7', 'm-k8', 'm-k9', 'm-k10'] }
      ]
    },
    {
      id: 'm-c2', title: '第二章 导数与微分', meta: '导数概念 · 求导法则 · 高阶导数 · 隐函数与参数方程求导 · 微分 · 教材 P25—40',
      sections: [
        { id: 'm-s3', title: '第一节 导数的概念', points: ['m-k11', 'm-k12', 'm-k13'] },
        { id: 'm-s4', title: '第二节 函数的求导法则', points: ['m-k14', 'm-k15', 'm-k16', 'm-k17'] },
        { id: 'm-s5', title: '第三节 高阶导数', points: ['m-k18', 'm-k19'] },
        { id: 'm-s6', title: '第四节 隐函数与参数方程求导', points: ['m-k20', 'm-k21'] },
        { id: 'm-s7', title: '第五节 函数的微分', points: ['m-k22', 'm-k23'] }
      ]
    }
  ],
  points: [
    {
      id: 'm-k1', chapterId: 'm-c1', sectionId: 'm-s1', title: 'x→∞ 时函数的极限',
      summary: '当 |x| 无限增大时，函数值与常数 A 的距离可以任意小，就称 A 是 x→∞ 时 f(x) 的极限。',
      formulas: ['∀ε>0，∃X>0，当 |x|>X 时，|f(x)−A|<ε', 'lim(x→∞) f(x)=A ⇔ lim(x→+∞) f(x)=lim(x→−∞) f(x)=A'],
      params: [
        { sym: 'ε', name: '任意小的正数', desc: '刻画函数值与 A 的接近程度' },
        { sym: 'X', name: '正数阈值', desc: '与 ε 有关，保证 |x|>X 后不等式成立' },
        { sym: 'A', name: '极限值', desc: 'x 无限增大时函数趋近的常数' }
      ],
      example: '教材第 14 页 例 1：证明 lim(x→∞) 1/x = 0。任给 ε>0，取 X=1/ε，当 |x|>X 时，|1/x−0|<ε。',
      page: 14,
      excerpt: '教材第 13—14 页：定义 1 给出 x→∞ 时极限的 ε-X 定义，图 1.12 是几何解释；性质 1 说明双侧极限等于左右两侧极限且相等。'
    },
    {
      id: 'm-k2', chapterId: 'm-c1', sectionId: 'm-s1', title: 'x→x₀ 时函数的极限',
      summary: '当 x 无限接近 x₀（但不等于 x₀）时，f(x) 无限接近 A，就称 A 是 x→x₀ 时的极限；与 f 在 x₀ 是否有定义无关。',
      formulas: ['∀ε>0，∃δ>0，当 0<|x−x₀|<δ 时，|f(x)−A|<ε', 'lim(x→x₀) f(x)=A'],
      params: [
        { sym: 'δ', name: '去心邻域半径', desc: '与 ε 有关，控制 x 与 x₀ 的距离' },
        { sym: '0<|x−x₀|', name: '去心条件', desc: 'x 可以无限接近 x₀，但取不到 x₀' },
        { sym: 'A', name: '极限值', desc: 'x 趋近 x₀ 时函数趋近的常数' }
      ],
      example: '教材第 15 页 例 2：用定义证明 lim(x→x₀) √x = √x₀（x₀>0）。取 δ=ε√x₀，当 0<|x−x₀|<δ 时即可证得。',
      page: 15,
      excerpt: '教材第 15 页：定义 2 与图 1.14 的几何解释。f₁(x)=x+1 与 f₂(x)=(x²−1)/(x−1) 在 x→1 时都趋于 2，说明极限与 x₀ 处是否有定义无关。'
    },
    {
      id: 'm-k3', chapterId: 'm-c1', sectionId: 'm-s1', title: '左极限与右极限',
      summary: '从 x₀ 左侧或右侧趋近得到的极限称为单侧极限；双侧极限存在的充要条件是左右极限都存在且相等。',
      formulas: ['lim(x→x₀⁻) f(x)=A（左极限）', 'lim(x→x₀⁺) f(x)=A（右极限）', 'lim(x→x₀) f(x)=A ⇔ lim(x→x₀⁻) f(x)=lim(x→x₀⁺) f(x)=A'],
      params: [
        { sym: 'x→x₀⁻', name: '左侧趋近', desc: 'x 从小于 x₀ 的一侧趋近 x₀' },
        { sym: 'x→x₀⁺', name: '右侧趋近', desc: 'x 从大于 x₀ 的一侧趋近 x₀' }
      ],
      example: '教材第 16 页 例 3：f(x)={1, x<0; x, x≥0}。左极限为 1，右极限为 0，二者不等，所以 lim(x→0) f(x) 不存在。',
      page: 16,
      excerpt: '教材第 16 页：单侧极限记号与性质 2。考察分段函数在分界点处的极限时，通常先分别求左右极限。'
    },
    {
      id: 'm-k4', chapterId: 'm-c1', sectionId: 'm-s1', title: '函数极限的基本性质',
      summary: '极限若存在则唯一；函数在极限点附近局部有界；极限值大于 0（或小于 0）时，函数在去心邻域内保持同号。',
      formulas: ['若 lim f(x) 存在，则极限唯一', '若 lim f(x)=A，则 f 在 x₀ 的某去心邻域内有界', '若 lim f(x)=A 且 A>0（或 A<0），则邻域内 f(x)>0（或 f(x)<0）'],
      params: [
        { sym: '唯一性', name: '极限唯一', desc: '一个函数在同一过程中不可能有两个不同的极限' },
        { sym: '局部有界', name: '邻域内有界', desc: '只保证在极限点附近有界，不保证在整个定义域有界' },
        { sym: '局部保号', name: '邻域内保号', desc: '由 f(x)>0 只能推出 A≥0，不能推出 A>0' }
      ],
      example: '教材第 17 页 性质 3—5：用于判断函数在极限点附近的符号与有界性，是证明不等式和判断方程根的基础。',
      page: 17,
      excerpt: '教材第 17 页：性质 3 唯一性、性质 4 局部有界性、性质 5 局部保号性。注意保号性只能单向使用。'
    },
    {
      id: 'm-k5', chapterId: 'm-c1', sectionId: 'm-s1', title: '无穷小与无穷大',
      summary: '极限为 0 的变量称为无穷小；绝对值无限增大的变量称为无穷大。无穷大的倒数是无穷小，非零无穷小的倒数是无穷大。',
      formulas: ['lim f(x)=0 ⇔ f(x) 为无穷小', 'lim f(x)=∞ ⇔ |f(x)| 无限增大', 'f 为无穷大且 f≠0 ⇒ 1/f 为无穷小', 'f 为无穷小且 f≠0 ⇒ 1/f 为无穷大'],
      params: [
        { sym: '无穷小', name: '极限为 0', desc: '是一个变量，不是很小的常数' },
        { sym: '无穷大', name: '绝对值无限增大', desc: '表示极限不存在的一种趋势，不是数' },
        { sym: '同一过程', name: '变化过程', desc: '讨论无穷小、无穷大必须指明 x→x₀ 或 x→∞' }
      ],
      example: '教材第 18 页：x→0 时 x 为无穷小，1/x 为无穷大；x→∞ 时 1/x、1/x² 为无穷小。',
      page: 18,
      excerpt: '教材第 17—18 页：定义 3、定义 4、定义 5 与性质 6。无穷大与无界变量是两个不同概念。'
    },
    {
      id: 'm-k6', chapterId: 'm-c1', sectionId: 'm-s2', title: '无穷小的运算性质',
      summary: '有限个无穷小之和仍为无穷小；有界函数与无穷小之积仍为无穷小；常数与无穷小之积、有限个无穷小之积仍为无穷小。',
      formulas: ['lim α=0，lim β=0 ⇒ lim(α+β)=0', '|g(x)|≤M 且 lim α(x)=0 ⇒ lim g(x)α(x)=0', 'lim Cα(x)=0（C 为常数）', '有限个无穷小之积仍为无穷小'],
      params: [
        { sym: 'α, β', name: '无穷小', desc: '指同一变化过程中极限为 0 的变量' },
        { sym: 'M', name: '有界函数的界', desc: '只要 g(x) 在邻域内有界即可' }
      ],
      example: '教材第 20 页：x→0 时 x 为无穷小，sin x 有界，所以 x sin x、x·sin(1/x) 都是无穷小。',
      page: 20,
      excerpt: '教材第 19—20 页：性质 1 及推论 1、推论 2。无穷大没有类似的运算法则，两个无穷大之和未必是无穷大。'
    },
    {
      id: 'm-k7', chapterId: 'm-c1', sectionId: 'm-s2', title: '极限的四则运算法则',
      summary: '若两个函数的极限都存在，则和、差、积的极限等于极限的和、差、积；分母极限不为 0 时，商的极限等于极限之商。',
      formulas: ['lim[f(x)±g(x)]=lim f(x) ± lim g(x)', 'lim[f(x)·g(x)]=lim f(x) · lim g(x)', 'lim f(x)/g(x)=lim f(x)/lim g(x)（lim g(x)≠0）', 'lim[Cf(x)]=C·lim f(x)，lim[f(x)]ᵏ=[lim f(x)]ᵏ'],
      params: [
        { sym: '前提', name: '极限都存在', desc: '参与运算的两个极限都必须存在' },
        { sym: '分母', name: '极限不为 0', desc: '商的法则要求分母的极限不等于 0' }
      ],
      example: '教材第 21 页 例 1：lim(x→2)(x²−3x+4)=2²−3×2+4=2。',
      page: 21,
      excerpt: '教材第 20—21 页：定理 1 及推论 3、推论 4；法则对 x→∞ 与单侧极限同样适用。'
    },
    {
      id: 'm-k8', chapterId: 'm-c1', sectionId: 'm-s2', title: '复合函数的极限',
      summary: '内层函数的极限为 u₀，外层函数在 u₀ 处极限为 A，且内层函数在去心邻域内不等于 u₀，则复合函数的极限为 A。',
      formulas: ['lim(x→x₀) φ(x)=u₀', 'lim(u→u₀) f(u)=A', 'φ(x)≠u₀ ⇒ lim(x→x₀) f(φ(x))=A'],
      params: [
        { sym: 'φ(x)', name: '内层函数', desc: '其极限 u₀ 是外层函数的自变量趋近点' },
        { sym: 'f(u)', name: '外层函数', desc: '在 u₀ 处的极限必须存在' },
        { sym: 'φ(x)≠u₀', name: '去心条件', desc: '保证外层函数确实是在 u₀ 的极限过程中取值' }
      ],
      example: '教材第 21 页 定理 2：例如 lim(x→0) √(1+x)=1，可看作内层 1+x→1、外层 √u 在 u=1 处连续。',
      page: 21,
      excerpt: '教材第 21 页：定理 2 及使用条件，特别要求 φ(x) 在 x₀ 的去心邻域内不等于 u₀。'
    },
    {
      id: 'm-k9', chapterId: 'm-c1', sectionId: 'm-s2', title: '有理式极限：因式分解与同除最高次幂',
      summary: '0/0 型先因式分解约去零因子；x→∞ 型将分子分母同除以最高次幂；再按分子分母次数比较得出结果。',
      formulas: ['0/0 型：约去公因子后求极限', 'x→∞ 型：分子分母同除最高次幂', 'n=m 时极限为 aₙ/bₘ；n<m 时为 0；n>m 时为 ∞'],
      params: [
        { sym: 'n, m', name: '分子分母次数', desc: '比较最高次幂判断 x→∞ 时的极限类型' },
        { sym: '零因子', name: '导致 0/0 的因式', desc: '因式分解后约去，避免直接代入' }
      ],
      example: '教材第 22 页 例 3：lim(x→1)(x²+x−2)/(x²−3x+2)=lim(x→1)(x+2)/(x−2)=−3；例 5：lim(x→∞)(x²−x+1)/(2x²+x+2)=1/2。',
      page: 22,
      excerpt: '教材第 22—23 页：例 3—例 7，分别演示因式分解、同除最高次幂与次数比较法则。'
    },
    {
      id: 'm-k10', chapterId: 'm-c1', sectionId: 'm-s2', title: '根式与差式极限的变形',
      summary: '含根号或两个无穷小之差时，先有理化或通分变形，再求极限。',
      formulas: ['√A−√B = (A−B)/(√A+√B)', '例 8：lim(x→2)[x²/(x²−4) − 1/(x−2)] = 3/4', '例 9：lim(x→0)(√(1+x²)−1)/x² = 1/2'],
      params: [
        { sym: '有理化', name: '分子或分母有理化', desc: '乘以共轭表达式消去根号差' },
        { sym: '通分', name: '合并分式', desc: '把差式化为一个分式后再约分' }
      ],
      example: '教材第 23 页 例 9：lim(x→0)(√(1+x²)−1)/x²，分子有理化后约去 x²，得 1/2。',
      page: 23,
      excerpt: '教材第 23 页：例 8（通分）、例 9（分子有理化）。这类变形是处理根式与差式极限的常用方法。'
    },
    {
      id: 'm-k11', chapterId: 'm-c2', sectionId: 'm-s3', title: '导数的定义',
      summary: '函数 y=f(x) 在点 x₀ 的某邻域内有定义，当自变量增量 Δx→0 时，比值 [f(x₀+Δx)−f(x₀)]/Δx 的极限存在，就称该极限为 f 在 x₀ 处的导数，记作 f′(x₀) 或 dy/dx|_{x=x₀}。',
      formulas: ['f′(x₀)=lim(Δx→0) [f(x₀+Δx)−f(x₀)]/Δx', 'f′(x₀)=lim(x→x₀) [f(x)−f(x₀)]/(x−x₀)', 'f′(x₀)=lim(h→0) [f(x₀+h)−f(x₀)]/h'],
      params: [
        { sym: 'Δx', name: '自变量增量', desc: '自变量在 x₀ 处的改变量，可正可负' },
        { sym: 'f′(x₀)', name: '导数', desc: '函数在 x₀ 处的瞬时变化率' },
        { sym: '极限存在', name: '可导', desc: '极限存在则称 f 在 x₀ 处可导，否则不可导' }
      ],
      example: '教材第 25 页：用定义求 f(x)=x² 在 x₀=1 处的导数。f′(1)=lim(Δx→0)[(1+Δx)²−1²]/Δx=lim(Δx→0)(2+Δx)=2。',
      page: 25,
      excerpt: '教材第 25 页：定义 1 给出导数的三种等价极限形式；导数刻画函数在一点处的瞬时变化率，几何上是切线斜率。'
    },
    {
      id: 'm-k12', chapterId: 'm-c2', sectionId: 'm-s3', title: '导数的几何意义',
      summary: '函数 y=f(x) 在点 x₀ 处的导数 f′(x₀) 在几何上表示曲线 y=f(x) 在点 M(x₀, f(x₀)) 处切线的斜率；切线方程为 y−f(x₀)=f′(x₀)(x−x₀)，法线方程为 y−f(x₀)=−(x−x₀)/f′(x₀)（f′(x₀)≠0）。',
      formulas: ['切线斜率 k=f′(x₀)=tan α', '切线：y−f(x₀)=f′(x₀)(x−x₀)', '法线：y−f(x₀)=−(x−x₀)/f′(x₀)（f′(x₀)≠0）'],
      params: [
        { sym: 'α', name: '切线倾角', desc: '切线与 x 轴正方向的夹角' },
        { sym: 'k', name: '切线斜率', desc: '等于该点处的导数值' },
        { sym: '法线', name: '切线垂线', desc: '过切点且与切线垂直的直线' }
      ],
      example: '教材第 26 页：求曲线 y=x² 在点 (1,1) 处的切线与法线方程。f′(1)=2，切线 y−1=2(x−1) 即 y=2x−1；法线 y−1=−(x−1)/2。',
      page: 26,
      excerpt: '教材第 26 页：导数的几何意义是切线斜率；据此可写出曲线在任一点的切线与法线方程。'
    },
    {
      id: 'm-k13', chapterId: 'm-c2', sectionId: 'm-s3', title: '可导与连续的关系',
      summary: '若函数 f 在点 x₀ 处可导，则 f 在 x₀ 处必连续；反之不一定，连续是可导的必要不充分条件。典型反例 y=|x| 在 x=0 处连续但不可导。',
      formulas: ['f 在 x₀ 可导 ⇒ f 在 x₀ 连续', 'f 在 x₀ 连续 ⇏ f 在 x₀ 可导', 'y=|x| 在 x=0 连续但不可导'],
      params: [
        { sym: '可导⇒连续', name: '必要条件', desc: '可导一定连续，连续未必可导' },
        { sym: '尖点', name: '不可导点', desc: '图像出现尖点、角点时左右导数不等，不可导' }
      ],
      example: '教材第 27 页：f(x)=|x| 在 x=0 处连续，但左导数为 −1、右导数为 +1，故 f′(0) 不存在。',
      page: 27,
      excerpt: '教材第 27 页：定理——可导必连续；并通过 y=|x| 说明连续不一定可导，尖点处导数不存在。'
    },
    {
      id: 'm-k14', chapterId: 'm-c2', sectionId: 'm-s4', title: '导数的四则运算法则',
      summary: '若 u=u(x)、v=v(x) 在点 x 处可导，则它们的和、差、积、商（分母不为 0）也在 x 处可导，且 (u±v)′=u′±v′，(uv)′=u′v+uv′，(u/v)′=(u′v−uv′)/v²。',
      formulas: ['(u±v)′=u′±v′', '(Cu)′=Cu′（C 为常数）', '(uv)′=u′v+uv′', '(u/v)′=(u′v−uv′)/v²（v≠0）'],
      params: [
        { sym: 'u, v', name: '可导函数', desc: '参与运算的两个函数都必须在该点可导' },
        { sym: 'v≠0', name: '分母非零', desc: '商的求导法则要求分母函数值不为 0' }
      ],
      example: '教材第 29 页：求 y=x³−2x²+sin x 的导数。y′=3x²−4x+cos x。',
      page: 29,
      excerpt: '教材第 29 页：定理 1—3 给出和差、积、商的求导法则，是求初等函数导数的基础。'
    },
    {
      id: 'm-k15', chapterId: 'm-c2', sectionId: 'm-s4', title: '反函数的导数',
      summary: '若函数 x=φ(y) 在区间内单调、可导且 φ′(y)≠0，则其反函数 y=f(x) 在对应区间内也可导，且 f′(x)=1/φ′(y)，即反函数的导数等于直接函数导数的倒数。',
      formulas: ['f′(x)=1/φ′(y)', 'dy/dx=1/(dx/dy)', '例：(arcsin x)′=1/√(1−x²)'],
      params: [
        { sym: 'φ′(y)≠0', name: '前提条件', desc: '直接函数导数不为 0 且单调' },
        { sym: '倒数关系', name: '反函数导数', desc: '反函数导数是直接函数导数的倒数' }
      ],
      example: '教材第 30 页：求 y=arcsin x 的导数。x=sin y，dx/dy=cos y，故 y′=1/cos y=1/√(1−sin²y)=1/√(1−x²)。',
      page: 30,
      excerpt: '教材第 30 页：定理——反函数的导数等于直接函数导数的倒数；由此推出反三角函数的导数公式。'
    },
    {
      id: 'm-k16', chapterId: 'm-c2', sectionId: 'm-s4', title: '复合函数的求导法则（链式法则）',
      summary: '若 u=g(x) 在点 x 可导，y=f(u) 在对应点 u 可导，则复合函数 y=f(g(x)) 在点 x 可导，且 dy/dx=dy/du·du/dx，即 y′_x=y′_u·u′_x。',
      formulas: ['dy/dx = dy/du · du/dx', 'y′_x = f′(u)·g′(x)', '例：(sin 2x)′=cos 2x·2=2cos 2x'],
      params: [
        { sym: 'u', name: '中间变量', desc: '内层函数 g(x) 作为外层函数的自变量' },
        { sym: '链式', name: '逐层求导', desc: '从外层到内层逐层求导再相乘' }
      ],
      example: '教材第 31 页：求 y=(x²+1)³ 的导数。令 u=x²+1，y=u³，y′=3u²·2x=6x(x²+1)²。',
      page: 31,
      excerpt: '教材第 31 页：定理——复合函数对自变量的导数，等于函数对中间变量的导数乘以中间变量对自变量的导数（链式法则）。'
    },
    {
      id: 'm-k17', chapterId: 'm-c2', sectionId: 'm-s4', title: '基本初等函数的导数公式',
      summary: '常数、幂函数、指数函数、对数函数、三角函数与反三角函数的导数公式，是求导运算的基本工具，须熟记。',
      formulas: ['(C)′=0，(x^μ)′=μx^(μ−1)', '(sin x)′=cos x，(cos x)′=−sin x', '(tan x)′=sec²x，(cot x)′=−csc²x', '(eˣ)′=eˣ，(aˣ)′=aˣln a', '(ln x)′=1/x，(log_a x)′=1/(x ln a)'],
      params: [
        { sym: 'μ', name: '幂指数', desc: '任意实数，幂函数求导公式对任意 μ 成立' },
        { sym: 'a', name: '底数', desc: '对数与指数函数公式中 a>0 且 a≠1' }
      ],
      example: '教材第 32 页：求 y=x√x+ln 2 的导数。y=x^(3/2)+ln2，y′=(3/2)x^(1/2)+0=(3/2)√x。',
      page: 32,
      excerpt: '教材第 32 页：基本导数公式表，涵盖常数、幂、指、对、三角及反三角函数，是所有求导运算的基础。'
    },
    {
      id: 'm-k18', chapterId: 'm-c2', sectionId: 'm-s5', title: '高阶导数的定义与计算',
      summary: '函数 f(x) 的导数 f′(x) 仍是 x 的函数，若 f′(x) 仍可导，其导数称为 f 的二阶导数，记作 f″(x) 或 d²y/dx²；一般地，n 阶导数是 n−1 阶导数的导数。',
      formulas: ['f″(x)=(f′(x))′', 'y⁽ⁿ⁾=(y⁽ⁿ⁻¹⁾)′', 'dⁿy/dxⁿ：n 阶导数', '加速度 a=s″(t)'],
      params: [
        { sym: 'f⁽ⁿ⁾', name: 'n 阶导数', desc: '对 f 连续求 n 次导数' },
        { sym: 's″(t)', name: '加速度', desc: '位移对时间的二阶导数即加速度' }
      ],
      example: '教材第 33 页：求 y=x³ 的各阶导数。y′=3x²，y″=6x，y″′=6，y⁽⁴⁾=0。',
      page: 33,
      excerpt: '教材第 33 页：高阶导数的定义与记号；二阶导数的物理意义是加速度。'
    },
    {
      id: 'm-k19', chapterId: 'm-c2', sectionId: 'm-s5', title: '几个常见函数的高阶导数公式',
      summary: '指数函数 eˣ 的各阶导数都是它本身；正弦、余弦函数的 n 阶导数呈周期性；幂函数 x^μ 的 n 阶导数有明确的阶乘公式。',
      formulas: ['(eˣ)⁽ⁿ⁾=eˣ', '(sin x)⁽ⁿ⁾=sin(x+nπ/2)', '(cos x)⁽ⁿ⁾=cos(x+nπ/2)', '(x^μ)⁽ⁿ⁾=μ(μ−1)…(μ−n+1)x^(μ−n)'],
      params: [
        { sym: 'nπ/2', name: '相位平移', desc: '正余弦每求一阶导数相位增加 π/2' },
        { sym: 'μ', name: '幂指数', desc: '幂函数高阶导数随阶数递推，n>μ 时为 0（μ 为正整数）' }
      ],
      example: '教材第 34 页：求 y=sin x 的 n 阶导数。归纳得 (sin x)⁽ⁿ⁾=sin(x+nπ/2)。',
      page: 34,
      excerpt: '教材第 34 页：常用高阶导数公式，eˣ、sin x、cos x、x^μ 的 n 阶导数可直接套用。'
    },
    {
      id: 'm-k20', chapterId: 'm-c2', sectionId: 'm-s6', title: '隐函数的导数',
      summary: '若变量 x、y 之间的函数关系由方程 F(x,y)=0 所确定，这种函数称为隐函数。求导时将方程两边对 x 求导，把 y 看作 x 的函数，遇到 y 的项用链式法则，再解出 y′。',
      formulas: ['方程两边对 x 求导', '遇到 y 的项乘以 y′（链式法则）', '整理解出 y′=dy/dx'],
      params: [
        { sym: 'y=y(x)', name: '隐函数', desc: 'y 是 x 的函数，求导时须用复合函数求导法则' },
        { sym: '解出 y′', name: '整理', desc: '求导后把含 y′ 的项合并解出' }
      ],
      example: '教材第 35 页：求由方程 eʸ+xy−e=0 确定的隐函数的导数。两边对 x 求导：eʸ·y′+y+x·y′=0，解得 y′=−y/(x+eʸ)。',
      page: 35,
      excerpt: '教材第 35 页：隐函数求导法——方程两边对 x 求导，把 y 视为 x 的函数用链式法则，再解出 y′。'
    },
    {
      id: 'm-k21', chapterId: 'm-c2', sectionId: 'm-s6', title: '由参数方程确定的函数的导数',
      summary: '若函数 y=y(x) 由参数方程 x=φ(t)、y=ψ(t) 确定，且 φ′(t)≠0，则 dy/dx=(dy/dt)/(dx/dt)=ψ′(t)/φ′(t)，即 y 对 x 的导数等于 y 对参数 t 的导数除以 x 对 t 的导数。',
      formulas: ['dy/dx = (dy/dt)/(dx/dt) = ψ′(t)/φ′(t)', 'φ′(t)≠0 为前提', '二阶导数 d²y/dx²=(d/dt)(dy/dx)·(dt/dx)'],
      params: [
        { sym: 't', name: '参数', desc: '参数方程中的中间变量' },
        { sym: 'φ′(t)≠0', name: '可导前提', desc: 'x 对 t 的导数不为 0 时才能用公式' }
      ],
      example: '教材第 36 页：求摆线 x=a(t−sin t)、y=a(1−cos t) 的 dy/dx。dy/dx=[a sin t]/[a(1−cos t)]=cot(t/2)。',
      page: 36,
      excerpt: '教材第 36 页：参数方程求导公式 dy/dx=ψ′(t)/φ′(t)，以及二阶导数的链式求法。'
    },
    {
      id: 'm-k22', chapterId: 'm-c2', sectionId: 'm-s7', title: '微分的定义与几何意义',
      summary: '设函数 y=f(x) 在点 x₀ 的某邻域内有定义，若增量 Δy=f(x₀+Δx)−f(x₀) 可表示为 Δy=AΔx+o(Δx)（A 与 Δx 无关），则称 f 在 x₀ 可微，AΔx 称为微分，记作 dy=AΔx；可微 ⇔ 可导，且 A=f′(x₀)，故 dy=f′(x₀)Δx。',
      formulas: ['Δy=AΔx+o(Δx) ⇒ 可微', 'dy=f′(x₀)Δx=f′(x₀)dx', '可微 ⇔ 可导', 'Δy≈dy（切线增量近似曲线增量）'],
      params: [
        { sym: 'dy', name: '微分', desc: '函数增量的线性主部' },
        { sym: 'o(Δx)', name: '高阶无穷小', desc: '当 Δx→0 时比 Δx 趋于 0 更快' },
        { sym: 'dx', name: '自变量微分', desc: '规定 dx=Δx，即自变量的微分等于其增量' }
      ],
      example: '教材第 38 页：求 y=x² 在 x=1、Δx=0.01 时的微分与增量。dy=2x·Δx=0.02，Δy=(1.01)²−1=0.0201。',
      page: 38,
      excerpt: '教材第 38 页：微分定义与可微可导等价定理；几何上 dy 是切线纵坐标的增量，是曲线增量 Δy 的线性近似。'
    },
    {
      id: 'm-k23', chapterId: 'm-c2', sectionId: 'm-s7', title: '基本微分公式与微分运算法则',
      summary: '由基本导数公式可直接得到基本微分公式 d(x^μ)=μx^(μ−1)dx 等；微分满足 d(u±v)=du±dv、d(uv)=vdu+udv、d(u/v)=(vdu−udv)/v²，且微分形式具有不变性：无论 u 是自变量还是中间变量，dy=f′(u)du 形式不变。',
      formulas: ['d(x^μ)=μx^(μ−1)dx，d(sin x)=cos x dx', 'd(u±v)=du±dv，d(uv)=vdu+udv', 'd(u/v)=(vdu−udv)/v²（v≠0）', '微分形式不变性：dy=f′(u)du'],
      params: [
        { sym: 'du, dv', name: '函数微分', desc: '对应函数的微分' },
        { sym: '形式不变性', name: '一阶微分不变', desc: '无论 u 是自变量还是中间变量，微分形式 dy=f′(u)du 不变' }
      ],
      example: '教材第 39 页：求 y=sin(2x+1) 的微分。由形式不变性，dy=cos(2x+1)·d(2x+1)=2cos(2x+1)dx。',
      page: 39,
      excerpt: '教材第 39 页：基本微分公式表与微分四则运算法则；一阶微分形式不变性是微分的重要性质。'
    }
  ],
  questions: [
    {
      id: 'm-q1', type: 'single', stem: '极限 lim(x→1) (x²+x−2)/(x²−3x+2) 的值是？',
      options: ['−3', '3', '0', '不存在'], answer: 0, score: 10, knowledgeId: 'm-k9',
      hints: [
        '先代入 x=1，看看分子分母是否同时为 0。',
        '分子 x²+x−2=(x−1)(x+2)，分母 x²−3x+2=(x−1)(x−2)，约去公因子 x−1。',
        '完整解析：原式 = lim(x→1)(x+2)/(x−2) = 3/(−1) = −3。'
      ],
      diagnosis: {
        reason: '直接代入得到 0/0 后没有继续变形，或因式分解时符号出错。',
        advice: '回到教材第 22 页例 3，练习“先分解、再约分”的 0/0 型处理流程。',
        similar: '求 lim(x→2)(x²−4)/(x²−3x+2)。'
      }
    },
    {
      id: 'm-q2', type: 'single', stem: '当 x→0 时，下列变量中是无穷小的是？',
      options: ['1/x', 'x', 'sin x / x', 'x²+1'], answer: 1, score: 10, knowledgeId: 'm-k5',
      hints: [
        '无穷小是极限为 0 的变量，先分别求四个选项在 x→0 时的极限。',
        '1/x 趋于无穷大，sin x/x 趋于 1，x²+1 趋于 1。',
        '完整解析：只有 x 在 x→0 时极限为 0，因此 x 是无穷小。'
      ],
      diagnosis: {
        reason: '把“很小的数”与“无穷小”混淆，或没有逐个计算极限。',
        advice: '回到教材第 17 页定义 3：无穷小是极限为 0 的变量，必须指明变化过程。',
        similar: '判断 x→0 时 x sin(1/x)、1/x²、sin x 是否为无穷小。'
      }
    },
    {
      id: 'm-q3', type: 'single', stem: '极限 lim(x→∞) (x²−x+1)/(2x²+x+2) 的值是？',
      options: ['1/2', '2', '0', '∞'], answer: 0, score: 10, knowledgeId: 'm-k9',
      hints: [
        '分子分母都是二次多项式，先比较最高次幂。',
        '分子分母同除以 x²，再让 x→∞。',
        '完整解析：原式 = lim (1−1/x+1/x²)/(2+1/x+2/x²) = 1/2。'
      ],
      diagnosis: {
        reason: '只比较最高次项系数时看反了分子分母，或忘记同除最高次幂。',
        advice: '记住结论：分子分母同次时，极限等于最高次项系数之比。',
        similar: '求 lim(x→∞)(3x²+2x−1)/(x²−5)。'
      }
    },
    {
      id: 'm-q4', type: 'short', stem: '叙述极限与无穷小的关系（极限基本定理），并说明它为什么能把求极限问题转化为无穷小问题。',
      options: [], answer: null, score: 20, knowledgeId: 'm-k7',
      hints: [
        '先写出 lim f(x)=A 与 f(x)=A+α(x) 的等价关系。',
        '说明 α(x) 是同一变化过程中的无穷小，即 lim α(x)=0。',
        '完整解析：lim f(x)=A ⇔ f(x)=A+α(x)，其中 lim α(x)=0。于是只需证明 f(x)−A 为无穷小，简化了 ε-δ 论证。'
      ],
      reference: '极限基本定理：lim f(x)=A 的充要条件是 f(x)=A+α(x)，其中 α(x) 为同一变化过程中的无穷小（lim α(x)=0）。因此证明极限时只需证明 f(x)−A 为无穷小，把极限问题转化为无穷小分析。',
      keywords: ['A+α(x)', '无穷小', 'lim α(x)=0'],
      diagnosis: {
        reason: '只写出等价式，没有说明 α(x) 是无穷小，也没有说明转化的作用。',
        advice: '按“等价关系—无穷小条件—论证作用”三层作答。',
        similar: '用该定理解释为什么 lim(x→2)(2x+1)=5 可以转化为证明 2x−4 为无穷小。'
      }
    },
    {
      id: 'm-q5', type: 'single', stem: '函数 f(x)=x² 在 x=1 处的导数 f′(1) 等于？',
      options: ['2', '1', '0', '不存在'], answer: 0, score: 10, knowledgeId: 'm-k11',
      hints: [
        '用导数定义 f′(1)=lim(Δx→0)[f(1+Δx)−f(1)]/Δx。',
        '代入 f(1+Δx)=(1+Δx)²=1+2Δx+(Δx)²，f(1)=1。',
        '完整解析：f′(1)=lim(Δx→0)[2Δx+(Δx)²]/Δx=lim(2+Δx)=2。'
      ],
      diagnosis: {
        reason: '把导数值算成函数值 f(1)=1，或忘记展开平方。',
        advice: '回到教材第 25 页定义 1，先写出增量比再取极限。',
        similar: '用定义求 f(x)=x³ 在 x=1 处的导数。'
      }
    },
    {
      id: 'm-q6', type: 'single', stem: '函数 y=(x²+1)³ 的导数 y′ 等于？',
      options: ['6x(x²+1)²', '3(x²+1)²', '6x(x²+1)', '2x(x²+1)²'], answer: 0, score: 10, knowledgeId: 'm-k16',
      hints: [
        '这是复合函数，令 u=x²+1，则 y=u³，用链式法则。',
        'dy/dx = dy/du · du/dx = 3u² · 2x。',
        '完整解析：代回 u=x²+1，得 y′=6x(x²+1)²。'
      ],
      diagnosis: {
        reason: '只对最外层求导忘记乘以内层导数，或内层导数算错。',
        advice: '链式法则要从外到内逐层求导再相乘，回到教材第 31 页。',
        similar: '求 y=sin(2x) 的导数。'
      }
    },
    {
      id: 'm-q7', type: 'single', stem: '由方程 eʸ+xy−e=0 确定的隐函数 y=y(x) 的导数 y′ 等于？',
      options: ['−y/(x+eʸ)', 'y/(x+eʸ)', '−y/x', '−(x+eʸ)/y'], answer: 0, score: 10, knowledgeId: 'm-k20',
      hints: [
        '方程两边对 x 求导，把 y 看作 x 的函数，eʸ 是复合函数。',
        '求导得 eʸ·y′ + (y + x·y′) = 0。',
        '完整解析：合并 y′ 项得 (eʸ+x)y′=−y，故 y′=−y/(x+eʸ)。'
      ],
      diagnosis: {
        reason: '对 eʸ 求导时漏乘 y′，或对 xy 求导只用了乘积的一项。',
        advice: '隐函数求导要把 y 视为 x 的函数，遇到 y 必须用链式法则，回到教材第 35 页。',
        similar: '求由 x²+y²=1 确定的隐函数的导数。'
      }
    },
    {
      id: 'm-q8', type: 'short', stem: '举例说明"函数在某点连续但不一定可导"，并解释原因。',
      options: [], answer: null, score: 20, knowledgeId: 'm-k13',
      hints: [
        '先回忆可导与连续的关系：可导必连续，连续未必可导。',
        '举一个图像有"尖点"的函数，例如 y=|x| 在 x=0 处。',
        '完整解析：y=|x| 在 x=0 连续，但左导数为 −1、右导数为 +1，左右导数不等，故 f′(0) 不存在。'
      ],
      reference: '可导一定连续，但连续不一定可导。反例：f(x)=|x| 在 x=0 处连续，但左导数 lim(Δx→0⁻)(|Δx|/Δx)=−1，右导数 lim(Δx→0⁺)(|Δx|/Δx)=+1，左右导数不相等，所以 f′(0) 不存在。几何上曲线在原点出现尖点，没有唯一切线。',
      keywords: ['连续', '可导', '左导数', '右导数', '|x|'],
      diagnosis: {
        reason: '只写结论没有举例，或举例时没有计算左右导数说明不可导。',
        advice: '按"结论—反例—左右导数计算—几何解释"四层作答，回到教材第 27 页。',
        similar: '讨论 f(x)=x^(2/3) 在 x=0 处的可导性。'
      }
    }
  ],
  assignments: [
    {
      id: 'm-a1', mode: 'quiz', title: '第 1 次课堂问答 · 函数的极限',
      questionIds: ['m-q1', 'm-q2'], publishedAt: '11-27 09:20', note: '课堂内 10 分钟完成', duration: 10
    },
    {
      id: 'm-a2', mode: 'homework', title: '课后作业 · 极限的运算法则',
      questionIds: ['m-q3', 'm-q4'], publishedAt: '11-27 16:40', note: '教材 P22—23 例题后可完成'
    },
    {
      id: 'm-a3', mode: 'quiz', title: '第 2 次课堂问答 · 导数的概念',
      questionIds: ['m-q5', 'm-q8'], publishedAt: '11-28 09:20', note: '讲完导数定义与可导性后课堂检测', duration: 10
    },
    {
      id: 'm-a4', mode: 'homework', title: '课后作业 · 求导法则',
      questionIds: ['m-q6', 'm-q7'], publishedAt: '11-28 16:40', note: '教材 P29—36 例题后完成'
    }
  ],
  /* 自主练习真题库：录入自卷一、卷二、1A 阶段考、1B1 期中/期末复习题的 127 道高数真题，含答案与解析 */
  examQuestions: [
      {
        "type": "short",
        "source": "真题 · 卷一",
        "difficulty": "基础",
        "score": 5,
        "topic": "第二章 导数与微分",
        "stem": "设 y=e^{sin 2x}，求 dy|_{x=0}。",
        "options": [],
        "answer": null,
        "reference": "dy=y′dx=e^{sin 2x}·2cos 2x dx，代入 x=0 得 dy=2dx。",
        "keywords": [
          "2dx",
          "2"
        ],
        "knowledgeId": "m-k23",
        "id": "m-eq1"
      },
      {
        "type": "short",
        "source": "真题 · 卷一",
        "difficulty": "基础",
        "score": 5,
        "topic": "第二章 导数与微分",
        "stem": "函数 y=x²+2x−1 在 [1,2] 上满足拉格朗日中值定理的 ξ=______。",
        "options": [],
        "answer": null,
        "reference": "f(2)−f(1)=7−2=5，f′(ξ)=2ξ+2=5，解得 ξ=3/2。",
        "keywords": [
          "3/2"
        ],
        "id": "m-eq2"
      },
      {
        "type": "short",
        "source": "真题 · 卷一",
        "difficulty": "基础",
        "score": 5,
        "topic": "第四章 定积分及其应用",
        "stem": "计算 ∫_{−π/2}^{π/2} [sin x/(1+x⁶)+cos x] dx。",
        "options": [],
        "answer": null,
        "reference": "sin x/(1+x⁶) 是奇函数，在对称区间上积分为 0；∫_{−π/2}^{π/2}cos x dx=2。故原式=2。",
        "keywords": [
          "2",
          "奇函数"
        ],
        "id": "m-eq3"
      },
      {
        "type": "single",
        "source": "真题 · 卷一",
        "difficulty": "基础",
        "score": 5,
        "topic": "第一章 极限与连续",
        "stem": "设 f(x)={ ln x/(1−x)，x>1；3ax+1，x≤1 } 在 x=1 处连续，则 a 的值为（ ）。",
        "options": [
          "2/3",
          "−2/3",
          "1",
          "2"
        ],
        "answer": 1,
        "reference": "x→1⁺ 时 ln x/(1−x)→−1（洛必达法则）；x→1⁻ 时 3a+1。连续要求 3a+1=−1，故 a=−2/3。",
        "keywords": [],
        "knowledgeId": "m-k13",
        "id": "m-eq4"
      },
      {
        "type": "single",
        "source": "真题 · 卷一",
        "difficulty": "基础",
        "score": 5,
        "topic": "第三章 不定积分",
        "stem": "已知 f(x)=4/√(1−x²)，则 ∫f′(x)dx=（ ）。",
        "options": [
          "4ln√(1−x²)+C",
          "4arcsin x+C",
          "4arctan x+C",
          "4/√(1−x²)+C"
        ],
        "answer": 3,
        "reference": "由不定积分定义，∫f′(x)dx=f(x)+C=4/√(1−x²)+C。",
        "keywords": [],
        "id": "m-eq5"
      },
      {
        "type": "single",
        "source": "真题 · 卷一",
        "difficulty": "提高",
        "score": 5,
        "topic": "第五章 微分方程",
        "stem": "微分方程 y″−3y′+2y=xe^{2x} 的特解形式 y* 可设为（ ）。",
        "options": [
          "x²(ax+b)e^{3x}",
          "x(ax+b)e^{2x}",
          "ax²e^{3x}",
          "(ax+b)e^{3x}"
        ],
        "answer": 1,
        "reference": "特征方程 r²−3r+2=0 的根为 r=1、r=2。右端对应 λ=2，是特征单根，故设 y*=x(ax+b)e^{2x}。",
        "keywords": [],
        "id": "m-eq6"
      },
      {
        "type": "short",
        "source": "真题 · 卷一",
        "difficulty": "基础",
        "score": 10,
        "topic": "第二章 导数与微分",
        "stem": "求曲线 x=ln(1+t²)，y=t−arctan t 在 t=1 处的切线方程与法线方程。",
        "options": [],
        "answer": null,
        "reference": "dx/dt=2t/(1+t²)=1，dy/dt=1−1/(1+t²)=1/2，故 dy/dx=1/2。t=1 时点为 (ln2, 1−π/4)。\n切线：y−(1−π/4)=(1/2)(x−ln2)；\n法线：y−(1−π/4)=−2(x−ln2)。",
        "keywords": [
          "1/2",
          "切线",
          "法线",
          "ln2"
        ],
        "knowledgeId": "m-k21",
        "id": "m-eq7"
      },
      {
        "type": "short",
        "source": "真题 · 卷一",
        "difficulty": "基础",
        "score": 10,
        "topic": "第一章 极限与连续",
        "stem": "求极限 lim_{x→∞} ((x+2)/(x−1))^x。",
        "options": [],
        "answer": null,
        "reference": "取对数：x ln((x+2)/(x−1))=x ln(1+3/(x−1))→3，故原式=e³。",
        "keywords": [
          "e³",
          "3"
        ],
        "id": "m-eq8"
      },
      {
        "type": "short",
        "source": "真题 · 卷一",
        "difficulty": "提高",
        "score": 10,
        "topic": "第一章 极限与连续",
        "stem": "求极限 lim_{x→0} ∫_0^x (e^t+e^{−t}−2)dt / (1−cos x)。",
        "options": [],
        "answer": null,
        "reference": "e^t+e^{−t}−2~t²，故分子~x³/3；分母 1−cos x~x²/2。原式=lim (x³/3)/(x²/2)=0。",
        "keywords": [
          "0",
          "等价无穷小"
        ],
        "id": "m-eq9"
      },
      {
        "type": "short",
        "source": "真题 · 卷一",
        "difficulty": "基础",
        "score": 10,
        "topic": "第二章 导数与微分",
        "stem": "求函数 y=x³−6x²+9x−4 的单调区间、极值、凹凸区间和拐点。",
        "options": [],
        "answer": null,
        "reference": "y′=3(x−1)(x−3)：增区间 (−∞,1)、(3,+∞)，减区间 (1,3)；极大值 y(1)=0，极小值 y(3)=−4。\ny″=6(x−2)：凹区间 (2,+∞)，凸区间 (−∞,2)，拐点 (2,−2)。",
        "keywords": [
          "x=1",
          "x=3",
          "极大值0",
          "极小值−4",
          "拐点(2,−2)"
        ],
        "table": {
          "headers": ["x", "(−∞,1)", "1", "(1,2)", "2", "(2,3)", "3", "(3,+∞)"],
          "rows": [
            ["y′", "+", "0", "−", "−", "−", "0", "+"],
            ["y″", "−", "−", "−", "0", "+", "+", "+"],
            ["y", "↗", "极大值 0", "↘", "拐点 (2,−2)", "↘", "极小值 −4", "↗"]
          ]
        },
        "id": "m-eq10"
      },
      {
        "type": "short",
        "source": "真题 · 卷一",
        "difficulty": "基础",
        "score": 10,
        "topic": "第三章 不定积分",
        "stem": "计算不定积分 ∫(x²−1)ln x dx。",
        "options": [],
        "answer": null,
        "reference": "分部积分：∫(x²−1)ln x dx=(x³/3−x)ln x−∫(x²/3−1)dx=(x³/3−x)ln x−x³/9+x+C。",
        "keywords": [
          "(x³/3−x)ln x",
          "x³/9",
          "C"
        ],
        "id": "m-eq11"
      },
      {
        "type": "short",
        "source": "真题 · 卷一",
        "difficulty": "提高",
        "score": 10,
        "topic": "第四章 定积分及其应用",
        "stem": "计算广义积分 ∫_1^{+∞} 1/(x√(x+1)) dx。",
        "options": [],
        "answer": null,
        "reference": "令 t=√(x+1)，x=t²−1，dx=2t dt，原式=∫2/(t²−1)dt=ln|(t−1)/(t+1)|。代入上下限得 ln((√2+1)/(√2−1))=2ln(1+√2)。",
        "keywords": [
          "2ln(1+√2)",
          "ln(3+2√2)"
        ],
        "id": "m-eq12"
      },
      {
        "type": "short",
        "source": "真题 · 卷一",
        "difficulty": "提高",
        "score": 10,
        "topic": "第四章 定积分及其应用",
        "stem": "设 f(x)={1/(1+x)，x≥0；1/(1+e^x)，x<0}，求 ∫_0^2 f(x−1)dx。",
        "options": [],
        "answer": null,
        "reference": "令 u=x−1，原式=∫_{−1}^0 1/(1+e^u)du+∫_0^1 1/(1+u)du=ln((1+e)/2)+ln2=ln(1+e)。",
        "keywords": [
          "ln(1+e)",
          "换元"
        ],
        "id": "m-eq13"
      },
      {
        "type": "short",
        "source": "真题 · 卷一",
        "difficulty": "基础",
        "score": 10,
        "topic": "第五章 微分方程",
        "stem": "求微分方程 y′+y cos x=e^{−sin x} 的通解。",
        "options": [],
        "answer": null,
        "reference": "积分因子 e^{∫cos x dx}=e^{sin x}，方程化为 (y e^{sin x})′=1，故 y e^{sin x}=x+C，即 y=(x+C)e^{−sin x}。",
        "keywords": [
          "e^{sin x}",
          "积分因子",
          "x+C"
        ],
        "id": "m-eq14"
      },
      {
        "type": "short",
        "source": "真题 · 卷一",
        "difficulty": "基础",
        "score": 10,
        "topic": "第五章 微分方程",
        "stem": "求方程 y″−3y′+2y=0 的通解及满足 y|_{x=0}=3，y′|_{x=0}=5 的特解。",
        "options": [],
        "answer": null,
        "reference": "特征根 r=1、2，通解 y=C₁e^x+C₂e^{2x}。代入 y(0)=3、y′(0)=5 得 C₁+C₂=3，C₁+2C₂=5，解得 C₁=1，C₂=2，特解 y=e^x+2e^{2x}。",
        "keywords": [
          "C₁e^x+C₂e^{2x}",
          "e^x+2e^{2x}"
        ],
        "id": "m-eq15"
      },
      {
        "type": "short",
        "source": "真题 · 卷一",
        "difficulty": "基础",
        "score": 10,
        "topic": "第五章 微分方程",
        "stem": "设有微分方程 (x+1)y dx+x(1−y)dy=0，求通解。",
        "options": [],
        "answer": null,
        "reference": "分离变量：(1+1/x)dx+(1/y−1)dy=0，积分得 x+ln|x|+ln|y|−y=C。",
        "keywords": [
          "ln|x|",
          "ln|y|",
          "C"
        ],
        "id": "m-eq16"
      },
      {
        "type": "short",
        "source": "真题 · 卷一",
        "difficulty": "提高",
        "score": 10,
        "topic": "第四章 定积分及其应用",
        "stem": "由曲线 y=1−x² 及其在点 (1,0) 处的切线和 y 轴围成平面图形 S，求 S 的面积和绕 x 轴旋转所得旋转体的体积 V。",
        "options": [],
        "answer": null,
        "reference": "切线斜率 y′(1)=−2，切线为 y=−2x+2。\n面积 S=∫_0^1[(−2x+2)−(1−x²)]dx=∫_0^1(1−2x+x²)dx=1/3。\n体积 V=π∫_0^1[(−2x+2)²−(1−x²)²]dx=π∫_0^1(3−8x+6x²−x⁴)dx=4π/5。",
        "keywords": [
          "1/3",
          "4π/5",
          "切线y=−2x+2"
        ],
        "id": "m-eq17"
      },
      {
        "type": "short",
        "source": "真题 · 卷一",
        "difficulty": "提高",
        "score": 10,
        "topic": "第四章 定积分及其应用",
        "stem": "设 f(x) 在 [1,3] 上连续可导，且 ∫_1^3 e^x f(x)dx=2e f(1)。证明：存在 ξ∈(1,3)，使 f(ξ)+f′(ξ)=0。",
        "options": [],
        "answer": null,
        "reference": "由积分中值定理，存在 η∈(1,3) 使 ∫_1^3 e^x f(x)dx=2e^η f(η)，故 e^η f(η)=e f(1)。\n令 F(x)=e^x f(x)，则 F(η)=F(1)，由罗尔定理存在 ξ∈(1,η)⊂(1,3) 使 F′(ξ)=e^ξ[f(ξ)+f′(ξ)]=0，即 f(ξ)+f′(ξ)=0。",
        "keywords": [
          "积分中值定理",
          "罗尔定理",
          "e^x f(x)"
        ],
        "id": "m-eq18"
      },
      {
        "type": "short",
        "source": "真题 · 卷二",
        "difficulty": "基础",
        "score": 5,
        "topic": "第二章 导数与微分",
        "stem": "设 y=e^{cos x}，求 dy|_{x=0}。",
        "options": [],
        "answer": null,
        "reference": "dy=−sin x·e^{cos x}dx，代入 x=0 得 dy=0。",
        "keywords": [
          "0"
        ],
        "knowledgeId": "m-k23",
        "id": "m-eq19"
      },
      {
        "type": "short",
        "source": "真题 · 卷二",
        "difficulty": "基础",
        "score": 5,
        "topic": "第二章 导数与微分",
        "stem": "函数 y=x²+2x 在 [1,2] 上满足拉格朗日中值定理的 ξ=______。",
        "options": [],
        "answer": null,
        "reference": "f(2)−f(1)=8−3=5，f′(ξ)=2ξ+2=5，解得 ξ=3/2。",
        "keywords": [
          "3/2"
        ],
        "id": "m-eq20"
      },
      {
        "type": "short",
        "source": "真题 · 卷二",
        "difficulty": "基础",
        "score": 5,
        "topic": "第四章 定积分及其应用",
        "stem": "计算 ∫_{−π/4}^{π/4} [4x/(1+x⁴)+cos x]dx。",
        "options": [],
        "answer": null,
        "reference": "4x/(1+x⁴) 是奇函数，积分为 0；∫_{−π/4}^{π/4}cos x dx=2sin(π/4)=√2。故原式=√2。",
        "keywords": [
          "√2",
          "奇函数"
        ],
        "id": "m-eq21"
      },
      {
        "type": "single",
        "source": "真题 · 卷二",
        "difficulty": "基础",
        "score": 5,
        "topic": "第一章 极限与连续",
        "stem": "函数 f(x)={e^x+a，x<0；2cos x+sin 2x，x≥0} 在 (−1,1) 上连续，则 a=（ ）。",
        "options": [
          "1",
          "−1",
          "2",
          "0"
        ],
        "answer": 0,
        "reference": "右极限 f(0⁺)=2cos0+sin0=2，左极限 f(0⁻)=1+a。连续要求 1+a=2，故 a=1。",
        "keywords": [],
        "knowledgeId": "m-k13",
        "id": "m-eq22"
      },
      {
        "type": "single",
        "source": "真题 · 卷二",
        "difficulty": "基础",
        "score": 5,
        "topic": "第三章 不定积分",
        "stem": "已知 f(x)=4/√(1−x²)，则 ∫f′(x)dx=（ ）。",
        "options": [
          "4ln√(1−x²)+C",
          "4arcsin x+C",
          "4arctan x+C",
          "4/√(1−x²)+C"
        ],
        "answer": 3,
        "reference": "由不定积分定义，∫f′(x)dx=f(x)+C=4/√(1−x²)+C。",
        "keywords": [],
        "id": "m-eq23"
      },
      {
        "type": "single",
        "source": "真题 · 卷二",
        "difficulty": "提高",
        "score": 5,
        "topic": "第五章 微分方程",
        "stem": "微分方程 y″−3y′+2y=xe^{2x} 的特解形式 y* 可设为（ ）。",
        "options": [
          "x²(ax+b)e^{3x}",
          "x(ax+b)e^{2x}",
          "ax²e^{3x}",
          "(ax+b)e^{3x}"
        ],
        "answer": 1,
        "reference": "特征根为 1、2，λ=2 是单根，故设 y*=x(ax+b)e^{2x}。",
        "keywords": [],
        "id": "m-eq24"
      },
      {
        "type": "short",
        "source": "真题 · 卷二",
        "difficulty": "基础",
        "score": 10,
        "topic": "第二章 导数与微分",
        "stem": "求曲线 x=6(1−cos t)，y=2(t−sin t) 在 t=π/2 处的切线方程与法线方程。",
        "options": [],
        "answer": null,
        "reference": "dx/dt=6sin t=6，dy/dt=2(1−cos t)=2，dy/dx=1/3。t=π/2 时点为 (6, π−2)。\n切线：y−(π−2)=(1/3)(x−6)；法线：y−(π−2)=−3(x−6)。",
        "keywords": [
          "1/3",
          "切线",
          "法线",
          "π−2"
        ],
        "knowledgeId": "m-k21",
        "id": "m-eq25"
      },
      {
        "type": "short",
        "source": "真题 · 卷二",
        "difficulty": "基础",
        "score": 10,
        "topic": "第三章 不定积分",
        "stem": "计算不定积分 ∫1/(x²−5x−6)dx。",
        "options": [],
        "answer": null,
        "reference": "1/(x²−5x−6)=1/7[1/(x−6)−1/(x+1)]，积分得 (1/7)ln|(x−6)/(x+1)|+C。",
        "keywords": [
          "(1/7)ln",
          "x−6",
          "x+1"
        ],
        "id": "m-eq26"
      },
      {
        "type": "short",
        "source": "真题 · 卷二",
        "difficulty": "提高",
        "score": 10,
        "topic": "第一章 极限与连续",
        "stem": "求极限 lim_{x→0} (x−∫_0^x e^{2t}dt)/∫_0^x ln(1+t)dt。",
        "options": [],
        "answer": null,
        "reference": "0/0 型，用洛必达法则：lim (1−e^{2x})/ln(1+x)=lim (−2x)/x=−2。",
        "keywords": [
          "−2",
          "洛必达"
        ],
        "id": "m-eq27"
      },
      {
        "type": "short",
        "source": "真题 · 卷二",
        "difficulty": "基础",
        "score": 10,
        "topic": "第四章 定积分及其应用",
        "stem": "计算定积分 ∫_0^1 1/(x²+4)dx。",
        "options": [],
        "answer": null,
        "reference": "原式=(1/2)arctan(x/2)|_0^1=(1/2)arctan(1/2)。",
        "keywords": [
          "(1/2)arctan(1/2)",
          "arctan"
        ],
        "id": "m-eq28"
      },
      {
        "type": "short",
        "source": "真题 · 卷二",
        "difficulty": "基础",
        "score": 10,
        "topic": "第三章 不定积分",
        "stem": "计算不定积分 ∫x²ln x dx。",
        "options": [],
        "answer": null,
        "reference": "分部积分：原式=(x³/3)ln x−∫(x²/3)dx=(x³/3)ln x−x³/9+C。",
        "keywords": [
          "(x³/3)ln x",
          "x³/9"
        ],
        "id": "m-eq29"
      },
      {
        "type": "short",
        "source": "真题 · 卷二",
        "difficulty": "提高",
        "score": 10,
        "topic": "第四章 定积分及其应用",
        "stem": "计算广义积分 ∫_3^{+∞} 1/(x√(x−1))dx。",
        "options": [],
        "answer": null,
        "reference": "令 t=√(x−1)，x=t²+1，dx=2t dt，原式=∫2/(t²+1)dt=2arctan t。代入 t=√2 到 +∞ 得 π−2arctan√2。",
        "keywords": [
          "π−2arctan√2",
          "换元"
        ],
        "id": "m-eq30"
      },
      {
        "type": "short",
        "source": "真题 · 卷二",
        "difficulty": "提高",
        "score": 10,
        "topic": "第四章 定积分及其应用",
        "stem": "设 f(x)={xe^x，x<0；3/√(1−x²)−3，x≥0}，计算定积分 ∫_0^2 f(x−1)dx。",
        "options": [],
        "answer": null,
        "reference": "令 u=x−1，原式=∫_{−1}^0 u e^u du+∫_0^1[3/√(1−u²)−3]du=(−1+2/e)+(3π/2−3)=3π/2−4+2/e。",
        "keywords": [
          "3π/2",
          "2/e",
          "换元"
        ],
        "id": "m-eq31"
      },
      {
        "type": "short",
        "source": "真题 · 卷二",
        "difficulty": "提高",
        "score": 10,
        "topic": "第五章 微分方程",
        "stem": "求微分方程 xy′−y=−3x ln x 的通解。",
        "options": [],
        "answer": null,
        "reference": "化为 y′−y/x=−3ln x，积分因子 1/x，得 (y/x)′=−3ln x/x，积分得 y/x=−(3/2)(ln x)²+C，故 y=x[C−(3/2)(ln x)²]。",
        "keywords": [
          "1/x",
          "(ln x)²",
          "C"
        ],
        "id": "m-eq32"
      },
      {
        "type": "short",
        "source": "真题 · 卷二",
        "difficulty": "基础",
        "score": 10,
        "topic": "第五章 微分方程",
        "stem": "求方程 y″−3y′+2y=0 的通解及满足 y|_{x=0}=3，y′|_{x=0}=5 的特解。",
        "options": [],
        "answer": null,
        "reference": "通解 y=C₁e^x+C₂e^{2x}。由 y(0)=3、y′(0)=5 得 C₁=1，C₂=2，特解 y=e^x+2e^{2x}。",
        "keywords": [
          "C₁e^x+C₂e^{2x}",
          "e^x+2e^{2x}"
        ],
        "id": "m-eq33"
      },
      {
        "type": "short",
        "source": "真题 · 卷二",
        "difficulty": "基础",
        "score": 10,
        "topic": "第五章 微分方程",
        "stem": "设有微分方程 (2+x)y dx+x(2−y)dy=0，求通解。",
        "options": [],
        "answer": null,
        "reference": "分离变量：(2/x+1)dx+(2/y−1)dy=0，积分得 2ln|x|+x+2ln|y|−y=C。",
        "keywords": [
          "2ln|x|",
          "2ln|y|",
          "C"
        ],
        "id": "m-eq34"
      },
      {
        "type": "short",
        "source": "真题 · 卷二",
        "difficulty": "提高",
        "score": 10,
        "topic": "第四章 定积分及其应用",
        "stem": "求由曲线 y=cos x 与直线 x=0，x=π/2 以及 Ox 轴所围平面图形的面积 S，并求该图形绕 Ox 轴旋转一周所得旋转体体积 V。",
        "options": [],
        "answer": null,
        "reference": "S=∫_0^{π/2}cos x dx=1；V=π∫_0^{π/2}cos²x dx=π·π/4=π²/4。",
        "keywords": [
          "1",
          "π²/4",
          "旋转体"
        ],
        "id": "m-eq35"
      },
      {
        "type": "short",
        "source": "真题 · 卷二",
        "difficulty": "提高",
        "score": 10,
        "topic": "第四章 定积分及其应用",
        "stem": "利用积分中值定理证明：lim_{n→∞} ∫_0^{π/4} sin^n x dx=0。",
        "options": [],
        "answer": null,
        "reference": "0≤∫_0^{π/4}sin^n x dx≤(π/4)(√2/2)^n，而 (√2/2)^n→0，由夹逼准则极限为 0。",
        "keywords": [
          "积分中值定理",
          "夹逼",
          "0"
        ],
        "id": "m-eq36"
      },
      {
        "type": "short",
        "source": "真题 · 1A阶段考",
        "difficulty": "基础",
        "score": 5,
        "topic": "第一章 极限与连续",
        "stem": "计算 lim_{x→0} (x−sin x)/x³。",
        "options": [],
        "answer": null,
        "reference": "用洛必达法则或泰勒展开：x−sin x~x³/6，故极限为 1/6。",
        "keywords": [
          "1/6"
        ],
        "knowledgeId": "m-k1",
        "id": "m-eq37"
      },
      {
        "type": "short",
        "source": "真题 · 1A阶段考",
        "difficulty": "基础",
        "score": 5,
        "topic": "第二章 导数与微分",
        "stem": "函数 y=x²+2x 在 [1,3] 上满足拉格朗日中值定理的 ξ=______。",
        "options": [],
        "answer": null,
        "reference": "f(3)−f(1)=15−3=12，f′(ξ)=2ξ+2=12/2=6，解得 ξ=2。",
        "keywords": [
          "2"
        ],
        "id": "m-eq38"
      },
      {
        "type": "short",
        "source": "真题 · 1A阶段考",
        "difficulty": "基础",
        "score": 5,
        "topic": "第三章 不定积分",
        "stem": "计算 ∫x cos x² dx。",
        "options": [],
        "answer": null,
        "reference": "令 u=x²，du=2x dx，原式=(1/2)∫cos u du=(1/2)sin x²+C。",
        "keywords": [
          "(1/2)sin x²+C",
          "sin x²"
        ],
        "id": "m-eq39"
      },
      {
        "type": "short",
        "source": "真题 · 1A阶段考",
        "difficulty": "基础",
        "score": 5,
        "topic": "第三章 不定积分",
        "stem": "计算 ∫1/(4+x²)dx。",
        "options": [],
        "answer": null,
        "reference": "原式=(1/2)arctan(x/2)+C。",
        "keywords": [
          "(1/2)arctan(x/2)+C",
          "arctan"
        ],
        "id": "m-eq40"
      },
      {
        "type": "short",
        "source": "真题 · 1A阶段考",
        "difficulty": "基础",
        "score": 5,
        "topic": "第三章 不定积分",
        "stem": "计算 ∫ln x dx。",
        "options": [],
        "answer": null,
        "reference": "分部积分：∫ln x dx=x ln x−∫x·(1/x)dx=x ln x−x+C。",
        "keywords": [
          "x ln x−x+C",
          "分部积分"
        ],
        "id": "m-eq41"
      },
      {
        "type": "single",
        "source": "真题 · 1A阶段考",
        "difficulty": "基础",
        "score": 5,
        "topic": "第一章 极限与连续",
        "stem": "计算 lim_{x→+∞} ln x/x=（ ）。",
        "options": [
          "0",
          "1",
          "+∞",
          "∞"
        ],
        "answer": 0,
        "reference": "洛必达法则：lim (1/x)/1=0，故原式为 0。",
        "keywords": [],
        "knowledgeId": "m-k1",
        "id": "m-eq42"
      },
      {
        "type": "single",
        "source": "真题 · 1A阶段考",
        "difficulty": "基础",
        "score": 5,
        "topic": "第二章 导数与微分",
        "stem": "函数 y=x³−3x² 在区间 [−2,4] 上的最小值为（ ）。",
        "options": [
          "−4",
          "−20",
          "16",
          "18"
        ],
        "answer": 1,
        "reference": "y′=3x²−6x=3x(x−2)，驻点 x=0、2。比较 f(−2)=−20，f(0)=0，f(2)=−4，f(4)=16，最小值为 −20。",
        "keywords": [],
        "id": "m-eq43"
      },
      {
        "type": "single",
        "source": "真题 · 1A阶段考",
        "difficulty": "基础",
        "score": 5,
        "topic": "第三章 不定积分",
        "stem": "设 f(x) 的一个原函数为 tan x，则 ∫f(x)dx=（ ）。",
        "options": [
          "sec²x",
          "sec²x+C",
          "tan x",
          "tan x+C"
        ],
        "answer": 3,
        "reference": "由原函数定义，∫f(x)dx=tan x+C。",
        "keywords": [],
        "id": "m-eq44"
      },
      {
        "type": "single",
        "source": "真题 · 1A阶段考",
        "difficulty": "基础",
        "score": 5,
        "topic": "第二章 导数与微分",
        "stem": "设在 (a,b) 内 f′(x)>0，f″(x)>0，则 f(x) 在 (a,b) 内是（ ）。",
        "options": [
          "单调减少的凹曲线",
          "单调增加的凹曲线",
          "单调减少的凸曲线",
          "单调增加的凸曲线"
        ],
        "answer": 1,
        "reference": "f′>0 说明单调增加，f″>0 说明曲线为凹（下凸），故选 B。",
        "keywords": [],
        "id": "m-eq45"
      },
      {
        "type": "single",
        "source": "真题 · 1A阶段考",
        "difficulty": "提高",
        "score": 5,
        "topic": "第二章 导数与微分",
        "stem": "讨论 y=(3/8)x^{8/3}−(3/2)x^{2/3} 的极值，下列说法正确的是（ ）。",
        "options": [
          "x=−1,x=1 为极大值点；x=0 为极小值点",
          "x=−1,x=0 为极小值点；x=1 为极大值点",
          "y=−9/8 为极小值，y=0 为极大值",
          "y=0 为极小值，y=−9/8 为极大值"
        ],
        "answer": 2,
        "reference": "y′=x^{5/3}−x^{−1/3}=x^{−1/3}(x²−1)。x=±1 时 y=−9/8，且为极小值；x=0 时 y=0，且为极大值。",
        "keywords": [],
        "id": "m-eq46"
      },
      {
        "type": "short",
        "source": "真题 · 1A阶段考",
        "difficulty": "基础",
        "score": 10,
        "topic": "第一章 极限与连续",
        "stem": "计算 lim_{x→0}(1/x−1/(e^x−1))。",
        "options": [],
        "answer": null,
        "reference": "通分得 [(e^x−1)−x]/[x(e^x−1)]。分母~x²，分子~x²/2，故极限为 1/2。",
        "keywords": [
          "1/2",
          "通分",
          "洛必达"
        ],
        "id": "m-eq47"
      },
      {
        "type": "short",
        "source": "真题 · 1A阶段考",
        "difficulty": "提高",
        "score": 10,
        "topic": "第一章 极限与连续",
        "stem": "计算 lim_{x→0⁺} x^{sin x}。",
        "options": [],
        "answer": null,
        "reference": "取对数：sin x·ln x→0，故原式=e⁰=1。",
        "keywords": [
          "1",
          "取对数",
          "e^0"
        ],
        "id": "m-eq48"
      },
      {
        "type": "short",
        "source": "真题 · 1A阶段考",
        "difficulty": "基础",
        "score": 10,
        "topic": "第三章 不定积分",
        "stem": "计算 ∫sin³x cos x dx。",
        "options": [],
        "answer": null,
        "reference": "令 u=sin x，原式=∫u³du=(1/4)sin⁴x+C。",
        "keywords": [
          "(1/4)sin⁴x+C",
          "换元"
        ],
        "id": "m-eq49"
      },
      {
        "type": "short",
        "source": "真题 · 1A阶段考",
        "difficulty": "基础",
        "score": 10,
        "topic": "第三章 不定积分",
        "stem": "计算 ∫1/(x²−4x−5)dx。",
        "options": [],
        "answer": null,
        "reference": "1/(x²−4x−5)=1/6[1/(x−5)−1/(x+1)]，积分得 (1/6)ln|(x−5)/(x+1)|+C。",
        "keywords": [
          "(1/6)ln",
          "x−5",
          "x+1"
        ],
        "id": "m-eq50"
      },
      {
        "type": "short",
        "source": "真题 · 1A阶段考",
        "difficulty": "基础",
        "score": 10,
        "topic": "第三章 不定积分",
        "stem": "计算 ∫x e^{−x}dx。",
        "options": [],
        "answer": null,
        "reference": "分部积分：原式=−∫x d(e^{−x})=−x e^{−x}+∫e^{−x}dx=−(x+1)e^{−x}+C。",
        "keywords": [
          "−(x+1)e^{−x}+C",
          "分部积分"
        ],
        "id": "m-eq51"
      },
      {
        "type": "short",
        "source": "真题 · 1A阶段考",
        "difficulty": "基础",
        "score": 10,
        "topic": "第三章 不定积分",
        "stem": "计算 ∫1/(1+√(x+1))dx。",
        "options": [],
        "answer": null,
        "reference": "令 t=√(x+1)，x=t²−1，dx=2t dt，原式=∫2t/(1+t)dt=2t−2ln(1+t)+C=2√(x+1)−2ln(1+√(x+1))+C。",
        "keywords": [
          "2√(x+1)",
          "2ln(1+√(x+1))",
          "换元"
        ],
        "id": "m-eq52"
      },
      {
        "type": "short",
        "source": "真题 · 1A阶段考",
        "difficulty": "基础",
        "score": 10,
        "topic": "第二章 导数与微分",
        "stem": "求函数 f(x)=2x³−6x²+1 的单调区间与极值，以及凹凸区间与拐点。",
        "options": [],
        "answer": null,
        "reference": "f′=6x(x−2)：增区间 (−∞,0)、(2,+∞)，减区间 (0,2)；极大值 f(0)=1，极小值 f(2)=−7。\nf″=12(x−1)：凸区间 (−∞,1)，凹区间 (1,+∞)，拐点 (1,−3)。",
        "keywords": [
          "极大值1",
          "极小值−7",
          "拐点(1,−3)",
          "x=0",
          "x=2"
        ],
        "table": {
          "headers": ["x", "(−∞,0)", "0", "(0,1)", "1", "(1,2)", "2", "(2,+∞)"],
          "rows": [
            ["y′", "+", "0", "−", "−", "−", "0", "+"],
            ["y″", "−", "−", "−", "0", "+", "+", "+"],
            ["y", "↗", "极大值 1", "↘", "拐点 (1,−3)", "↘", "极小值 −7", "↗"]
          ]
        },
        "id": "m-eq53"
      },
      {
        "type": "short",
        "source": "真题 · 1A阶段考",
        "difficulty": "提高",
        "score": 10,
        "topic": "第二章 导数与微分",
        "stem": "求曲线 y=sin3x/x 的渐近线。",
        "options": [],
        "answer": null,
        "reference": "lim_{x→∞}sin3x/x=0，故 y=0 是水平渐近线；lim_{x→0}sin3x/x=3，无垂直渐近线；lim_{x→∞}f(x)/x=0，无斜渐近线。",
        "keywords": [
          "y=0",
          "水平渐近线",
          "无垂直渐近线"
        ],
        "id": "m-eq54"
      },
      {
        "type": "short",
        "source": "真题 · 1A阶段考",
        "difficulty": "提高",
        "score": 10,
        "topic": "第四章 定积分及其应用",
        "stem": "设函数 f(x) 在 [0,a] 上连续，在 (0,a) 内可导，且 f(a)=0。证明：在 (0,a) 内至少存在一点 ξ，使 ξf′(ξ)+2f(ξ)=0。",
        "options": [],
        "answer": null,
        "reference": "令 F(x)=x²f(x)，则 F(0)=0，F(a)=a²f(a)=0。由罗尔定理，存在 ξ∈(0,a) 使 F′(ξ)=ξ²f′(ξ)+2ξf(ξ)=0。因 ξ≠0，两边除以 ξ 得 ξf′(ξ)+2f(ξ)=0。",
        "keywords": [
          "罗尔定理",
          "x²f(x)",
          "ξf′(ξ)+2f(ξ)=0"
        ],
        "id": "m-eq55"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 5,
        "topic": "第六章 空间解析几何",
        "stem": "设 a=(1,−1,2)，b=(−2,0,1)，则 a·b=______。",
        "options": [],
        "answer": null,
        "reference": "a·b=1×(−2)+(−1)×0+2×1=−2+0+2=0。",
        "keywords": [
          "0"
        ],
        "id": "m-eq56"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 5,
        "topic": "第七章 多元函数微分学",
        "stem": "函数 z=arcsin(x/2)+√(x−y) 的定义域为______。",
        "options": [],
        "answer": null,
        "reference": "arcsin(x/2) 要求 |x/2|≤1，即 −2≤x≤2；√(x−y) 要求 x−y≥0，即 y≤x。故定义域为 {−2≤x≤2，y≤x}。",
        "keywords": [
          "−2≤x≤2",
          "y≤x"
        ],
        "id": "m-eq57"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 5,
        "topic": "第八章 多元函数积分学",
        "stem": "二次积分 ∫_0^1 dx∫_0^x f(x,y)dy 交换积分次序后为______。",
        "options": [],
        "answer": null,
        "reference": "积分区域为 0≤x≤1，0≤y≤x，即 0≤y≤1，y≤x≤1，故交换后为 ∫_0^1 dy∫_y^1 f(x,y)dx。",
        "keywords": [
          "∫_0^1 dy∫_y^1 f(x,y)dx",
          "y≤x≤1"
        ],
        "id": "m-eq58"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 5,
        "topic": "第六章 空间解析几何",
        "stem": "已知点 M₁(1,0,0)、M₂(0,2,0)、M₃(0,0,5)，则过 M₁、M₂、M₃ 的平面方程为______。",
        "options": [],
        "answer": null,
        "reference": "平面在三个坐标轴上的截距分别为 1、2、5，由截距式 x/1+y/2+z/5=1，化简得 10x+5y+2z=10。",
        "keywords": [
          "10x+5y+2z=10",
          "截距式"
        ],
        "id": "m-eq59"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 5,
        "topic": "第八章 多元函数积分学",
        "stem": "交换二重积分的积分顺序 ∫_0^1 dx∫_0^x f(x,y)dy=______。",
        "options": [],
        "answer": null,
        "reference": "积分区域 0≤x≤1，0≤y≤x 等价于 0≤y≤1，y≤x≤1，故为 ∫_0^1 dy∫_y^1 f(x,y)dx。",
        "keywords": [
          "∫_0^1 dy∫_y^1 f(x,y)dx"
        ],
        "id": "m-eq60"
      },
      {
        "type": "single",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 5,
        "topic": "第六章 空间解析几何",
        "stem": "曲线 {z=x²，y=0} 绕 Oz 轴旋转后得到的曲面方程为（ ）。",
        "options": [
          "z=x²",
          "z=x²+y²",
          "z²=x²",
          "z²=x²+y²"
        ],
        "answer": 1,
        "reference": "曲线 z=x² 在 y=0 平面内，绕 Oz 轴旋转时把 x² 换成 x²+y²，得 z=x²+y²。",
        "keywords": [],
        "id": "m-eq61"
      },
      {
        "type": "single",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 5,
        "topic": "第七章 多元函数微分学",
        "stem": "考虑函数 f(x,y) 在点 M(x,y) 处的 4 条性质：①连续；②两个偏导数连续；③两个偏导数存在；④可微。则下列结论正确的是（ ）。",
        "options": [
          "②→④→①",
          "④→②→①",
          "②→③→①",
          "④→①→③"
        ],
        "answer": 0,
        "reference": "偏导数连续 ⇒ 可微 ⇒ 连续，即 ②⇒④⇒①。偏导数存在不能保证连续或可微。",
        "keywords": [],
        "id": "m-eq62"
      },
      {
        "type": "single",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 5,
        "topic": "第七章 多元函数微分学",
        "stem": "设函数 f(x,y,z)=x²+y²+z²，则 grad f(2,−1,1)=（ ）。",
        "options": [
          "(4,−2,2)",
          "(4,2,2)",
          "4",
          "−1"
        ],
        "answer": 0,
        "reference": "grad f=(2x,2y,2z)，代入 (2,−1,1) 得 (4,−2,2)。",
        "keywords": [],
        "id": "m-eq63"
      },
      {
        "type": "single",
        "source": "真题 · 1B1期中",
        "difficulty": "提高",
        "score": 5,
        "topic": "第八章 多元函数积分学",
        "stem": "设 I₁=∬_D (x²+y²)dσ，I₂=∬_D (x²+y²)³dσ，其中 D={(x,y)|x²+y²≤1}，则（ ）。",
        "options": [
          "I₂≤I₁≤π",
          "π≤I₂≤I₁",
          "I₁≤I₂≤π",
          "π≤I₁≤I₂"
        ],
        "answer": 0,
        "reference": "在 D 上 0≤x²+y²≤1，故 (x²+y²)³≤x²+y²，所以 I₂≤I₁。又 I₁=∫_0^{2π}∫_0^1 r²·r dr dθ=2π·(1/4)=π/2≤π，故选 A。",
        "keywords": [],
        "id": "m-eq64"
      },
      {
        "type": "single",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 5,
        "topic": "第六章 空间解析几何",
        "stem": "设 a=(1,1,2)，b=(1,1,−1)，则下列选项正确的是（ ）。",
        "options": [
          "a·b=4",
          "a∥b",
          "a⊥b",
          "a×b=(1,0,1)"
        ],
        "answer": 2,
        "reference": "a·b=1×1+1×1+2×(−1)=0，故 a⊥b。",
        "keywords": [],
        "id": "m-eq65"
      },
      {
        "type": "single",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 5,
        "topic": "第七章 多元函数微分学",
        "stem": "设函数 f(x,y,z)=xy²+yz³，则 grad f(2,−1,1)=（ ）。",
        "options": [
          "(1,−2,1)",
          "(1,−3,−3)",
          "√2/3",
          "−1"
        ],
        "answer": 1,
        "reference": "f_x=y²=1，f_y=2xy+z³=−4+1=−3，f_z=3yz²=−3，故梯度为 (1,−3,−3)。",
        "keywords": [],
        "id": "m-eq66"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 10,
        "topic": "第六章 空间解析几何",
        "stem": "设平面过点 M(1,2,3) 且与直线 {x+y+z=1；x−y+z=0} 垂直，求该平面方程。",
        "options": [],
        "answer": null,
        "reference": "两平面的法向量分别为 (1,1,1)、(1,−1,1)，其叉积 (2,0,−2)∥(1,0,−1) 即为所求平面法向量。平面方程 (x−1)−(z−3)=0，即 x−z+2=0。",
        "keywords": [
          "x−z+2=0",
          "叉积",
          "法向量"
        ],
        "id": "m-eq67"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "已知 z=e^{xy}sin(x+y)，求 ∂z/∂x|_{(0,0)}。",
        "options": [],
        "answer": null,
        "reference": "z_x=y e^{xy}sin(x+y)+e^{xy}cos(x+y)，代入 x=0,y=0 得 0+1=1。",
        "keywords": [
          "1",
          "链式法则"
        ],
        "id": "m-eq68"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "设 z=√(x²+y²)，求 dz|_{(1,1)}。",
        "options": [],
        "answer": null,
        "reference": "z_x=x/√(x²+y²)=1/√2，z_y=y/√(x²+y²)=1/√2，故 dz=(dx+dy)/√2。",
        "keywords": [
          "(dx+dy)/√2",
          "1/√2"
        ],
        "id": "m-eq69"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "提高",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "设 z=f(x+y,xy)，其中 f 具有连续二阶偏导数，求 ∂z/∂x、∂z/∂y、∂²z/∂x∂y。",
        "options": [],
        "answer": null,
        "reference": "z_x=f₁+y f₂，z_y=f₁+x f₂。\nz_xy=f₁₁+x f₁₂+f₂+y(f₂₁+x f₂₂)=f₁₁+(x+y)f₁₂+xy f₂₂+f₂。",
        "keywords": [
          "f₁+y f₂",
          "f₁+x f₂",
          "f₁₁",
          "f₁₂",
          "f₂₂"
        ],
        "id": "m-eq70"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "提高",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "设 z=z(x,y) 是由方程 xy+y²z−xz²=4 所确定的隐函数，求 ∂z/∂x 及 ∂z/∂y。",
        "options": [],
        "answer": null,
        "reference": "令 F=xy+y²z−xz²−4，则 F_x=y−z²，F_y=x+2yz，F_z=y²−2xz。\n∂z/∂x=−(y−z²)/(y²−2xz)，∂z/∂y=−(x+2yz)/(y²−2xz)。",
        "keywords": [
          "y−z²",
          "x+2yz",
          "y²−2xz"
        ],
        "id": "m-eq71"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "求曲线 {x=t；y=t²；z=t³} 在 t=1 处的切线方程及法平面方程。",
        "options": [],
        "answer": null,
        "reference": "t=1 时点为 (1,1,1)，切向量为 (1,2t,3t²)|_{t=1}=(1,2,3)。\n切线：(x−1)/1=(y−1)/2=(z−1)/3；法平面：(x−1)+2(y−1)+3(z−1)=0，即 x+2y+3z=6。",
        "keywords": [
          "(x−1)/1",
          "x+2y+3z=6",
          "切向量"
        ],
        "id": "m-eq72"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "求函数 u=xy²+yz²−zx² 在点 P₀(1,1,1) 处沿 l=(2,2,1) 方向的方向导数。",
        "options": [],
        "answer": null,
        "reference": "grad u=(y²−2zx, 2xy+z², 2yz−x²)，在 P₀ 为 (−1,3,1)。单位方向 (2/3,2/3,1/3)，方向导数=(−2+6+1)/3=5/3。",
        "keywords": [
          "5/3",
          "梯度",
          "单位向量"
        ],
        "id": "m-eq73"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "求函数 f(x,y)=x²+xy+y²−2x−y+2 的极值。",
        "options": [],
        "answer": null,
        "reference": "f_x=2x+y−2=0，f_y=x+2y−1=0，解得 x=1，y=0。A=f_xx=2，B=f_xy=1，C=f_yy=2，AC−B²=3>0 且 A>0，故在 (1,0) 取极小值 f(1,0)=1。",
        "keywords": [
          "(1,0)",
          "极小值1",
          "AC−B²"
        ],
        "id": "m-eq74"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 10,
        "topic": "第八章 多元函数积分学",
        "stem": "计算二重积分 ∬_D (x+y)dxdy，其中 D 是由 y=x² 和 y=1 围成的平面区域。",
        "options": [],
        "answer": null,
        "reference": "D：−1≤x≤1，x²≤y≤1。∬(x+y)dσ=∫_{−1}^1[x(1−x²)+(1−x⁴)/2]dx。x 的奇次项积分为 0，故原式=∫_{−1}^1(1−x⁴)/2 dx=4/5。",
        "keywords": [
          "4/5",
          "先y后x"
        ],
        "id": "m-eq75"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 10,
        "topic": "第八章 多元函数积分学",
        "stem": "计算二重积分 ∬_D (x²+y²)dxdy，其中 D={(x,y)|x²+y²≤1}。",
        "options": [],
        "answer": null,
        "reference": "用极坐标：∫_0^{2π}∫_0^1 r²·r dr dθ=2π·(1/4)=π/2。",
        "keywords": [
          "π/2",
          "极坐标"
        ],
        "id": "m-eq76"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "求函数 z=e^{x−2y} 在点 (1,0) 处的全微分 dz|_{(1,0)}。",
        "options": [],
        "answer": null,
        "reference": "z_x=e^{x−2y}，z_y=−2e^{x−2y}，在 (1,0) 处分别为 e、−2e，故 dz=e dx−2e dy。",
        "keywords": [
          "e dx−2e dy",
          "全微分"
        ],
        "id": "m-eq77"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 10,
        "topic": "第六章 空间解析几何",
        "stem": "求过点 M(2,2,7) 且与直线 {x−2y+z+3=0；x+y−3z−2=0} 平行的直线方程。",
        "options": [],
        "answer": null,
        "reference": "两平面法向量 (1,−2,1)、(1,1,−3)，叉积为 (5,4,3)，即为所求直线方向。直线方程：(x−2)/5=(y−2)/4=(z−7)/3。",
        "keywords": [
          "(x−2)/5",
          "(y−2)/4",
          "(z−7)/3"
        ],
        "id": "m-eq78"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "提高",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "设二元函数 z=f(x,y) 由方程 sin y+e^x−xy²+z²=5 确定，求 ∂z/∂x，∂z/∂y。",
        "options": [],
        "answer": null,
        "reference": "令 F=sin y+e^x−xy²+z²−5，F_x=e^x−y²，F_y=cos y−2xy，F_z=2z。\n∂z/∂x=−(e^x−y²)/(2z)，∂z/∂y=−(cos y−2xy)/(2z)。",
        "keywords": [
          "e^x−y²",
          "cos y−2xy",
          "2z"
        ],
        "id": "m-eq79"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "提高",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "设 z=f(xy,x²+y²)，其中 f 具有连续二阶偏导数，求 ∂z/∂x、∂²z/∂x∂y。",
        "options": [],
        "answer": null,
        "reference": "z_x=y f₁+2x f₂。\nz_xy=f₁+y(x f₁₁+2y f₁₂)+2x(x f₂₁+2y f₂₂)=f₁+xy f₁₁+2(x²+y²)f₁₂+4xy f₂₂。",
        "keywords": [
          "y f₁+2x f₂",
          "f₁",
          "f₁₁",
          "f₁₂",
          "f₂₂"
        ],
        "id": "m-eq80"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "求曲面 z=x²+y²−3 在点 M(1,1,−1) 处的切平面和法线方程。",
        "options": [],
        "answer": null,
        "reference": "令 F=x²+y²−z−3，法向量 (2x,2y,−1)|_M=(2,2,−1)。\n切平面：2(x−1)+2(y−1)−(z+1)=0，即 2x+2y−z=5；\n法线：(x−1)/2=(y−1)/2=(z+1)/(−1)。",
        "keywords": [
          "2x+2y−z=5",
          "法向量(2,2,−1)",
          "法线"
        ],
        "id": "m-eq81"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "已知 u=x²+y²+z²+3xz，求 u 在点 P₀(1,1,1) 沿方向 l=(1,2,2) 的方向导数。",
        "options": [],
        "answer": null,
        "reference": "grad u=(2x+3z,2y,2z+3x)，在 P₀ 为 (5,2,5)。单位方向 (1/3,2/3,2/3)，方向导数=(5+4+10)/3=19/3。",
        "keywords": [
          "19/3",
          "梯度",
          "单位向量"
        ],
        "id": "m-eq82"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "提高",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "求函数 f(x,y)=x³+y³−3xy 的极值。",
        "options": [],
        "answer": null,
        "reference": "f_x=3x²−3y=0，f_y=3y²−3x=0，得 (0,0) 与 (1,1)。\n(0,0) 处 AC−B²=−9<0，非极值；(1,1) 处 A=6，B=−3，C=6，AC−B²=27>0 且 A>0，取极小值 f(1,1)=−1。",
        "keywords": [
          "(1,1)",
          "极小值−1",
          "AC−B²"
        ],
        "id": "m-eq83"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 10,
        "topic": "第八章 多元函数积分学",
        "stem": "求二重积分 ∬_D xy dxdy，其中 D 由抛物线 y=x² 和直线 y=2x 所围成。",
        "options": [],
        "answer": null,
        "reference": "交点 x=0、2，D：0≤x≤2，x²≤y≤2x。原式=∫_0^2 x[(2x)²−x⁴]/2 dx=(1/2)∫_0^2(4x³−x⁵)dx=(1/2)(16−32/3)=8/3。",
        "keywords": [
          "8/3",
          "先y后x"
        ],
        "id": "m-eq84"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "提高",
        "score": 10,
        "topic": "第八章 多元函数积分学",
        "stem": "求二重积分 ∬_D (1+xy)/(1+x²+y²)dxdy，其中 D 由曲线 x²+y²=1 围成。",
        "options": [],
        "answer": null,
        "reference": "xy/(1+x²+y²) 关于 x 为奇函数，积分为 0。余下用极坐标：∫_0^{2π}∫_0^1 r/(1+r²)dr dθ=2π·(1/2)ln2=π ln2。",
        "keywords": [
          "πln2",
          "奇偶性",
          "极坐标"
        ],
        "id": "m-eq85"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "基础",
        "score": 10,
        "topic": "第八章 多元函数积分学",
        "stem": "求三重积分 ∭_Ω xyz dxdydz，其中 Ω={(x,y,z)|0≤x≤1,0≤y≤1,0≤z≤1}。",
        "options": [],
        "answer": null,
        "reference": "被积函数可分离：∫_0^1x dx·∫_0^1y dy·∫_0^1z dz=(1/2)³=1/8。",
        "keywords": [
          "1/8",
          "分离变量"
        ],
        "id": "m-eq86"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "提高",
        "score": 10,
        "topic": "第八章 多元函数积分学",
        "stem": "求三重积分 ∭_Ω (x²+y²+z²)dxdydz，其中 Ω={(x,y,z)|√(x²+y²)≤z≤√(1−x²−y²)}。",
        "options": [],
        "answer": null,
        "reference": "区域为锥面 φ=π/4 与单位球面所围。用球坐标：∫_0^{2π}dθ∫_0^{π/4}sinφ dφ∫_0^1 r⁴dr=2π(1−√2/2)(1/5)=(2π/5)(1−√2/2)。",
        "keywords": [
          "(2π/5)(1−√2/2)",
          "球坐标"
        ],
        "id": "m-eq87"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期中",
        "difficulty": "提高",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "求证曲面 F(x−2z,y−3z)=0 上任意一点处的切平面与直线 x/2=y/3=z 平行，其中 F 为可微函数。",
        "options": [],
        "answer": null,
        "reference": "令 u=x−2z，v=y−3z，曲面法向量 n=(F_u,F_v,−2F_u−3F_v)。直线方向为 (2,3,1)，n·(2,3,1)=2F_u+3F_v−2F_u−3F_v=0，故法向量与直线方向垂直，切平面与直线平行。",
        "keywords": [
          "法向量",
          "F_u",
          "F_v",
          "点积为0"
        ],
        "id": "m-eq88"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 10,
        "topic": "第六章 空间解析几何",
        "stem": "求过点 A(1,0,0)、B(0,2,0)、C(0,0,3) 的平面方程。",
        "options": [],
        "answer": null,
        "reference": "由截距式 x/1+y/2+z/3=1，两边乘以 6 得 6x+3y+2z=6。",
        "keywords": [
          "6x+3y+2z=6",
          "截距式"
        ],
        "id": "m-eq89"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 10,
        "topic": "第六章 空间解析几何",
        "stem": "已知 a=3i−k，b=2i−3j+2k，求 a·b 与 a×b。",
        "options": [],
        "answer": null,
        "reference": "a=(3,0,−1)，b=(2,−3,2)。a·b=6+0−2=4；\na×b=(0×2−(−1)×(−3), (−1)×2−3×2, 3×(−3)−0×2)=(−3,−8,−9)。",
        "keywords": [
          "a·b=4",
          "(−3,−8,−9)"
        ],
        "id": "m-eq90"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "设 z=e^{xy}sin x，求 dz|_{(1,1)}。",
        "options": [],
        "answer": null,
        "reference": "z_x=y e^{xy}sin x+e^{xy}cos x，z_y=x e^{xy}sin x。在 (1,1) 处 z_x=e(sin1+cos1)，z_y=e sin1，故 dz=e(sin1+cos1)dx+e sin1 dy。",
        "keywords": [
          "e(sin1+cos1)",
          "e sin1"
        ],
        "id": "m-eq91"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "设 z=e^{xy}cos x，求 dz|_{(1,1)}。",
        "options": [],
        "answer": null,
        "reference": "z_x=y e^{xy}cos x−e^{xy}sin x=e(cos1−sin1)，z_y=x e^{xy}cos x=e cos1，故 dz=e(cos1−sin1)dx+e cos1 dy。",
        "keywords": [
          "e(cos1−sin1)",
          "e cos1"
        ],
        "id": "m-eq92"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "提高",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "设由方程 2x²+y²+z²−2z=0 确定隐函数 z=f(x,y)，求 ∂z/∂x、∂z/∂y 以及 ∂z/∂x|_{(1,1,2)}。",
        "options": [],
        "answer": null,
        "reference": "F=2x²+y²+z²−2z，F_x=4x，F_y=2y，F_z=2z−2。\n∂z/∂x=−4x/(2z−2)=−2x/(z−1)，∂z/∂y=−2y/(2z−2)=−y/(z−1)。\n在 (1,1,2) 处 ∂z/∂x=−2，∂z/∂y=−1。",
        "keywords": [
          "−2x/(z−1)",
          "−y/(z−1)",
          "−2",
          "−1"
        ],
        "id": "m-eq93"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "提高",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "设由方程 x³+y³+z³−5xyz=0 确定隐函数 z=f(x,y)，求 ∂z/∂x 及 ∂z/∂y（取曲面上点 (1,1,2)）。",
        "options": [],
        "answer": null,
        "reference": "F=x³+y³+z³−5xyz，F_x=3x²−5yz，F_y=3y²−5xz，F_z=3z²−5xy。\n∂z/∂x=−(3x²−5yz)/(3z²−5xy)，∂z/∂y=−(3y²−5xz)/(3z²−5xy)。\n在 (1,1,2) 处两式均为 1。",
        "keywords": [
          "3x²−5yz",
          "3z²−5xy",
          "1"
        ],
        "id": "m-eq94"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "求函数 z=x³+y³−3xy 的梯度 grad z(1,1,1)。",
        "options": [],
        "answer": null,
        "reference": "z_x=3x²−3y，z_y=3y²−3x，在 (1,1) 处均为 0，故梯度为 (0,0)。",
        "keywords": [
          "(0,0)",
          "梯度"
        ],
        "id": "m-eq95"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "求函数 u=xy²+z³−3xyz 的梯度 grad u(1,1,1)。",
        "options": [],
        "answer": null,
        "reference": "u_x=y²−3yz=−2，u_y=2xy−3xz=−1，u_z=3z²−3xy=0，故梯度为 (−2,−1,0)。",
        "keywords": [
          "(−2,−1,0)",
          "偏导数"
        ],
        "id": "m-eq96"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "求函数 u=xy²+yz² 在点 P₀(1,1,1) 处沿方向 l=(1,1,1) 的方向导数。",
        "options": [],
        "answer": null,
        "reference": "grad u=(y²,2xy+z²,2yz)，在 P₀ 为 (1,3,2)。单位方向 (1/√3,1/√3,1/√3)，方向导数=(1+3+2)/√3=2√3。",
        "keywords": [
          "2√3",
          "梯度",
          "单位向量"
        ],
        "id": "m-eq97"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "求函数 u=xy²+yz² 在点 P₀(2,−1,1) 处沿方向 l=(2,2,−1) 的方向导数。",
        "options": [],
        "answer": null,
        "reference": "grad u=(y²,2xy+z²,2yz)，在 P₀ 为 (1,−3,−2)。单位方向 (2/3,2/3,−1/3)，方向导数=(2−6+2)/3=−2/3。",
        "keywords": [
          "−2/3",
          "梯度",
          "单位向量"
        ],
        "id": "m-eq98"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "提高",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "求椭球面 x²/4+y²−z²/9=−1 在点 P₀(4,2,−9) 处的切平面和法线方程。",
        "options": [],
        "answer": null,
        "reference": "F=x²/4+y²−z²/9+1，法向量 (x/2,2y,−2z/9)|_{P₀}=(2,4,2)。\n切平面：2(x−4)+4(y−2)+2(z+9)=0，即 x+2y+z+1=0；\n法线：(x−4)/1=(y−2)/2=(z+9)/1。",
        "keywords": [
          "x+2y+z+1=0",
          "法向量(2,4,2)",
          "法线"
        ],
        "id": "m-eq99"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 10,
        "topic": "第七章 多元函数微分学",
        "stem": "求曲面 e^z−z+xy=3 在点 P₀(2,1,0) 处的切平面和法线方程。",
        "options": [],
        "answer": null,
        "reference": "F=e^z−z+xy−3，法向量 (y,x,e^z−1)|_{P₀}=(1,2,0)。\n切平面：(x−2)+2(y−1)=0，即 x+2y−4=0；\n法线：(x−2)/1=(y−1)/2，z=0。",
        "keywords": [
          "x+2y−4=0",
          "法向量(1,2,0)",
          "法线"
        ],
        "id": "m-eq100"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 10,
        "topic": "第八章 多元函数积分学",
        "stem": "计算 ∬_D xy dxdy，其中 D 是由抛物线 y=x² 和 x=1 以及 Ox 轴所围成的有界闭区域。",
        "options": [],
        "answer": null,
        "reference": "D：0≤x≤1，0≤y≤x²。原式=∫_0^1 x·(x⁴/2)dx=(1/2)·(1/6)=1/12。",
        "keywords": [
          "1/12",
          "先y后x"
        ],
        "id": "m-eq101"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 10,
        "topic": "第八章 多元函数积分学",
        "stem": "求二重积分 ∬_D x²y dxdy，其中 D 是由 y=√x 和 y=1 以及 Oy 轴所围成的有界闭区域。",
        "options": [],
        "answer": null,
        "reference": "D：0≤y≤1，0≤x≤y²。原式=∫_0^1∫_0^{y²}x²y dxdy=∫_0^1 y·(y⁶/3)dy=(1/3)·(1/8)=1/24。",
        "keywords": [
          "1/24",
          "先x后y"
        ],
        "id": "m-eq102"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 10,
        "topic": "第八章 多元函数积分学",
        "stem": "计算 ∭_Ω (x²+y²)dv，其中 Ω={(x,y,z)|x²+y²≤z≤1}。",
        "options": [],
        "answer": null,
        "reference": "柱坐标：∫_0^{2π}∫_0^1∫_{r²}^1 r²·r dz dr dθ=2π∫_0^1(r³−r⁵)dr=2π(1/4−1/6)=π/6。",
        "keywords": [
          "π/6",
          "柱坐标"
        ],
        "id": "m-eq103"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 10,
        "topic": "第八章 多元函数积分学",
        "stem": "计算 ∭_Ω √(x²+y²)dv，其中 Ω={(x,y,z)|√(x²+y²)≤z≤1}。",
        "options": [],
        "answer": null,
        "reference": "柱坐标：∫_0^{2π}∫_0^1∫_r^1 r·r dz dr dθ=2π∫_0^1(r²−r³)dr=2π(1/3−1/4)=π/6。",
        "keywords": [
          "π/6",
          "柱坐标"
        ],
        "id": "m-eq104"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 10,
        "topic": "第八章 多元函数积分学",
        "stem": "计算 ∫_L (x²+y²)ds，其中 L：x=2cosθ，y=2sinθ，0≤θ≤π。",
        "options": [],
        "answer": null,
        "reference": "ds=√((−2sinθ)²+(2cosθ)²)dθ=2dθ，x²+y²=4，故原式=∫_0^π 4·2dθ=8π。",
        "keywords": [
          "8π",
          "参数方程"
        ],
        "id": "m-eq105"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 10,
        "topic": "第八章 多元函数积分学",
        "stem": "计算 ∫_L (x²+y²)ds，其中 L：x²+y²=9。",
        "options": [],
        "answer": null,
        "reference": "在 L 上 x²+y²=9，L 为半径 3 的圆，周长 6π，故原式=9·6π=54π。",
        "keywords": [
          "54π",
          "周长"
        ],
        "id": "m-eq106"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "提高",
        "score": 10,
        "topic": "第八章 多元函数积分学",
        "stem": "计算 ∬_Σ (x+y+z)dS，其中 Σ 为圆锥面 z=√(x²+y²) 被 z=0、z=2 所截得的有限部分。",
        "options": [],
        "answer": null,
        "reference": "dS=√2 dxdy，投影 D：r≤2。x、y 的奇函数项积分为 0，余下 ∬ z dS=√2∫_0^{2π}∫_0^2 r·r dr dθ=√2·2π·(8/3)=16√2π/3。",
        "keywords": [
          "16√2π/3",
          "dS=√2dxdy",
          "极坐标"
        ],
        "id": "m-eq107"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "提高",
        "score": 10,
        "topic": "第八章 多元函数积分学",
        "stem": "计算 ∬_Σ (2x+3y+z)dS，其中 Σ 为圆锥面 z=√(x²+y²) 被 z=0、z=1 所截得的有限部分。",
        "options": [],
        "answer": null,
        "reference": "dS=√2 dxdy，投影 D：r≤1。x、y 项积分为 0，余下 √2∫_0^{2π}∫_0^1 r·r dr dθ=√2·2π/3=2√2π/3。",
        "keywords": [
          "2√2π/3",
          "dS=√2dxdy"
        ],
        "id": "m-eq108"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "提高",
        "score": 10,
        "topic": "第八章 多元函数积分学",
        "stem": "计算 ∮_L (x+y)dx−(x−y)dy，其中 L：x²+y²=9 逆时针方向。",
        "options": [],
        "answer": null,
        "reference": "P=x+y，Q=−(x−y)=−x+y，Q_x−P_y=−1−1=−2。由格林公式，原式=−2·面积(D)=−2·9π=−18π。",
        "keywords": [
          "−18π",
          "格林公式"
        ],
        "id": "m-eq109"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "提高",
        "score": 10,
        "topic": "第八章 多元函数积分学",
        "stem": "计算 ∫_L y dx−x dy，其中 L 为 x²+y²=2x 的上半圆弧由 (2,0) 到原点。",
        "options": [],
        "answer": null,
        "reference": "圆心 (1,0)、半径 1，上半圆弧逆时针。由格林公式，Q_x−P_y=−1−1=−2，区域为半圆面积 π/2，故原式=−2·π/2=−π。",
        "keywords": [
          "−π",
          "格林公式",
          "半圆"
        ],
        "id": "m-eq110"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "提高",
        "score": 10,
        "topic": "第八章 多元函数积分学",
        "stem": "计算 ∬_Σ 5x dydz−y dzdx+(z+1)dxdy，其中 Σ 是上半球面 z=√(9−x²−y²) 的上侧。",
        "options": [],
        "answer": null,
        "reference": "补上 z=0 的圆盘取下侧构成闭曲面。散度 5−1+1=5，体积为半球 (2/3)π·27=18π，故闭曲面积分 90π。圆盘上只剩 (z+1)dxdy=1，下侧积分 −9π（注意方向），故原式=90π−9π=81π。",
        "keywords": [
          "81π",
          "高斯公式",
          "补面"
        ],
        "id": "m-eq111"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "提高",
        "score": 10,
        "topic": "第八章 多元函数积分学",
        "stem": "计算 ∬_Σ xz²dydz+(x²y−z³)dzdx+(y²z−1)dxdy，其中 Σ 为 z=√(4−x²−y²) 的下侧。",
        "options": [],
        "answer": null,
        "reference": "散度 z²+x²+y²=r²。补 z=0 圆盘构成闭曲面，∭r²dV=∫_0^{2π}∫_0^{π/2}∫_0^2 r⁴sinφ dr dφ dθ=64π/5。\n圆盘下侧通量为 ∬1dA=4π。设上半球面上侧通量为 Φ，则 Φ+4π=64π/5，Φ=44π/5。Σ 为下侧，故原式=−44π/5。",
        "keywords": [
          "−44π/5",
          "高斯公式",
          "补面"
        ],
        "id": "m-eq112"
      },
      {
        "type": "single",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 5,
        "topic": "第九章 无穷级数",
        "stem": "判别级数 Σ_{n=1}^{∞} 1/n² 的敛散性。",
        "options": [
          "收敛",
          "发散"
        ],
        "answer": 0,
        "reference": "p 级数 Σ1/n^p，p=2>1，收敛。",
        "keywords": [],
        "id": "m-eq113"
      },
      {
        "type": "single",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 5,
        "topic": "第九章 无穷级数",
        "stem": "判别级数 Σ_{n=1}^{∞} 1/(3n−2) 的敛散性。",
        "options": [
          "收敛",
          "发散"
        ],
        "answer": 1,
        "reference": "通项~1/(3n)，与调和级数同阶，发散。",
        "keywords": [],
        "id": "m-eq114"
      },
      {
        "type": "single",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 5,
        "topic": "第九章 无穷级数",
        "stem": "判别级数 Σ_{n=1}^{∞} 1/√n 的敛散性。",
        "options": [
          "收敛",
          "发散"
        ],
        "answer": 1,
        "reference": "p 级数 p=1/2≤1，发散。",
        "keywords": [],
        "id": "m-eq115"
      },
      {
        "type": "single",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 5,
        "topic": "第九章 无穷级数",
        "stem": "判别级数 Σ_{n=1}^{∞} ln(1+1/n) 的敛散性。",
        "options": [
          "收敛",
          "发散"
        ],
        "answer": 1,
        "reference": "ln(1+1/n)~1/n，与调和级数同阶，发散；部分和 ln(n+1)→∞。",
        "keywords": [],
        "id": "m-eq116"
      },
      {
        "type": "single",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 5,
        "topic": "第九章 无穷级数",
        "stem": "判别级数 Σ_{n=1}^{∞} 1/n^π 的敛散性。",
        "options": [
          "收敛",
          "发散"
        ],
        "answer": 0,
        "reference": "p 级数 p=π>1，收敛。",
        "keywords": [],
        "id": "m-eq117"
      },
      {
        "type": "single",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 5,
        "topic": "第九章 无穷级数",
        "stem": "判别级数 Σ_{n=1}^{∞} sin(1/n) 的敛散性。",
        "options": [
          "收敛",
          "发散"
        ],
        "answer": 1,
        "reference": "sin(1/n)~1/n，与调和级数同阶，发散。",
        "keywords": [],
        "id": "m-eq118"
      },
      {
        "type": "single",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 5,
        "topic": "第九章 无穷级数",
        "stem": "判别级数 Σ_{n=1}^{∞} 1/(3n+1) 的敛散性。",
        "options": [
          "收敛",
          "发散"
        ],
        "answer": 1,
        "reference": "通项~1/(3n)，与调和级数同阶，发散。",
        "keywords": [],
        "id": "m-eq119"
      },
      {
        "type": "single",
        "source": "真题 · 1B1期末",
        "difficulty": "基础",
        "score": 5,
        "topic": "第九章 无穷级数",
        "stem": "判别级数 Σ_{n=1}^{∞} (−1)^n/n 的敛散性。",
        "options": [
          "收敛",
          "发散"
        ],
        "answer": 0,
        "reference": "交错级数，通项绝对值 1/n 单调递减趋于 0，由莱布尼茨判别法收敛。",
        "keywords": [],
        "id": "m-eq120"
      },
      {
        "type": "single",
        "source": "真题 · 1B1期末",
        "difficulty": "提高",
        "score": 5,
        "topic": "第九章 无穷级数",
        "stem": "判别级数 Σ_{n=1}^{∞} (−1)^{n−1}/√(n+1) 的敛散性（若收敛，指出绝对还是条件收敛）。",
        "options": [
          "绝对收敛",
          "条件收敛",
          "发散"
        ],
        "answer": 1,
        "reference": "通项绝对值 1/√(n+1) 单调递减趋于 0，原级数收敛；但 Σ1/√(n+1) 为 p=1/2 的 p 级数，发散，故为条件收敛。",
        "keywords": [],
        "id": "m-eq121"
      },
      {
        "type": "single",
        "source": "真题 · 1B1期末",
        "difficulty": "提高",
        "score": 5,
        "topic": "第九章 无穷级数",
        "stem": "判别级数 Σ_{n=1}^{∞} (−1)^{n−1}/√(n³+3) 的敛散性（若收敛，指出绝对还是条件收敛）。",
        "options": [
          "绝对收敛",
          "条件收敛",
          "发散"
        ],
        "answer": 0,
        "reference": "通项绝对值~1/n^{3/2}，Σ1/n^{3/2} 收敛，故原级数绝对收敛。",
        "keywords": [],
        "id": "m-eq122"
      },
      {
        "type": "single",
        "source": "真题 · 1B1期末",
        "difficulty": "提高",
        "score": 5,
        "topic": "第九章 无穷级数",
        "stem": "判别级数 Σ_{n=1}^{∞} (−1)^n sin(π/2^n) 的敛散性（若收敛，指出绝对还是条件收敛）。",
        "options": [
          "绝对收敛",
          "条件收敛",
          "发散"
        ],
        "answer": 0,
        "reference": "|sin(π/2^n)|~π/2^n，而 Σπ/2^n 收敛，故原级数绝对收敛。",
        "keywords": [],
        "id": "m-eq123"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "提高",
        "score": 10,
        "topic": "第九章 无穷级数",
        "stem": "求幂级数 Σ_{n=1}^{∞} x^n/(n·3^n) 的收敛半径、收敛区间、收敛域。",
        "options": [],
        "answer": null,
        "reference": "ρ=lim |a_{n+1}/a_n|=1/3，R=3，收敛区间 (−3,3)。\nx=3 时为 Σ1/n，发散；x=−3 时为 Σ(−1)^n/n，收敛。故收敛域为 [−3,3)。",
        "keywords": [
          "R=3",
          "[−3,3)"
        ],
        "id": "m-eq124"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "提高",
        "score": 10,
        "topic": "第九章 无穷级数",
        "stem": "求幂级数 Σ_{n=1}^{∞} (−1)^n x^n/(n·4^n) 的收敛半径、收敛区间、收敛域。",
        "options": [],
        "answer": null,
        "reference": "ρ=1/4，R=4，收敛区间 (−4,4)。\nx=4 时为 Σ(−1)^n/n，收敛；x=−4 时为 Σ1/n，发散。故收敛域为 (−4,4]。",
        "keywords": [
          "R=4",
          "(−4,4]"
        ],
        "id": "m-eq125"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "提高",
        "score": 10,
        "topic": "第九章 无穷级数",
        "stem": "将函数 f(x)=1/(4−x) 展开为 x−2 的幂级数，并写出收敛域。",
        "options": [],
        "answer": null,
        "reference": "1/(4−x)=1/[2−(x−2)]=(1/2)·1/[1−(x−2)/2]=Σ_{n=0}^{∞}(x−2)^n/2^{n+1}，收敛条件 |x−2|<2，即 0<x<4。",
        "keywords": [
          "Σ(x−2)^n/2^{n+1}",
          "0<x<4",
          "|x−2|<2"
        ],
        "id": "m-eq126"
      },
      {
        "type": "short",
        "source": "真题 · 1B1期末",
        "difficulty": "提高",
        "score": 10,
        "topic": "第九章 无穷级数",
        "stem": "将函数 f(x)=1/(3−x) 展开为 x−1 的幂级数，并写出收敛域。",
        "options": [],
        "answer": null,
        "reference": "1/(3−x)=1/[2−(x−1)]=(1/2)·1/[1−(x−1)/2]=Σ_{n=0}^{∞}(x−1)^n/2^{n+1}，收敛条件 |x−1|<2，即 −1<x<3。",
        "keywords": [
          "Σ(x−1)^n/2^{n+1}",
          "−1<x<3",
          "|x−1|<2"
        ],
        "id": "m-eq127"
      }
  ],
  textbook: {
    examples: [
      {
        id: 'm-exm-1', title: '例 1 · lim(x→∞) 1/x = 0', page: 14, knowledgeId: 'm-k1',
        stem: '证明 lim(x→∞) 1/x = 0。',
        solution: '任给 ε>0，要使 |1/x−0|=1/|x|<ε，只需 |x|>1/ε。取 X=1/ε，当 |x|>X 时，|1/x|<ε，故 lim(x→∞)1/x=0。',
        source: '教材第 14 页'
      },
      {
        id: 'm-exm-2', title: '例 2 · lim(x→x₀) √x = √x₀', page: 15, knowledgeId: 'm-k2',
        stem: '用极限定义证明 lim(x→x₀) √x = √x₀（x₀>0）。',
        solution: '任给 ε>0，取 δ=ε√x₀。当 0<|x−x₀|<δ 时，|√x−√x₀|=|x−x₀|/(√x+√x₀)≤|x−x₀|/√x₀<ε。',
        source: '教材第 15 页'
      },
      {
        id: 'm-exm-3', title: '例 3 · 分段函数的极限', page: 16, knowledgeId: 'm-k3',
        stem: '设 f(x)={1, x<0; x, x≥0}，求 lim(x→0⁻)f(x)、lim(x→0⁺)f(x) 与 lim(x→0)f(x)。',
        solution: '左极限 lim(x→0⁻)f(x)=1；右极限 lim(x→0⁺)f(x)=0。左右极限不等，所以 lim(x→0)f(x) 不存在。',
        source: '教材第 16 页'
      },
      {
        id: 'm-exm-4', title: '例 1 · 多项式极限', page: 21, knowledgeId: 'm-k7',
        stem: '求 lim(x→2)(x²−3x+4)。',
        solution: '由四则运算法则，原式 = lim x² −3lim x + lim 4 = 4−6+4=2。',
        source: '教材第 21 页'
      },
      {
        id: 'm-exm-5', title: '例 2 · 有理式直接代入', page: 21, knowledgeId: 'm-k7',
        stem: '求 lim(x→1)(x+1)/(2x²−x+2)。',
        solution: '分母极限 2−1+2=3≠0，直接代入得 (1+1)/3=2/3。',
        source: '教材第 21 页'
      },
      {
        id: 'm-exm-6', title: '例 3 · 0/0 型因式分解', page: 22, knowledgeId: 'm-k9',
        stem: '求 lim(x→1)(x²+x−2)/(x²−3x+2)。',
        solution: '分子=(x−1)(x+2)，分母=(x−1)(x−2)，约去 x−1，得 lim(x+2)/(x−2)=−3。',
        source: '教材第 22 页'
      },
      {
        id: 'm-exm-7', title: '例 4 · 分母趋于 0 的极限', page: 22, knowledgeId: 'm-k9',
        stem: '求 lim(x→0)(x−1)/(x²+x)。',
        solution: 'x→0 时分母趋于 0，分子趋于 −1≠0，故原极限为 ∞。',
        source: '教材第 22 页'
      },
      {
        id: 'm-exm-8', title: '例 5 · x→∞ 同除最高次幂', page: 22, knowledgeId: 'm-k9',
        stem: '求 lim(x→∞)(x²−x+1)/(2x²+x+2)。',
        solution: '分子分母同除 x²，得 (1−1/x+1/x²)/(2+1/x+2/x²)→1/2。',
        source: '教材第 22 页'
      },
      {
        id: 'm-exm-9', title: '例 6 · 分母次数更高', page: 22, knowledgeId: 'm-k9',
        stem: '求 lim(x→∞)(x+3)/(x²−3x+1)。',
        solution: '分子分母同除 x²，得 (1/x+3/x²)/(1−3/x+1/x²)→0。',
        source: '教材第 22 页'
      },
      {
        id: 'm-exm-10', title: '例 7 · 分子次数更高', page: 22, knowledgeId: 'm-k9',
        stem: '求 lim(x→∞)(x²−x+2)/(x²+1)。',
        solution: '同除 x² 得 (1−1/x+2/x²)/(1+1/x²)→1；结合例 7 的变形可得更高次情形为 ∞。',
        source: '教材第 22—23 页'
      },
      {
        id: 'm-exm-11', title: '例 8 · 通分处理差式', page: 23, knowledgeId: 'm-k10',
        stem: '求 lim(x→2)[x²/(x²−4) − 1/(x−2)]。',
        solution: '通分得 [x²−(x+2)]/[(x−2)(x+2)] = (x−2)(x+1)/[(x−2)(x+2)]，约分后为 (x+1)/(x+2)→3/4。',
        source: '教材第 23 页'
      },
      {
        id: 'm-exm-12', title: '例 9 · 分子有理化', page: 23, knowledgeId: 'm-k10',
        stem: '求 lim(x→0)(√(1+x²)−1)/x²。',
        solution: '分子有理化：[(1+x²)−1]/[x²(√(1+x²)+1)] = 1/(√(1+x²)+1)→1/2。',
        source: '教材第 23 页'
      },
      {
        id: 'm-exm-13', title: '例 1 · 用定义求导数', page: 25, knowledgeId: 'm-k11',
        stem: '用导数定义求 f(x)=x² 在 x=1 处的导数。',
        solution: 'f′(1)=lim(Δx→0)[f(1+Δx)−f(1)]/Δx=lim(Δx→0)[(1+Δx)²−1]/Δx=lim(Δx→0)(2+Δx)=2。',
        source: '教材第 25 页'
      },
      {
        id: 'm-exm-14', title: '例 2 · 切线与法线方程', page: 26, knowledgeId: 'm-k12',
        stem: '求曲线 y=x² 在点 (1,1) 处的切线与法线方程。',
        solution: 'y′=2x，f′(1)=2。切线：y−1=2(x−1)，即 y=2x−1；法线：y−1=−(x−1)/2，即 y=−x/2+3/2。',
        source: '教材第 26 页'
      },
      {
        id: 'm-exm-15', title: '例 3 · 四则运算求导', page: 29, knowledgeId: 'm-k14',
        stem: '求 y=x³−2x²+sin x 的导数。',
        solution: '由和差与基本公式，y′=3x²−4x+cos x。',
        source: '教材第 29 页'
      },
      {
        id: 'm-exm-16', title: '例 4 · 复合函数求导（链式法则）', page: 31, knowledgeId: 'm-k16',
        stem: '求 y=(x²+1)³ 的导数。',
        solution: '令 u=x²+1，则 y=u³。y′=3u²·u′=3(x²+1)²·2x=6x(x²+1)²。',
        source: '教材第 31 页'
      },
      {
        id: 'm-exm-17', title: '例 5 · 隐函数求导', page: 35, knowledgeId: 'm-k20',
        stem: '求由方程 eʸ+xy−e=0 确定的隐函数 y=y(x) 的导数。',
        solution: '方程两边对 x 求导：eʸ·y′+y+x·y′=0，合并得 (eʸ+x)y′=−y，故 y′=−y/(x+eʸ)。',
        source: '教材第 35 页'
      },
      {
        id: 'm-exm-18', title: '例 6 · 参数方程求导', page: 36, knowledgeId: 'm-k21',
        stem: '求摆线 x=a(t−sin t)、y=a(1−cos t) 的 dy/dx。',
        solution: 'dy/dx=(dy/dt)/(dx/dt)=[a sin t]/[a(1−cos t)]=sin t/(1−cos t)=cot(t/2)。',
        source: '教材第 36 页'
      }
    ],
    exercises: [
      {
        id: 'm-exr-1', title: '习题 1-4 · 无穷小与无穷大', page: 19, knowledgeId: 'm-k5', difficulty: '基础',
        stem: '讨论 y=x² 在什么变化过程中为无穷小、在什么过程中为无穷大。',
        reference: '当 x→0 时 y=x²→0，为无穷小；当 x→∞ 时 |x²|→∞，为无穷大。'
      },
      {
        id: 'm-exr-2', title: '习题 1-4 · 证明极限不存在', page: 19, knowledgeId: 'm-k5', difficulty: '提高',
        stem: '证明极限 lim(x→∞) cos x 不存在。',
        reference: '取 xₙ=2nπ→+∞，cos xₙ=1；取 yₙ=2nπ+π→+∞，cos yₙ=−1。两个子列极限不同，故原极限不存在。'
      },
      {
        id: 'm-exr-3', title: '习题 1-4 · 用定义证明', page: 19, knowledgeId: 'm-k2', difficulty: '提高',
        stem: '用极限定义证明 lim(x→2)(2x+1)=5。',
        reference: '任给 ε>0，取 δ=ε/2。当 0<|x−2|<δ 时，|(2x+1)−5|=2|x−2|<ε。'
      },
      {
        id: 'm-exr-4', title: '习题 1-5 · 分式极限', page: 24, knowledgeId: 'm-k9', difficulty: '基础',
        stem: '求 lim(x→1)(x²−1)/(2x²−x−1)。',
        reference: '分子=(x−1)(x+1)，分母=(2x+1)(x−1)，约去 x−1 得 (x+1)/(2x+1)→2/3。'
      },
      {
        id: 'm-exr-5', title: '习题 1-5 · 根式差极限', page: 24, knowledgeId: 'm-k10', difficulty: '提高',
        stem: '求 lim(x→∞)(√(x²+2x)−√(x²−1))。',
        reference: '分子有理化得 (2x+1)/(√(x²+2x)+√(x²−1))，分子分母同除 x 后极限为 1。'
      },
      {
        id: 'm-exr-6', title: '习题 1-5 · 差式通分', page: 24, knowledgeId: 'm-k10', difficulty: '提高',
        stem: '求 lim(x→∞)[x²/(x+1) − x²/(x−1)]。',
        reference: '通分得 x²[(x−1)−(x+1)]/[(x+1)(x−1)] = −2x²/(x²−1)→−2。'
      },
      {
        id: 'm-exr-7', title: '习题 1-5 · 分段函数极限', page: 24, knowledgeId: 'm-k3', difficulty: '综合',
        stem: '设 f(x)={2x²−x, −2≤x≤0; x³, 0<x≤1; 3x+2, 1<x≤3}，求 lim(x→0)f(x) 与 lim(x→1)f(x)。',
        reference: 'x→0：左极限 0、右极限 0，故极限为 0；x→1：左极限 1、右极限 5，左右不等，故 lim(x→1)f(x) 不存在。'
      },
      {
        id: 'm-exr-8', title: '习题 1-5 · 含参数极限', page: 24, knowledgeId: 'm-k9', difficulty: '综合',
        stem: '讨论 lim(x→∞) aˣ/(1+aˣ)（a>0）的取值。',
        reference: 'a>1 时分子分母同除 aˣ，极限为 1；a=1 时为 1/2；0<a<1 时 aˣ→0，极限为 0。'
      },
      {
        id: 'm-exr-9', title: '习题 2-1 · 用定义求导', page: 28, knowledgeId: 'm-k11', difficulty: '基础',
        stem: '用导数定义求 f(x)=x³ 在 x=1 处的导数。',
        reference: 'f′(1)=lim(Δx→0)[(1+Δx)³−1]/Δx=lim(Δx→0)[3Δx+3(Δx)²+(Δx)³]/Δx=lim(3+3Δx+(Δx)²)=3。'
      },
      {
        id: 'm-exr-10', title: '习题 2-2 · 求下列函数的导数', page: 32, knowledgeId: 'm-k17', difficulty: '基础',
        stem: '求 y=x⁴+3x²−ln x+5 的导数。',
        reference: 'y′=4x³+6x−1/x。'
      },
      {
        id: 'm-exr-11', title: '习题 2-3 · 高阶导数', page: 34, knowledgeId: 'm-k18', difficulty: '提高',
        stem: '求 y=eˣ·sin x 的二阶导数 y″。',
        reference: 'y′=eˣ(sin x+cos x)，y″=eˣ(sin x+cos x)+eˣ(cos x−sin x)=2eˣcos x。'
      },
      {
        id: 'm-exr-12', title: '习题 2-4 · 隐函数求导', page: 37, knowledgeId: 'm-k20', difficulty: '提高',
        stem: '求由方程 x²+y²=1 确定的隐函数 y=y(x) 的导数。',
        reference: '两边对 x 求导：2x+2y·y′=0，解得 y′=−x/y（y≠0）。'
      },
      {
        id: 'm-exr-13', title: '习题 2-5 · 微分近似计算', page: 40, knowledgeId: 'm-k22', difficulty: '综合',
        stem: '利用微分近似计算 √(9.02) 的近似值。',
        reference: '取 f(x)=√x，x₀=9，Δx=0.02。f′(x)=1/(2√x)，f′(9)=1/6。√(9.02)≈f(9)+f′(9)·Δx=3+0.02/6≈3.0033。'
      }
    ]
  },
  shortAnswers: {
    high: '极限基本定理：lim f(x)=A 的充要条件是 f(x)=A+α(x)，其中 α(x) 为同一变化过程中的无穷小，即 lim α(x)=0。证明极限时只需证明 f(x)−A 为无穷小，从而把极限问题转化为无穷小分析，简化了 ε-δ 论证。',
    mid: 'lim f(x)=A 等价于 f(x)=A+α(x)，其中 α 是无穷小。这样求极限可以转化为证明 f(x)−A 趋于 0。',
    low: '函数值等于极限值加上一个无穷小。'
  },
  seedMessages: [
    {
      id: 'm-seed-1', authorId: 'p02', authorName: '陈晨', anonymous: true, visibility: 'public',
      body: '老师，x→x₀ 的极限为什么和 f(x₀) 有没有定义无关？教材第 15 页的 f₂(x) 在 x=1 处没有定义，但极限还是 2。',
      questionId: 'm-q1',
      answer: '极限只关心 x 无限接近 x₀ 时的函数值变化趋势，不要求 x 取到 x₀。所以 f 在 x₀ 处是否有定义不影响极限；只要去心邻域内有定义即可。',
      answeredBy: '张老师', createdAt: '11-27 18:30', answeredAt: '11-27 19:02'
    }
  ]
};
