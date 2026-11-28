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
      id: 'm-c1', title: '第一章 函数、极限与连续', meta: '教材 P1—40',
      sections: [
        { id: 'm-c1s1', title: '第一节 函数及其特性', points: ['m-k101', 'm-k102', 'm-k103'] },
        { id: 'm-c1s2', title: '第二节 初等函数', points: ['m-k104', 'm-k105'] },
        { id: 'm-c1s3', title: '第三节 数列的极限', points: ['m-k106', 'm-k107'] },
        { id: 'm-s1', title: '第四节 函数的极限', points: ['m-k1', 'm-k2', 'm-k3', 'm-k4', 'm-k5'] },
        { id: 'm-s2', title: '第五节 极限的运算', points: ['m-k6', 'm-k7', 'm-k8', 'm-k9', 'm-k10'] },
        { id: 'm-c1s6', title: '第六节 极限存在准则，两个重要极限', points: ['m-k108', 'm-k109', 'm-k110'] },
        { id: 'm-c1s7', title: '第七节 无穷小量的比较', points: ['m-k111', 'm-k112'] },
        { id: 'm-c1s8', title: '第八节 函数的连续性', points: ['m-k113', 'm-k114', 'm-k115'] }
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
    },
    {
      id: 'm-c3', title: '第三章 微分中值定理与导数的应用', meta: '教材 P73—122',
      sections: [
        { id: 'm-c3s1', title: '第一节 微分中值定理', points: ['m-k116', 'm-k117', 'm-k118'] },
        { id: 'm-c3s2', title: '第二节 洛必达法则', points: ['m-k119', 'm-k120'] },
        { id: 'm-c3s3', title: '第三节 函数的单调性', points: ['m-k121'] },
        { id: 'm-c3s4', title: '第四节 函数的极值与最值问题', points: ['m-k122', 'm-k123', 'm-k124'] },
        { id: 'm-c3s5', title: '第五节 曲线的凹凸性', points: ['m-k125', 'm-k126'] },
        { id: 'm-c3s6', title: '第六节 函数的作图', points: ['m-k127', 'm-k128'] },
        { id: 'm-c3s7', title: '第七节 曲率', points: ['m-k129', 'm-k130'] }
      ]
    },
    {
      id: 'm-c4', title: '第四章 不定积分', meta: '教材 P124—146',
      sections: [
        { id: 'm-c4s1', title: '第一节 不定积分的概念与性质', points: ['m-k131', 'm-k132'] },
        { id: 'm-c4s2', title: '第二节 换元积分法', points: ['m-k133', 'm-k134'] },
        { id: 'm-c4s3', title: '第三节 分部积分法', points: ['m-k135'] }
      ]
    },
    {
      id: 'm-c5', title: '第五章 定积分及其应用', meta: '教材 P147—190',
      sections: [
        { id: 'm-c5s1', title: '第一节 定积分的概念', points: ['m-k136', 'm-k137'] },
        { id: 'm-c5s2', title: '第二节 定积分的性质、中值定理', points: ['m-k138', 'm-k139'] },
        { id: 'm-c5s3', title: '第三节 微积分基本公式', points: ['m-k140', 'm-k141'] },
        { id: 'm-c5s4', title: '第四节 定积分的换元积分法', points: ['m-k142'] },
        { id: 'm-c5s5', title: '第五节 定积分的分部积分法', points: ['m-k143'] },
        { id: 'm-c5s6', title: '第六节 定积分的应用', points: ['m-k144', 'm-k145', 'm-k146'] },
        { id: 'm-c5s7', title: '第七节 反常积分', points: ['m-k147', 'm-k148'] }
      ]
    },
    {
      id: 'm-c6', title: '第六章 空间解析几何', meta: '教材 P191—233',
      sections: [
        { id: 'm-c6s1', title: '第一节 空间直角坐标系', points: ['m-k149'] },
        { id: 'm-c6s2', title: '第二节 向量的概念与向量的代数表示', points: ['m-k150', 'm-k151'] },
        { id: 'm-c6s3', title: '第三节 向量的数量积与向量积', points: ['m-k152', 'm-k153'] },
        { id: 'm-c6s4', title: '第四节 平面方程', points: ['m-k154', 'm-k155'] },
        { id: 'm-c6s5', title: '第五节 空间直线方程', points: ['m-k156', 'm-k157'] },
        { id: 'm-c6s6', title: '第六节 两类特殊曲面方程及特殊曲线方程', points: ['m-k158', 'm-k159'] },
        { id: 'm-c6s7', title: '第七节 常见的二次曲面', points: ['m-k160'] }
      ]
    },
    {
      id: 'm-c7', title: '第七章 多元函数微分学', meta: '教材 P234—284',
      sections: [
        { id: 'm-c7s1', title: '第一节 多元函数、极限与连续性', points: ['m-k161', 'm-k162'] },
        { id: 'm-c7s2', title: '第二节 偏导数', points: ['m-k163', 'm-k164'] },
        { id: 'm-c7s3', title: '第三节 全微分', points: ['m-k165', 'm-k166'] },
        { id: 'm-c7s4', title: '第四节 多元复合函数的微分法', points: ['m-k167', 'm-k168'] },
        { id: 'm-c7s5', title: '第五节 隐函数的微分法', points: ['m-k169', 'm-k170'] },
        { id: 'm-c7s6', title: '第六节 方向导数与梯度', points: ['m-k171', 'm-k172'] },
        { id: 'm-c7s7', title: '第七节 多元函数微分学的几何应用', points: ['m-k173', 'm-k174'] },
        { id: 'm-c7s8', title: '第八节 多元函数的极值与最值', points: ['m-k175', 'm-k176'] }
      ]
    },
    {
      id: 'm-c8', title: '第八章 多元函数积分学', meta: '教材 P285—351',
      sections: [
        { id: 'm-c8s1', title: '第一节 二重积分的概念与性质', points: ['m-k177', 'm-k178'] },
        { id: 'm-c8s2', title: '第二节 二重积分的计算', points: ['m-k179', 'm-k180'] },
        { id: 'm-c8s3', title: '第三节 三重积分的概念及计算', points: ['m-k181'] },
        { id: 'm-c8s4', title: '第四节 重积分的应用', points: ['m-k182'] },
        { id: 'm-c8s5', title: '第五节 第一类曲线积分', points: ['m-k183'] },
        { id: 'm-c8s6', title: '第六节 第一类曲面积分', points: ['m-k184'] },
        { id: 'm-c8s7', title: '第七节 第二类曲线积分', points: ['m-k185'] },
        { id: 'm-c8s8', title: '第八节 格林公式及其应用', points: ['m-k186', 'm-k187'] },
        { id: 'm-c8s9', title: '第九节 第二类曲面积分', points: ['m-k188'] },
        { id: 'm-c8s10', title: '第十节 高斯公式及其应用', points: ['m-k189'] },
        { id: 'm-c8s11', title: '第十一节 梯度、散度与旋度', points: ['m-k190'] }
      ]
    },
    {
      id: 'm-c9', title: '第九章 无穷级数', meta: '教材 P352—405',
      sections: [
        { id: 'm-c9s1', title: '第一节 数项级数的基本概念与性质', points: ['m-k191', 'm-k192'] },
        { id: 'm-c9s2', title: '第二节 正项级数敛散性的判别法', points: ['m-k193', 'm-k194', 'm-k195'] },
        { id: 'm-c9s3', title: '第三节 交错级数', points: ['m-k196', 'm-k197'] },
        { id: 'm-c9s4', title: '第四节 幂级数的收敛域', points: ['m-k198', 'm-k199'] },
        { id: 'm-c9s5', title: '第五节 函数展开为幂级数', points: ['m-k200', 'm-k201'] },
        { id: 'm-c9s6', title: '第六节 周期函数的傅里叶级数', points: ['m-k202', 'm-k203', 'm-k204'] },
        { id: 'm-c9s7', title: '第七节 有限区间上函数的傅里叶级数', points: ['m-k205', 'm-k206'] }
      ]
    },
    {
      id: 'm-c10', title: '第十章 常微分方程初步', meta: '教材 P406—444',
      sections: [
        { id: 'm-c10s1', title: '第一节 微分方程概述', points: ['m-k207'] },
        { id: 'm-c10s2', title: '第二节 几种常见的一阶微分方程', points: ['m-k208', 'm-k209', 'm-k210', 'm-k211'] },
        { id: 'm-c10s3', title: '第三节 可降阶的高阶微分方程', points: ['m-k212', 'm-k213'] },
        { id: 'm-c10s4', title: '第四节 常系数线性微分方程', points: ['m-k214', 'm-k215', 'm-k216'] },
        { id: 'm-c10s5', title: '第五节 微分方程应用举例', points: ['m-k217'] }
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
    },
    {
      id: 'm-k101', chapterId: 'm-c1', sectionId: 'm-c1s1', title: '函数的概念与两要素',
      summary: '设 D 是非空数集，若存在对应法则 f，使 D 中每个 x 都有唯一确定的 y 与之对应，则称 f 为定义在 D 上的函数，记为 y=f(x)。定义域与对应法则是函数的两个要素。',
      formulas: ['y=f(x)，x∈D（D 为定义域）', '两个函数相同 ⇔ 定义域相同且对应法则相同'],
      params: [],
      page: 1,
      excerpt: '函数的表示法有解析法、表格法和图像法；分段函数在不同区间用不同解析式表示，仍是一个函数。'
    },
    {
      id: 'm-k102', chapterId: 'm-c1', sectionId: 'm-c1s1', title: '函数的几种特性',
      summary: '函数的主要性质包括有界性、单调性、奇偶性和周期性，它们分别从取值范围、变化趋势、对称性和重复性刻画函数。',
      formulas: ['有界：|f(x)|≤M', '单调增：x₁<x₂ ⇒ f(x₁)<f(x₂)', '奇：f(−x)=−f(x)；偶：f(−x)=f(x)', '周期：f(x+T)=f(x)'],
      params: [],
      page: 1,
      excerpt: '奇函数图像关于原点对称，偶函数图像关于 y 轴对称；周期函数在每个长度为周期的区间上图像相同。'
    },
    {
      id: 'm-k103', chapterId: 'm-c1', sectionId: 'm-c1s1', title: '反函数与复合函数',
      summary: '单调函数必有反函数，且反函数与原函数单调性相同；两个函数能复合的条件是内层函数的值域与外层函数的定义域交集非空。',
      formulas: ['y=f(x) 的反函数 x=f⁻¹(y)', '复合函数 y=f(g(x))，定义域由 g 的值域与 f 的定义域交集决定'],
      params: [],
      page: 1,
      excerpt: '反函数图像与原函数图像关于直线 y=x 对称；复合时要注意定义域的收缩。'
    },
    {
      id: 'm-k104', chapterId: 'm-c1', sectionId: 'm-c1s2', title: '基本初等函数',
      summary: '幂函数、指数函数、对数函数、三角函数和反三角函数统称为基本初等函数，是构造其他函数的基础。',
      formulas: ['幂函数 y=x^μ', '指数函数 y=a^x (a>0,a≠1)', '对数函数 y=log_a x', '三角函数与反三角函数'],
      params: [],
      page: 5,
      excerpt: '指数函数与对数函数互为反函数；三角函数具有周期性，反三角函数取主值区间。'
    },
    {
      id: 'm-k105', chapterId: 'm-c1', sectionId: 'm-c1s2', title: '初等函数',
      summary: '初等函数由基本初等函数经过有限次的加、减、乘、除和复合运算得到，并且能用一个解析式子表示。',
      formulas: ['由基本初等函数经有限次四则运算与复合运算而成、可用一个解析式表示的函数'],
      params: [],
      page: 5,
      excerpt: '分段函数一般不是初等函数；本课程研究的函数大多为初等函数。'
    },
    {
      id: 'm-k106', chapterId: 'm-c1', sectionId: 'm-c1s3', title: '数列极限的 ε−N 定义',
      summary: '若对任意给定的正数 ε，总存在正整数 N，使得当 n>N 时，数列的项 x_n 与常数 a 的距离小于 ε，则称 a 为数列 {x_n} 的极限。',
      formulas: ['lim(n→∞) x_n = a ⇔ ∀ε>0，∃N∈N⁺，当 n>N 时恒有 |x_n−a|<ε'],
      params: [],
      page: 10,
      excerpt: 'ε 刻画接近程度，N 刻画从哪一项开始足够接近；定义只要求存在 N，不要求最小的 N。'
    },
    {
      id: 'm-k107', chapterId: 'm-c1', sectionId: 'm-c1s3', title: '收敛数列的性质',
      summary: '收敛数列具有极限唯一性、有界性、保号性，且其任意子列都收敛到相同极限；反之，有界数列未必收敛。',
      formulas: ['收敛数列极限唯一', '收敛数列必有界', '收敛数列具有保号性', '收敛数列的任一子列收敛于同一极限'],
      params: [],
      page: 10,
      excerpt: '若两个子列收敛于不同极限，则原数列发散；这是判断数列发散的常用方法。'
    },
    {
      id: 'm-k108', chapterId: 'm-c1', sectionId: 'm-c1s6', title: '夹逼准则',
      summary: '若数列 {x_n} 被另外两个收敛于同一极限的数列夹住，则 {x_n} 也收敛于该极限；函数极限有完全类似的夹逼准则。',
      formulas: ['若 y_n≤x_n≤z_n 且 lim y_n=lim z_n=a，则 lim x_n=a'],
      params: [],
      page: 23,
      excerpt: '利用夹逼准则求极限的关键是对所求数列进行适当的放缩，使上下界极限相同。'
    },
    {
      id: 'm-k109', chapterId: 'm-c1', sectionId: 'm-c1s6', title: '单调有界准则',
      summary: '单调增加且有上界（或单调减少且有下界）的数列必定收敛；这是证明极限存在的重要准则。',
      formulas: ['单调有界数列必有极限'],
      params: [],
      page: 23,
      excerpt: '常用此准则证明由递推公式给出的数列收敛，再通过递推式求极限。'
    },
    {
      id: 'm-k110', chapterId: 'm-c1', sectionId: 'm-c1s6', title: '两个重要极限',
      summary: '第一个重要极限是 0/0 型，第二个是 1^∞ 型；许多三角函数与幂指函数的极限都可化为这两种形式。',
      formulas: ['lim(x→0) sin x / x = 1', 'lim(x→∞) (1+1/x)^x = e', '等价形式 lim(x→0)(1+x)^(1/x)=e'],
      params: [],
      page: 23,
      excerpt: '使用时要注意自变量的趋向与括号内变量一致，必要时作变量代换。'
    },
    {
      id: 'm-k111', chapterId: 'm-c1', sectionId: 'm-c1s7', title: '无穷小的阶',
      summary: '在同一极限过程中，通过两个无穷小之比的极限，可以比较它们趋于零的快慢，分为高阶、同阶、等价和低阶。',
      formulas: ['lim β/α=0 ⇒ β 是比 α 高阶的无穷小，记 β=o(α)', 'lim β/α=c≠0 ⇒ 同阶；lim β/α=1 ⇒ 等价，记 α~β', 'lim β/α=∞ ⇒ β 是比 α 低阶的无穷小'],
      params: [],
      page: 29,
      excerpt: '等价无穷小是同阶无穷小中比值为 1 的特殊情形，在极限计算中最有用。'
    },
    {
      id: 'm-k112', chapterId: 'm-c1', sectionId: 'm-c1s7', title: '等价无穷小替换',
      summary: '在乘除运算中可用等价无穷小替换以简化极限计算；但在加减运算中一般不能随意替换，需整体考虑。',
      formulas: ['若 α~α′，β~β′，则 lim β/α = lim β′/α′', 'x→0 时常用：sin x~x，tan x~x，arcsin x~x，ln(1+x)~x，e^x−1~x，1−cos x~x²/2，(1+x)^μ−1~μx'],
      params: [],
      page: 29,
      excerpt: '替换的原则是只对因式（乘积或商的因子）作替换，不对和差中的项单独替换。'
    },
    {
      id: 'm-k113', chapterId: 'm-c1', sectionId: 'm-c1s8', title: '连续的定义',
      summary: '函数在一点连续要求：在该点有定义、极限存在、且极限值等于函数值，三者缺一不可。',
      formulas: ['f 在 x₀ 连续 ⇔ lim(x→x₀) f(x)=f(x₀)', '⇔ lim(Δx→0) Δy=0，其中 Δy=f(x₀+Δx)−f(x₀)'],
      params: [],
      page: 32,
      excerpt: '一切初等函数在其定义区间内都是连续的，这为求初等函数的极限提供了直接代入法。'
    },
    {
      id: 'm-k114', chapterId: 'm-c1', sectionId: 'm-c1s8', title: '间断点及其分类',
      summary: '不连续的点称为间断点；按左右极限是否存在，间断点分为第一类和第二类。',
      formulas: ['左右极限都存在 ⇒ 第一类间断点（可去或跳跃）', '至少一侧极限不存在 ⇒ 第二类间断点（无穷或振荡）'],
      params: [],
      page: 32,
      excerpt: '可去间断点可通过补充或修改定义使其连续；跳跃间断点的左右极限存在但不相等。'
    },
    {
      id: 'm-k115', chapterId: 'm-c1', sectionId: 'm-c1s8', title: '闭区间上连续函数的性质',
      summary: '闭区间上的连续函数具有有界性、最值性、介值性和零点存在性，这些性质是理论分析和方程求根的基础。',
      formulas: ['有界性与最值定理：闭区间连续函数必有界且取到最大值与最小值', '介值定理：可取到介于 f(a) 与 f(b) 之间的一切值', '零点定理：f(a)·f(b)<0 ⇒ ∃ξ∈(a,b)，f(ξ)=0'],
      params: [],
      page: 32,
      excerpt: '零点定理常用来证明方程在某区间内至少有一个实根。'
    },
    {
      id: 'm-k116', chapterId: 'm-c3', sectionId: 'm-c3s1', title: '罗尔定理',
      summary: '若函数在闭区间连续、开区间可导且端点函数值相等，则在开区间内至少存在一点导数为零。',
      formulas: ['f∈C[a,b]∩D(a,b) 且 f(a)=f(b) ⇒ ∃ξ∈(a,b)，使 f′(ξ)=0'],
      params: [],
      page: 73,
      excerpt: '罗尔定理是拉格朗日中值定理的特例，常用于证明方程 f′(x)=0 根的存在性。'
    },
    {
      id: 'm-k117', chapterId: 'm-c3', sectionId: 'm-c3s1', title: '拉格朗日中值定理',
      summary: '若函数在闭区间连续、开区间可导，则在开区间内至少存在一点，该点切线平行于两端点连线。',
      formulas: ['f∈C[a,b]∩D(a,b) ⇒ ∃ξ∈(a,b)，使 f(b)−f(a)=f′(ξ)(b−a)'],
      params: [],
      page: 73,
      excerpt: '推论：若在区间 I 上 f′(x)≡0，则 f(x) 在 I 上为常数。'
    },
    {
      id: 'm-k118', chapterId: 'm-c3', sectionId: 'm-c3s1', title: '柯西中值定理',
      summary: '柯西中值定理是拉格朗日中值定理在参数方程形式下的推广，是证明洛必达法则的基础。',
      formulas: ['f,g∈C[a,b]∩D(a,b) 且 g′(x)≠0 ⇒ ∃ξ∈(a,b)，使 (f(b)−f(a))/(g(b)−g(a))=f′(ξ)/g′(ξ)'],
      params: [],
      page: 73,
      excerpt: '取 g(x)=x 即得拉格朗日中值定理。'
    },
    {
      id: 'm-k119', chapterId: 'm-c3', sectionId: 'm-c3s2', title: '0/0 型与 ∞/∞ 型',
      summary: '在一定条件下，0/0 型或 ∞/∞ 型未定式的极限等于其分子分母分别求导后的极限。',
      formulas: ['若 lim f=lim g=0（或同为∞），且 lim f′/g′ 存在（或为∞），则 lim f/g=lim f′/g′'],
      params: [],
      page: 82,
      excerpt: '使用前必须先验证是否为 0/0 或 ∞/∞ 型；可连续使用，但每次都要验证。'
    },
    {
      id: 'm-k120', chapterId: 'm-c3', sectionId: 'm-c3s2', title: '其他未定式的转化',
      summary: '其他五种未定式都要先通过代数变形转化为 0/0 或 ∞/∞ 型，再考虑使用洛必达法则。',
      formulas: ['0·∞ 型取倒数化为 0/0 或 ∞/∞', '∞−∞ 型通分或有理化', '0⁰、1^∞、∞⁰ 型取对数化为 0·∞ 型'],
      params: [],
      page: 82,
      excerpt: '1^∞ 型也常用重要极限 lim(1+u)^(1/u)=e 处理。'
    },
    {
      id: 'm-k121', chapterId: 'm-c3', sectionId: 'm-c3s3', title: '单调性的判定',
      summary: '利用导数的符号可以判定函数的单调性：导数正函数增，导数负函数减。',
      formulas: ['在区间 I 上 f′(x)>0 ⇒ f 单调增加', 'f′(x)<0 ⇒ f 单调减少', 'f′(x)≥0（等号仅在有限点成立）⇒ 单调增加'],
      params: [],
      page: 94,
      excerpt: '求单调区间时先求驻点和不可导点，再用这些点划分定义域并判断各区间导数符号。'
    },
    {
      id: 'm-k122', chapterId: 'm-c3', sectionId: 'm-c3s4', title: '极值的定义与必要条件',
      summary: '极值是函数在某点邻域内的局部最大值或最小值；可导函数的极值点必是驻点，但驻点不一定是极值点。',
      formulas: ['极值是局部概念', '若 f 在 x₀ 可导且取极值 ⇒ f′(x₀)=0（驻点）'],
      params: [],
      page: 98,
      excerpt: '不可导点也可能是极值点，需一并考虑。'
    },
    {
      id: 'm-k123', chapterId: 'm-c3', sectionId: 'm-c3s4', title: '极值的充分条件',
      summary: '判定极值可看一阶导数是否变号，或在驻点处用二阶导数符号判断；二阶导数为零时需用更高阶或一阶判别。',
      formulas: ['第一充分条件：f′ 在 x₀ 两侧变号，左正右负为极大，左负右正为极小', '第二充分条件：f′(x₀)=0，f″(x₀)>0 为极小，f″(x₀)<0 为极大'],
      params: [],
      page: 98,
      excerpt: '第二充分条件在 f″(x₀)=0 时失效，应改用第一充分条件。'
    },
    {
      id: 'm-k124', chapterId: 'm-c3', sectionId: 'm-c3s4', title: '闭区间上的最值',
      summary: '求闭区间上连续函数的最值，只需比较所有驻点、不可导点和端点的函数值。',
      formulas: ['比较驻点、不可导点及区间端点处的函数值，最大者为最大值，最小者为最小值'],
      params: [],
      page: 98,
      excerpt: '实际问题中，若区间内只有一个驻点且由题意可知存在最值，则该驻点即为最值点。'
    },
    {
      id: 'm-k125', chapterId: 'm-c3', sectionId: 'm-c3s5', title: '凹凸性的判定',
      summary: '曲线的凹凸性由二阶导数的符号决定：二阶导数正为凹（向上凹），负为凸（向上凸）。',
      formulas: ['在区间 I 上 f″(x)>0 ⇒ 曲线是凹的', 'f″(x)<0 ⇒ 曲线是凸的'],
      params: [],
      page: 106,
      excerpt: '凹曲线的切线在曲线下方，凸曲线的切线在曲线上方。'
    },
    {
      id: 'm-k126', chapterId: 'm-c3', sectionId: 'm-c3s5', title: '拐点',
      summary: '连续曲线上凹弧与凸弧的分界点称为拐点；求拐点需找二阶导数为零或不存在的点，并验证两侧符号改变。',
      formulas: ['拐点是凹凸性发生改变的点', '拐点处 f″(x)=0 或 f″ 不存在，且两侧 f″ 变号'],
      params: [],
      page: 106,
      excerpt: '二阶导数为零只是必要条件，必须验证两侧凹凸性改变。'
    },
    {
      id: 'm-k127', chapterId: 'm-c3', sectionId: 'm-c3s6', title: '渐近线',
      summary: '渐近线刻画曲线在无穷远处或间断点附近的走向，分为水平、铅直和斜渐近线三类。',
      formulas: ['水平渐近线：y=lim(x→∞) f(x)', '铅直渐近线：若 lim(x→x₀) f(x)=∞，则 x=x₀', '斜渐近线：y=kx+b，k=lim f(x)/x，b=lim[f(x)−kx]'],
      params: [],
      page: 112,
      excerpt: '求斜渐近线时两个极限都存在才有斜渐近线。'
    },
    {
      id: 'm-k128', chapterId: 'm-c3', sectionId: 'm-c3s6', title: '函数作图的一般步骤',
      summary: '综合运用单调性、极值、凹凸性、拐点和渐近线，可以较准确地描绘函数的图像。',
      formulas: ['确定定义域、奇偶性、周期性 → 求一阶导数定单调与极值 → 求二阶导数定凹凸与拐点 → 求渐近线 → 描特殊点作图'],
      params: [],
      page: 112,
      excerpt: '作图时先描出极值点、拐点和与坐标轴交点，再结合趋势连线。'
    },
    {
      id: 'm-k129', chapterId: 'm-c3', sectionId: 'm-c3s7', title: '弧微分与曲率',
      summary: '曲率刻画曲线的弯曲程度，等于切线转角对弧长的变化率的绝对值；曲率越大弯曲越厉害。',
      formulas: ['弧微分 ds=√(1+y′²) dx', '曲率 K=|y″|/(1+y′²)^(3/2)', '直线曲率 K=0，圆的曲率 K=1/R'],
      params: [],
      page: 119,
      excerpt: '弧微分公式是计算曲率的基础。'
    },
    {
      id: 'm-k130', chapterId: 'm-c3', sectionId: 'm-c3s7', title: '曲率圆与曲率半径',
      summary: '在曲线某点作曲率圆，其半径等于该点曲率的倒数，圆心为曲率中心；曲率圆与曲线在该点有相同的切线、曲率和凹向。',
      formulas: ['曲率半径 ρ=1/K', '曲率中心 D(α,β)：α=x−y′(1+y′²)/y″，β=y+(1+y′²)/y″'],
      params: [],
      page: 119,
      excerpt: '工程上常用曲率圆在一点附近近似代替曲线。'
    },
    {
      id: 'm-k131', chapterId: 'm-c4', sectionId: 'm-c4s1', title: '原函数与不定积分',
      summary: '函数 f 的全体原函数称为 f 的不定积分；连续函数一定存在原函数。',
      formulas: ['若 F′(x)=f(x)，则 F 为 f 的一个原函数，∫f(x)dx=F(x)+C', '(∫f(x)dx)′=f(x)，∫f′(x)dx=f(x)+C'],
      params: [],
      page: 124,
      excerpt: '不定积分与求导互为逆运算，相差一个积分常数 C。'
    },
    {
      id: 'm-k132', chapterId: 'm-c4', sectionId: 'm-c4s1', title: '基本积分公式与性质',
      summary: '基本积分公式由基本导数公式反推得到，是计算不定积分的基础；不定积分具有线性性质。',
      formulas: ['∫x^μ dx = x^(μ+1)/(μ+1)+C (μ≠−1)', '∫1/x dx=ln|x|+C', '∫e^x dx=e^x+C', '∫k f dx=k∫f dx，∫(f±g)dx=∫f dx±∫g dx'],
      params: [],
      page: 124,
      excerpt: '熟记基本积分表是熟练积分的前提。'
    },
    {
      id: 'm-k133', chapterId: 'm-c4', sectionId: 'm-c4s2', title: '第一类换元法（凑微分）',
      summary: '第一类换元法通过凑出中间变量 u=φ(x) 的微分，将积分化为关于 u 的基本积分。',
      formulas: ['∫f(φ(x))φ′(x)dx = ∫f(u)du (u=φ(x))'],
      params: [],
      page: 130,
      excerpt: '常见凑微分：sin x dx=−d(cos x)，1/x dx=d(ln x)，e^x dx=d(e^x)，2x dx=d(x²)。'
    },
    {
      id: 'm-k134', chapterId: 'm-c4', sectionId: 'm-c4s2', title: '第二类换元法',
      summary: '第二类换元法通过引入新变量 t，将关于 x 的积分化为关于 t 的积分，常用于去根号。',
      formulas: ['∫f(x)dx = ∫f(ψ(t))ψ′(t)dt (x=ψ(t))', '三角代换：√(a²−x²) 令 x=a sin t；√(x²+a²) 令 x=a tan t；√(x²−a²) 令 x=a sec t'],
      params: [],
      page: 130,
      excerpt: '积分结果要代回原变量；三角代换后可借助辅助三角形还原。'
    },
    {
      id: 'm-k135', chapterId: 'm-c4', sectionId: 'm-c4s3', title: '分部积分公式',
      summary: '分部积分法由乘积求导法则反推得到，适用于两类不同函数乘积的积分。',
      formulas: ['∫u dv = uv − ∫v du', '选 u 的经验次序：反三角函数、对数、幂函数、三角、指数（对、反、幂、三、指）'],
      params: [],
      page: 140,
      excerpt: '选择 u 和 dv 的原则是：使 ∫v du 比原积分更易计算。'
    },
    {
      id: 'm-k136', chapterId: 'm-c5', sectionId: 'm-c5s1', title: '定积分的定义',
      summary: '定积分是特殊和式（黎曼和）的极限，几何上表示曲线 y=f(x) 与 x 轴在 [a,b] 上所围面积的代数和。',
      formulas: ['∫_a^b f(x)dx = lim(λ→0) Σ_{i=1}^n f(ξ_i) Δx_i'],
      params: [],
      page: 147,
      excerpt: '定积分的值与积分变量用什么字母无关，只与被积函数和积分区间有关。'
    },
    {
      id: 'm-k137', chapterId: 'm-c5', sectionId: 'm-c5s1', title: '可积的条件',
      summary: '连续函数一定可积；有界且只有有限个第一类间断点的函数也可积。',
      formulas: ['f 在 [a,b] 上连续 ⇒ 可积', 'f 在 [a,b] 上有界且只有有限个第一类间断点 ⇒ 可积'],
      params: [],
      page: 147,
      excerpt: '可积必有界，但有界不一定可积。'
    },
    {
      id: 'm-k138', chapterId: 'm-c5', sectionId: 'm-c5s2', title: '定积分的性质',
      summary: '定积分具有线性性、区间可加性、比较性质和估值性质，是进行积分估计与化简的基础。',
      formulas: ['∫_a^b (f±g)dx = ∫_a^b f dx ± ∫_a^b g dx', '∫_a^b f dx = ∫_a^c f dx + ∫_c^b f dx', '若 f≤g，则 ∫_a^b f dx ≤ ∫_a^b g dx'],
      params: [],
      page: 152,
      excerpt: '规定 ∫_a^a f dx=0，∫_a^b f dx=−∫_b^a f dx。'
    },
    {
      id: 'm-k139', chapterId: 'm-c5', sectionId: 'm-c5s2', title: '积分中值定理',
      summary: '闭区间上连续函数的定积分等于该区间内某点函数值乘以区间长度，该点函数值称为函数在区间上的平均值。',
      formulas: ['f∈C[a,b] ⇒ ∃ξ∈[a,b]，使 ∫_a^b f(x)dx = f(ξ)(b−a)'],
      params: [],
      page: 152,
      excerpt: '积分中值定理在理论证明和积分估计中常用。'
    },
    {
      id: 'm-k140', chapterId: 'm-c5', sectionId: 'm-c5s3', title: '变上限积分及其导数',
      summary: '变上限积分定义的函数是被积连续函数的一个原函数，其导数等于被积函数在上限处的值。',
      formulas: ['Φ(x)=∫_a^x f(t)dt，Φ′(x)=f(x)', 'd/dx ∫_a^{φ(x)} f(t)dt = f(φ(x))·φ′(x)'],
      params: [],
      page: 155,
      excerpt: '当积分上下限都是函数时，用上限导数减下限导数（代入被积函数）。'
    },
    {
      id: 'm-k141', chapterId: 'm-c5', sectionId: 'm-c5s3', title: '牛顿—莱布尼茨公式',
      summary: '微积分基本公式把定积分的计算转化为求原函数在端点的函数值之差，建立了定积分与不定积分的联系。',
      formulas: ['∫_a^b f(x)dx = F(b)−F(a)，其中 F′(x)=f(x)'],
      params: [],
      page: 155,
      excerpt: '使用前提是 F 在 [a,b] 上连续可导且 F′=f。'
    },
    {
      id: 'm-k142', chapterId: 'm-c5', sectionId: 'm-c5s4', title: '定积分换元公式',
      summary: '定积分换元时，积分上下限要相应换成新变量的上下限，求出原函数后不必代回原变量。',
      formulas: ['∫_a^b f(x)dx = ∫_α^β f(φ(t))φ′(t)dt，其中 x=φ(t)，φ(α)=a，φ(β)=b'],
      params: [],
      page: 162,
      excerpt: '换元要注意换限，且代换函数需满足连续可导等条件。'
    },
    {
      id: 'm-k143', chapterId: 'm-c5', sectionId: 'm-c5s5', title: '定积分分部积分公式',
      summary: '定积分的分部积分公式与不定积分类似，只是每一项都带上上下限。',
      formulas: ['∫_a^b u dv = [uv]_a^b − ∫_a^b v du'],
      params: [],
      page: 170,
      excerpt: '常用于含 e^x、sin x、ln x 等的定积分计算。'
    },
    {
      id: 'm-k144', chapterId: 'm-c5', sectionId: 'm-c5s6', title: '平面图形的面积',
      summary: '定积分可求平面图形面积，关键是根据图形选择合适的坐标系和积分变量。',
      formulas: ['直角坐标 A=∫_a^b [f(x)−g(x)]dx', '参数方程 A=∫_α^β ψ(t)φ′(t)dt', '极坐标 A=(1/2)∫_α^β r²(θ)dθ'],
      params: [],
      page: 174,
      excerpt: '求面积时先画图确定积分区间和被积函数（上减下或右减左）。'
    },
    {
      id: 'm-k145', chapterId: 'm-c5', sectionId: 'm-c5s6', title: '旋转体的体积',
      summary: '旋转体体积可用圆盘法（切片）或柱壳法计算；已知平行截面面积时也可积分求体积。',
      formulas: ['绕 x 轴：V=π∫_a^b f²(x)dx', '绕 y 轴（柱壳法）：V=2π∫_a^b x f(x)dx', '平行截面面积 A(x)：V=∫_a^b A(x)dx'],
      params: [],
      page: 174,
      excerpt: '选择积分变量时以计算简便为准。'
    },
    {
      id: 'm-k146', chapterId: 'm-c5', sectionId: 'm-c5s6', title: '平面曲线的弧长',
      summary: '弧长元素 ds=√(dx²+dy²)，对其积分即得曲线弧长。',
      formulas: ['直角坐标 s=∫_a^b √(1+y′²) dx', '参数方程 s=∫_α^β √(φ′²+ψ′²) dt', '极坐标 s=∫_α^β √(r²+r′²) dθ'],
      params: [],
      page: 174,
      excerpt: '弧长公式中被积函数均为正，结果取正值。'
    },
    {
      id: 'm-k147', chapterId: 'm-c5', sectionId: 'm-c5s7', title: '无穷限的反常积分',
      summary: '无穷限反常积分通过取极限定义，极限存在则收敛，否则发散。',
      formulas: ['∫_a^{+∞} f(x)dx = lim(b→+∞) ∫_a^b f(x)dx', '∫_{−∞}^{+∞} f dx = ∫_{−∞}^c f dx + ∫_c^{+∞} f dx', '∫_1^{+∞} 1/x^p dx 收敛 ⇔ p>1'],
      params: [],
      page: 185,
      excerpt: '判断无穷限积分敛散性常用 p 积分作为比较标准。'
    },
    {
      id: 'm-k148', chapterId: 'm-c5', sectionId: 'm-c5s7', title: '无界函数的反常积分（瑕积分）',
      summary: '被积函数在积分区间上无界时，通过在瑕点附近取极限定义反常积分。',
      formulas: ['若 f 在 a 无界：∫_a^b f dx = lim(ε→0⁺) ∫_{a+ε}^b f dx', '∫_0^1 1/x^p dx 收敛 ⇔ p<1'],
      params: [],
      page: 185,
      excerpt: '计算瑕积分前必须先找出瑕点，不能直接用牛顿—莱布尼茨公式。'
    },
    {
      id: 'm-k149', chapterId: 'm-c6', sectionId: 'm-c6s1', title: '空间点的坐标与距离',
      summary: '通过空间直角坐标系，空间中的点与有序实数组建立一一对应，从而可用代数方法研究几何问题。',
      formulas: ['空间点 M 与有序三元组 (x,y,z) 一一对应', '两点距离 |M₁M₂|=√((x₂−x₁)²+(y₂−y₁)²+(z₂−z₁)²)'],
      params: [],
      page: 191,
      excerpt: '坐标轴、坐标面把空间分成八个卦限。'
    },
    {
      id: 'm-k150', chapterId: 'm-c6', sectionId: 'm-c6s2', title: '向量的坐标与线性运算',
      summary: '向量可以用坐标表示，其模等于各坐标平方和开方；向量的加减和数乘都按坐标对应运算。',
      formulas: ['a=(a_x,a_y,a_z)，|a|=√(a_x²+a_y²+a_z²)', 'a±b=(a_x±b_x, a_y±b_y, a_z±b_z)', 'λa=(λa_x, λa_y, λa_z)'],
      params: [],
      page: 196,
      excerpt: '与向量 a 同方向的单位向量 a°=a/|a|。'
    },
    {
      id: 'm-k151', chapterId: 'm-c6', sectionId: 'm-c6s2', title: '方向角与方向余弦',
      summary: '向量与三条坐标轴正向的夹角称为方向角，其余弦称为方向余弦，它们的平方和等于 1。',
      formulas: ['cos²α+cos²β+cos²γ=1', 'a°=(cos α, cos β, cos γ)'],
      params: [],
      page: 196,
      excerpt: '方向余弦完全确定向量的方向。'
    },
    {
      id: 'm-k152', chapterId: 'm-c6', sectionId: 'm-c6s3', title: '数量积（点积）',
      summary: '数量积是一个数，等于两向量模与夹角余弦的乘积；它常用于判断垂直和求投影。',
      formulas: ['a·b=|a||b|cos θ=a_x b_x+a_y b_y+a_z b_z', 'a⊥b ⇔ a·b=0', '投影 Prj_b a = a·b/|b|'],
      params: [],
      page: 203,
      excerpt: '数量积满足交换律和对加法的分配律。'
    },
    {
      id: 'm-k153', chapterId: 'm-c6', sectionId: 'm-c6s3', title: '向量积（叉积）',
      summary: '向量积是一个向量，其模等于以两向量为邻边的平行四边形面积，方向垂直于两向量所在平面。',
      formulas: ['|a×b|=|a||b|sin θ，方向按右手定则', 'a×b = |i  j  k; a_x a_y a_z; b_x b_y b_z|', 'a∥b ⇔ a×b=0'],
      params: [],
      page: 203,
      excerpt: '向量积不满足交换律，a×b=−(b×a)。'
    },
    {
      id: 'm-k154', chapterId: 'm-c6', sectionId: 'm-c6s4', title: '平面的点法式与一般式',
      summary: '平面由其上一点和法向量唯一确定；点法式是最基本的平面方程形式。',
      formulas: ['点法式：A(x−x₀)+B(y−y₀)+C(z−z₀)=0', '一般式：Ax+By+Cz+D=0，法向量 n=(A,B,C)'],
      params: [],
      page: 208,
      excerpt: '一般式中缺哪个变量，平面就平行于哪条坐标轴。'
    },
    {
      id: 'm-k155', chapterId: 'm-c6', sectionId: 'm-c6s4', title: '两平面的夹角与点到平面的距离',
      summary: '两平面的夹角等于其法向量夹角（取锐角）；点到平面距离公式由法向量投影得到。',
      formulas: ['cos θ=|n₁·n₂|/(|n₁||n₂|)', '点 M₀ 到平面距离 d=|Ax₀+By₀+Cz₀+D|/√(A²+B²+C²)'],
      params: [],
      page: 208,
      excerpt: '两平面平行 ⇔ 法向量平行；垂直 ⇔ 法向量点积为零。'
    },
    {
      id: 'm-k156', chapterId: 'm-c6', sectionId: 'm-c6s5', title: '直线的点向式与参数式',
      summary: '空间直线由其上一点和方向向量唯一确定；点向式与参数式可互化。',
      formulas: ['点向式：(x−x₀)/m=(y−y₀)/n=(z−z₀)/p', '参数式：x=x₀+mt，y=y₀+nt，z=z₀+pt'],
      params: [],
      page: 214,
      excerpt: '方向向量 s=(m,n,p) 决定直线的方向。'
    },
    {
      id: 'm-k157', chapterId: 'm-c6', sectionId: 'm-c6s5', title: '直线与直线、直线与平面的夹角',
      summary: '两直线的夹角取其方向向量夹角的锐角；直线与平面的夹角是直线与其在平面上投影的夹角。',
      formulas: ['两直线夹角 cos θ=|s₁·s₂|/(|s₁||s₂|)', '直线与平面夹角 sin φ=|s·n|/(|s||n|)'],
      params: [],
      page: 214,
      excerpt: '直线平行于平面 ⇔ s·n=0；直线垂直于平面 ⇔ s∥n。'
    },
    {
      id: 'm-k158', chapterId: 'm-c6', sectionId: 'm-c6s6', title: '球面与柱面',
      summary: '球面是到定点距离等于定长的点的轨迹；柱面由一条动直线沿定曲线平行移动形成，其方程缺少一个变量。',
      formulas: ['球面：(x−a)²+(y−b)²+(z−c)²=R²', '柱面：方程缺一个变量，如 x²+y²=R² 表示母线平行 z 轴的圆柱面'],
      params: [],
      page: 222,
      excerpt: '缺少哪个变量，柱面的母线就平行于哪条坐标轴。'
    },
    {
      id: 'm-k159', chapterId: 'm-c6', sectionId: 'm-c6s6', title: '旋转曲面',
      summary: '一条平面曲线绕某坐标轴旋转一周形成旋转曲面；旋转时把曲线方程中与轴同名的变量不变，另一变量换成到该轴的距离。',
      formulas: ['yOz 平面曲线 f(y,z)=0 绕 z 轴旋转：f(±√(x²+y²), z)=0'],
      params: [],
      page: 222,
      excerpt: '常见旋转曲面有旋转抛物面、圆锥面、旋转单叶双曲面等。'
    },
    {
      id: 'm-k160', chapterId: 'm-c6', sectionId: 'm-c6s7', title: '椭球面、抛物面、双曲面',
      summary: '二次曲面是三元二次方程表示的曲面，常用截痕法（用坐标面或平行平面截曲面）研究其形状。',
      formulas: ['椭球面：x²/a²+y²/b²+z²/c²=1', '椭圆抛物面：z=x²/a²+y²/b²', '单叶双曲面：x²/a²+y²/b²−z²/c²=1', '双叶双曲面：x²/a²+y²/b²−z²/c²=−1'],
      params: [],
      page: 227,
      excerpt: '掌握几种标准二次曲面的方程和图形，对后续多元微积分很重要。'
    },
    {
      id: 'm-k161', chapterId: 'm-c7', sectionId: 'm-c7s1', title: '多元函数的概念与定义域',
      summary: '多元函数是一元函数的推广，定义域是平面或空间中的点集；二元函数的图像是空间曲面。',
      formulas: ['z=f(x,y)，(x,y)∈D⊂R²', 'n 元函数 u=f(x₁,…,x_n)'],
      params: [],
      page: 234,
      excerpt: '求二元函数定义域要使解析式有意义，常涉及分母、偶次根号、对数等约束。'
    },
    {
      id: 'm-k162', chapterId: 'm-c7', sectionId: 'm-c7s1', title: '二元极限与连续',
      summary: '二元极限要求点 (x,y) 以任意方式趋于 (x₀,y₀) 时函数都趋于同一值；若沿不同路径极限不同，则极限不存在。',
      formulas: ['lim((x,y)→(x₀,y₀)) f(x,y)=A ⇔ ∀ε>0, ∃δ>0, 当 0<√((x−x₀)²+(y−y₀)²)<δ 时 |f−A|<ε', 'f 在 (x₀,y₀) 连续 ⇔ 极限等于函数值'],
      params: [],
      page: 234,
      excerpt: '有界闭区域上的二元连续函数有最大值、最小值，并有介值性。'
    },
    {
      id: 'm-k163', chapterId: 'm-c7', sectionId: 'm-c7s2', title: '偏导数的定义与计算',
      summary: '偏导数是函数对某一个自变量的变化率，求导时把其余自变量视为常数，按一元函数求导法则计算。',
      formulas: ['f_x(x₀,y₀)=lim(Δx→0) [f(x₀+Δx,y₀)−f(x₀,y₀)]/Δx', '求 ∂z/∂x 时把 y 看作常数对 x 求导'],
      params: [],
      page: 242,
      excerpt: '偏导数存在不能保证函数连续（区别于一元函数）。'
    },
    {
      id: 'm-k164', chapterId: 'm-c7', sectionId: 'm-c7s2', title: '高阶偏导数与混合偏导数',
      summary: '高阶偏导数是对偏导函数再求偏导；当混合偏导数连续时，与求导次序无关。',
      formulas: ['二阶偏导数：f_xx, f_yy, f_xy, f_yx', '若 f_xy 与 f_yx 连续，则 f_xy=f_yx'],
      params: [],
      page: 242,
      excerpt: '混合偏导相等是化简二阶偏导计算的重要依据。'
    },
    {
      id: 'm-k165', chapterId: 'm-c7', sectionId: 'm-c7s3', title: '全微分的定义',
      summary: '若函数的全增量可表示为自变量增量的线性主部加高阶无穷小，则函数可微，线性主部称为全微分。',
      formulas: ['若 Δz=AΔx+BΔy+o(ρ)（ρ=√(Δx²+Δy²)），则 dz=AΔx+BΔy=f_x dx+f_y dy'],
      params: [],
      page: 248,
      excerpt: '一元函数在某点可导即可微，多元函数偏导存在只是可微的必要条件。'
    },
    {
      id: 'm-k166', chapterId: 'm-c7', sectionId: 'm-c7s3', title: '可微、偏导存在与连续的关系',
      summary: '多元函数中，可微、偏导存在、连续三者关系比一元复杂：可微最强，偏导连续可推出可微。',
      formulas: ['可微 ⇒ 偏导存在且连续 ⇒ 可微（偏导连续是充分条件）', '可微 ⇒ 连续', '偏导存在 ⇏ 连续，也 ⇏ 可微'],
      params: [],
      page: 248,
      excerpt: '判断可微通常先求偏导，再验证其连续性。'
    },
    {
      id: 'm-k167', chapterId: 'm-c7', sectionId: 'm-c7s4', title: '链式法则',
      summary: '多元复合函数求偏导遵循链式法则：对每个中间变量求导再乘以该中间变量对自变量的偏导，然后相加。',
      formulas: ['z=f(u,v), u=φ(x,y), v=ψ(x,y)：∂z/∂x=∂z/∂u·∂u/∂x+∂z/∂v·∂v/∂x', '∂z/∂y=∂z/∂u·∂u/∂y+∂z/∂v·∂v/∂y'],
      params: [],
      page: 252,
      excerpt: '画变量关系图有助于写出正确的链式公式。'
    },
    {
      id: 'm-k168', chapterId: 'm-c7', sectionId: 'm-c7s4', title: '全导数',
      summary: '当中间变量都只是同一个自变量的函数时，得到全导数，是一元函数的导数。',
      formulas: ['z=f(u,v), u=u(t), v=v(t)：dz/dt=∂z/∂u·du/dt+∂z/∂v·dv/dt'],
      params: [],
      page: 252,
      excerpt: '全导数公式可推广到多个中间变量的情形。'
    },
    {
      id: 'm-k169', chapterId: 'm-c7', sectionId: 'm-c7s5', title: '一个方程确定的隐函数',
      summary: '由方程 F(x,y,z)=0 确定的隐函数 z=z(x,y)，其偏导数可用 F 的偏导数之比（带负号）求得。',
      formulas: ['F(x,y)=0：dy/dx=−F_x/F_y', 'F(x,y,z)=0：∂z/∂x=−F_x/F_z，∂z/∂y=−F_y/F_z'],
      params: [],
      page: 260,
      excerpt: '使用公式的前提是相应的分母偏导数不为零（隐函数存在定理）。'
    },
    {
      id: 'm-k170', chapterId: 'm-c7', sectionId: 'm-c7s5', title: '方程组确定的隐函数',
      summary: '由方程组确定多个隐函数时，可用雅可比行列式按克莱姆法则求各偏导数。',
      formulas: ['用雅可比行列式 J=∂(F,G)/∂(u,v) 求解偏导数'],
      params: [],
      page: 260,
      excerpt: '雅可比行列式不为零是隐函数组存在的条件。'
    },
    {
      id: 'm-k171', chapterId: 'm-c7', sectionId: 'm-c7s6', title: '方向导数',
      summary: '方向导数是函数沿指定方向的变化率，等于函数对各坐标的偏导数与该方向余弦乘积之和。',
      formulas: ['∂f/∂l = f_x cos α + f_y cos β + f_z cos γ（cos α,cos β,cos γ 为方向 l 的方向余弦）'],
      params: [],
      page: 264,
      excerpt: '偏导数是沿坐标轴方向的方向导数。'
    },
    {
      id: 'm-k172', chapterId: 'm-c7', sectionId: 'm-c7s6', title: '梯度',
      summary: '梯度是一个向量，其方向是函数增长最快的方向，其模是最大方向导数；负梯度方向是函数下降最快的方向。',
      formulas: ['grad f = (f_x, f_y, f_z)', '方向导数 ∂f/∂l = grad f · l°，最大值为 |grad f|，沿梯度方向取得'],
      params: [],
      page: 264,
      excerpt: '梯度方向与等值面（线）垂直。'
    },
    {
      id: 'm-k173', chapterId: 'm-c7', sectionId: 'm-c7s7', title: '空间曲线的切线与法平面',
      summary: '空间曲线的切线方向向量由参数方程的导数给出；过切点且垂直于切线的平面称为法平面。',
      formulas: ['曲线 x=φ(t),y=ψ(t),z=ω(t) 在 t₀ 处切向量 T=(φ′(t₀),ψ′(t₀),ω′(t₀))'],
      params: [],
      page: 268,
      excerpt: '切线方程用点向式，法平面方程用点法式。'
    },
    {
      id: 'm-k174', chapterId: 'm-c7', sectionId: 'm-c7s7', title: '曲面的切平面与法线',
      summary: '曲面的切平面法向量等于函数 F 的梯度；过切点且垂直于切平面的直线称为法线。',
      formulas: ['曲面 F(x,y,z)=0 在 M₀ 处法向量 n=(F_x,F_y,F_z)|_{M₀}', '切平面：F_x(x−x₀)+F_y(y−y₀)+F_z(z−z₀)=0'],
      params: [],
      page: 268,
      excerpt: '若曲面由 z=f(x,y) 给出，可令 F=f(x,y)−z 求法向量。'
    },
    {
      id: 'm-k175', chapterId: 'm-c7', sectionId: 'm-c7s8', title: '无条件极值',
      summary: '多元函数极值点必为驻点或偏导不存在的点；在驻点处用二阶偏导数构成的判别式判断是否取极值。',
      formulas: ['驻点：f_x=f_y=0', '判别式 Δ=AC−B²（A=f_xx, B=f_xy, C=f_yy）：Δ>0 且 A>0 极小，Δ>0 且 A<0 极大，Δ<0 非极值，Δ=0 不定'],
      params: [],
      page: 274,
      excerpt: '判别式为零时二阶判别法失效，需用定义或更高阶方法判断。'
    },
    {
      id: 'm-k176', chapterId: 'm-c7', sectionId: 'm-c7s8', title: '条件极值与拉格朗日乘数法',
      summary: '求带约束条件的极值，可构造拉格朗日函数，将条件极值转化为无条件极值求解。',
      formulas: ['L(x,y,λ)=f(x,y)+λφ(x,y)，令 L_x=L_y=L_λ=0 解得可能极值点'],
      params: [],
      page: 274,
      excerpt: '拉格朗日乘数法可推广到多个变量和多个约束的情形。'
    },
    {
      id: 'm-k177', chapterId: 'm-c8', sectionId: 'm-c8s1', title: '二重积分的定义',
      summary: '二重积分是曲顶柱体体积的代数和，是二元函数在平面区域上的积分。',
      formulas: ['∬_D f(x,y) dσ = lim(λ→0) Σ f(ξ_i,η_i) Δσ_i'],
      params: [],
      page: 285,
      excerpt: '当 f≥0 时，二重积分表示以 D 为底、曲面 z=f(x,y) 为顶的曲顶柱体体积。'
    },
    {
      id: 'm-k178', chapterId: 'm-c8', sectionId: 'm-c8s1', title: '二重积分的性质',
      summary: '二重积分的性质与定积分类似，包括线性性、可加性、比较性和中值定理。',
      formulas: ['线性性质、区域可加性、比较性质、估值定理、积分中值定理：∬_D f dσ = f(ξ,η)·S_D'],
      params: [],
      page: 285,
      excerpt: '利用对称性可简化奇偶函数在对称区域上的积分。'
    },
    {
      id: 'm-k179', chapterId: 'm-c8', sectionId: 'm-c8s2', title: '直角坐标下的计算',
      summary: '二重积分可化为两次定积分（累次积分）计算，关键是根据区域类型确定积分次序和上下限。',
      formulas: ['X 型区域：∫_a^b dx ∫_{φ₁(x)}^{φ₂(x)} f(x,y) dy', 'Y 型区域：∫_c^d dy ∫_{ψ₁(y)}^{ψ₂(y)} f(x,y) dx'],
      params: [],
      page: 289,
      excerpt: '积分次序选择不当会增加计算难度，必要时交换积分次序。'
    },
    {
      id: 'm-k180', chapterId: 'm-c8', sectionId: 'm-c8s2', title: '极坐标下的计算',
      summary: '当积分区域是圆、扇形或被积函数含 x²+y² 时，用极坐标计算更简便，面积元素 dσ=r dr dθ。',
      formulas: ['∬_D f dσ = ∫_α^β dθ ∫_{r₁(θ)}^{r₂(θ)} f(r cosθ, r sinθ) · r dr'],
      params: [],
      page: 289,
      excerpt: '注意极坐标中面积元素多一个因子 r。'
    },
    {
      id: 'm-k181', chapterId: 'm-c8', sectionId: 'm-c8s3', title: '三重积分的计算',
      summary: '三重积分可在直角、柱面或球面坐标系下化为三次积分计算，根据区域形状选择合适坐标系。',
      formulas: ['直角坐标：∭_Ω f(x,y,z) dV', '柱坐标：x=r cosθ, y=r sinθ, z=z，dV=r dr dθ dz', '球坐标：dV=r² sin φ dr dφ dθ'],
      params: [],
      page: 300,
      excerpt: '球坐标中体积元素为 r² sin φ dr dφ dθ。'
    },
    {
      id: 'm-k182', chapterId: 'm-c8', sectionId: 'm-c8s4', title: '重积分的几何与物理应用',
      summary: '重积分可用于计算空间立体体积、物体质量、曲面面积、质心和转动惯量等。',
      formulas: ['体积 V=∭_Ω dV', '质量 M=∭_Ω ρ dV', '曲面面积 A=∬_D √(1+z_x²+z_y²) dσ'],
      params: [],
      page: 310,
      excerpt: '物理应用的关键是写出相应的微元表达式再积分。'
    },
    {
      id: 'm-k183', chapterId: 'm-c8', sectionId: 'm-c8s5', title: '对弧长的曲线积分',
      summary: '第一类曲线积分是对弧长的积分，与曲线方向无关，计算时化为参数 t 的定积分。',
      formulas: ['∫_L f(x,y) ds = ∫_α^β f(φ(t),ψ(t)) √(φ′²(t)+ψ′²(t)) dt'],
      params: [],
      page: 314,
      excerpt: '积分上下限必须满足下限小于上限，且结果与曲线方向无关。'
    },
    {
      id: 'm-k184', chapterId: 'm-c8', sectionId: 'm-c8s6', title: '对面积的曲面积分',
      summary: '第一类曲面积分是对面积的积分，与曲面方向无关，计算时投影到坐标面化为二重积分。',
      formulas: ['∬_Σ f(x,y,z) dS = ∬_D f(x,y,z(x,y)) √(1+z_x²+z_y²) dxdy'],
      params: [],
      page: 319,
      excerpt: '面积元素 dS=√(1+z_x²+z_y²) dxdy。'
    },
    {
      id: 'm-k185', chapterId: 'm-c8', sectionId: 'm-c8s7', title: '对坐标的曲线积分',
      summary: '第二类曲线积分是对坐标的积分，与曲线方向有关，反向时积分变号。',
      formulas: ['∫_L P dx+Q dy = ∫_α^β [P(φ,ψ)φ′+Q(φ,ψ)ψ′] dt', '两类曲线积分关系：∫ P dx+Q dy = ∫ (P cos α+Q cos β) ds'],
      params: [],
      page: 323,
      excerpt: '计算时同样化为参数的定积分，但上下限对应曲线的起点和终点（与方向有关）。'
    },
    {
      id: 'm-k186', chapterId: 'm-c8', sectionId: 'm-c8s8', title: '格林公式',
      summary: '格林公式建立了平面闭曲线上的第二类曲线积分与所围区域上二重积分之间的联系。',
      formulas: ['∮_L P dx+Q dy = ∬_D (∂Q/∂x − ∂P/∂y) dxdy（L 取正向）'],
      params: [],
      page: 330,
      excerpt: '应用格林公式时要注意 L 必须是正向闭合曲线，且 P、Q 在 D 上有连续偏导。'
    },
    {
      id: 'm-k187', chapterId: 'm-c8', sectionId: 'm-c8s8', title: '平面曲线积分与路径无关',
      summary: '在单连通区域内，曲线积分与路径无关等价于被积式是某个函数的全微分，此时积分只与端点有关。',
      formulas: ['∂P/∂y=∂Q/∂x（在单连通域内）⇔ 积分与路径无关 ⇔ ∮_L P dx+Q dy=0 ⇔ 存在 u 使 du=P dx+Q dy'],
      params: [],
      page: 330,
      excerpt: '可利用与路径无关性，选择便于计算的折线路径求积分。'
    },
    {
      id: 'm-k188', chapterId: 'm-c8', sectionId: 'm-c8s9', title: '对坐标的曲面积分',
      summary: '第二类曲面积分是对坐标的积分，与曲面的侧（方向）有关，取相反侧时积分变号。',
      formulas: ['∬_Σ P dydz+Q dzdx+R dxdy', '两类关系：∬ (P cos α+Q cos β+R cos γ) dS'],
      params: [],
      page: 338,
      excerpt: '计算时分别投影到相应坐标面，并注意由曲面侧决定的符号。'
    },
    {
      id: 'm-k189', chapterId: 'm-c8', sectionId: 'm-c8s10', title: '高斯公式',
      summary: '高斯公式建立了闭曲面上的第二类曲面积分与所围空间区域上三重积分之间的联系，是格林公式的空间推广。',
      formulas: ['∯_Σ P dydz+Q dzdx+R dxdy = ∭_Ω (∂P/∂x+∂Q/∂y+∂R/∂z) dV'],
      params: [],
      page: 345,
      excerpt: '应用高斯公式可将复杂的曲面积分转化为三重积分。'
    },
    {
      id: 'm-k190', chapterId: 'm-c8', sectionId: 'm-c8s11', title: '梯度、散度与旋度',
      summary: '梯度、散度、旋度是场论中的三个基本概念：梯度描述标量场变化最快的方向，散度描述向量场的源汇强度，旋度描述向量场的旋转程度。',
      formulas: ['梯度：grad u=(u_x,u_y,u_z)', '散度：div F=∂P/∂x+∂Q/∂y+∂R/∂z', '旋度：rot F=∇×F'],
      params: [],
      page: 350,
      excerpt: '高斯公式用散度表示，斯托克斯公式用旋度表示。'
    },
    {
      id: 'm-k191', chapterId: 'm-c9', sectionId: 'm-c9s1', title: '级数收敛的定义',
      summary: '数项级数的敛散性由其部分和数列的极限决定；级数收敛的必要条件是通项趋于零。',
      formulas: ['级数 Σu_n 收敛 ⇔ 部分和数列 S_n 极限存在', '收敛 ⇒ u_n→0（必要条件，反之不成立）'],
      params: [],
      page: 352,
      excerpt: '通项趋于零不能判定收敛（如调和级数），但通项不趋于零一定发散。'
    },
    {
      id: 'm-k192', chapterId: 'm-c9', sectionId: 'm-c9s1', title: '收敛级数的基本性质',
      summary: '收敛级数满足线性运算，且加括号不改变收敛性及和；但加括号收敛不能推出原级数收敛。',
      formulas: ['线性性质：Σ(ku_n+lv_n)=kΣu_n+lΣv_n', '去掉、增加或改变有限项不改变敛散性', '收敛级数加括号后仍收敛'],
      params: [],
      page: 352,
      excerpt: '利用性质可将复杂级数拆成简单级数判断敛散。'
    },
    {
      id: 'm-k193', chapterId: 'm-c9', sectionId: 'm-c9s2', title: '比较判别法',
      summary: '比较判别法通过与已知敛散性的级数比较来判断，常用比较标准是等比级数和 p 级数。',
      formulas: ['0≤u_n≤v_n：Σv_n 收敛 ⇒ Σu_n 收敛；Σu_n 发散 ⇒ Σv_n 发散', '极限形式：lim u_n/v_n=l（0<l<∞）则同敛散'],
      params: [],
      page: 358,
      excerpt: '极限形式使用更方便，只需比较通项的无穷小阶。'
    },
    {
      id: 'm-k194', chapterId: 'm-c9', sectionId: 'm-c9s2', title: '比值判别法与根值判别法',
      summary: '比值和根值判别法不需要比较级数，直接由通项自身的极限判断，适用于含阶乘或 n 次幂的通项。',
      formulas: ['比值：lim |u_{n+1}/u_n|=ρ，ρ<1 收敛，ρ>1 发散，ρ=1 不定', '根值：lim ⁿ√|u_n|=ρ，结论同比值'],
      params: [],
      page: 358,
      excerpt: '当 ρ=1 时两种判别法失效，需改用比较判别法或其他方法。'
    },
    {
      id: 'm-k195', chapterId: 'm-c9', sectionId: 'm-c9s2', title: 'p 级数',
      summary: 'p 级数是判断正项级数敛散性的重要参照级数，常作为比较判别法的比较对象。',
      formulas: ['Σ_{n=1}^∞ 1/n^p 当 p>1 时收敛，当 p≤1 时发散'],
      params: [],
      page: 358,
      excerpt: 'p=1 时为调和级数，发散；p>1 时收敛。'
    },
    {
      id: 'm-k196', chapterId: 'm-c9', sectionId: 'm-c9s3', title: '莱布尼茨判别法',
      summary: '满足莱布尼茨条件的交错级数收敛，且其和的绝对值不超过首项，余项绝对值不超过下一项。',
      formulas: ['交错级数 Σ(−1)^{n−1}u_n（u_n>0），若 u_n 单调减少且 u_n→0，则级数收敛'],
      params: [],
      page: 366,
      excerpt: '使用时需验证 u_n 单调趋于零两个条件。'
    },
    {
      id: 'm-k197', chapterId: 'm-c9', sectionId: 'm-c9s3', title: '绝对收敛与条件收敛',
      summary: '任意项级数可先取绝对值判断是否绝对收敛；绝对收敛的级数具有重排不变性等良好性质。',
      formulas: ['若 Σ|u_n| 收敛，则 Σu_n 绝对收敛（且必收敛）', '若 Σu_n 收敛但 Σ|u_n| 发散，则称条件收敛'],
      params: [],
      page: 366,
      excerpt: '交错级数常见条件收敛的例子，如 Σ(−1)^{n−1}/n。'
    },
    {
      id: 'm-k198', chapterId: 'm-c9', sectionId: 'm-c9s4', title: '阿贝尔定理与收敛半径',
      summary: '幂级数的收敛域是一个以原点为中心的对称区间（除端点外），收敛半径 R 决定收敛范围。',
      formulas: ['幂级数 Σa_n x^n 在 |x|<R 绝对收敛，在 |x|>R 发散', 'R=lim |a_n/a_{n+1}| 或 R=1/lim ⁿ√|a_n|'],
      params: [],
      page: 372,
      excerpt: '收敛半径可用比值法或根值法由系数求得。'
    },
    {
      id: 'm-k199', chapterId: 'm-c9', sectionId: 'm-c9s4', title: '收敛域的求法',
      summary: '求幂级数收敛域时，先求收敛半径，再单独判断两个端点处数项级数的敛散性。',
      formulas: ['求 R → 检验端点 x=±R 的敛散 → 写出收敛域'],
      params: [],
      page: 372,
      excerpt: '端点处可能收敛也可能发散，必须单独讨论。'
    },
    {
      id: 'm-k200', chapterId: 'm-c9', sectionId: 'm-c9s5', title: '泰勒级数',
      summary: '若函数在某点无穷次可导，可形式上写出其泰勒级数；只有当余项趋于零时，泰勒级数才收敛于函数本身。',
      formulas: ['f(x)=Σ_{n=0}^∞ f^{(n)}(x₀)/n! · (x−x₀)^n', '展开成立 ⇔ 余项 R_n(x)→0 (n→∞)'],
      params: [],
      page: 380,
      excerpt: 'x₀=0 时的泰勒级数称为麦克劳林级数。'
    },
    {
      id: 'm-k201', chapterId: 'm-c9', sectionId: 'm-c9s5', title: '常用函数的幂级数展开',
      summary: '熟记几个基本初等函数的麦克劳林展开，通过代换、逐项求导或逐项积分可得到其他函数的展开。',
      formulas: ['e^x=Σ x^n/n!（−∞<x<∞）', 'sin x=Σ (−1)^n x^{2n+1}/(2n+1)!', '1/(1−x)=Σ x^n（|x|<1）', 'ln(1+x)=Σ (−1)^{n−1} x^n/n（−1<x≤1）'],
      params: [],
      page: 380,
      excerpt: '逐项求导和积分不改变收敛半径，但端点的敛散性可能改变。'
    },
    {
      id: 'm-k202', chapterId: 'm-c9', sectionId: 'm-c9s6', title: '三角级数与傅里叶系数',
      summary: '周期为 2π 的函数可展开为三角级数，其系数由欧拉—傅里叶公式确定。',
      formulas: ['a_n=(1/π)∫_{−π}^π f(x)cos nx dx（n=0,1,2,…）', 'b_n=(1/π)∫_{−π}^π f(x)sin nx dx（n=1,2,…）'],
      params: [],
      page: 390,
      excerpt: 'a₀ 单独计算，其余 a_n、b_n 由积分公式给出。'
    },
    {
      id: 'm-k203', chapterId: 'm-c9', sectionId: 'm-c9s6', title: '收敛定理（狄利克雷）',
      summary: '满足狄利克雷条件（连续或只有有限个第一类间断点，且只有有限个极值点）的函数，其傅里叶级数处处收敛。',
      formulas: ['连续点：级数收敛于 f(x)', '间断点：级数收敛于 [f(x⁻)+f(x⁺)]/2'],
      params: [],
      page: 390,
      excerpt: '在间断点处傅里叶级数收敛于左右极限的平均值。'
    },
    {
      id: 'm-k204', chapterId: 'm-c9', sectionId: 'm-c9s6', title: '奇偶函数的傅里叶级数',
      summary: '奇函数的傅里叶级数是正弦级数，偶函数的是余弦级数，可减少一半的积分计算。',
      formulas: ['奇函数：a_n=0，只含正弦项（正弦级数）', '偶函数：b_n=0，只含余弦项（余弦级数）'],
      params: [],
      page: 390,
      excerpt: '利用对称性判断函数奇偶性能简化系数计算。'
    },
    {
      id: 'm-k205', chapterId: 'm-c9', sectionId: 'm-c9s7', title: '周期为 2l 的傅里叶级数',
      summary: '周期为 2l 的函数可作变量代换化为周期 2π 的情形，得到相应的傅里叶系数公式。',
      formulas: ['a_n=(1/l)∫_{−l}^l f(x)cos(nπx/l) dx，b_n=(1/l)∫_{−l}^l f(x)sin(nπx/l) dx', 'f(x)~a₀/2+Σ[a_n cos(nπx/l)+b_n sin(nπx/l)]'],
      params: [],
      page: 398,
      excerpt: '收敛定理同样适用，在间断点收敛于左右极限的平均值。'
    },
    {
      id: 'm-k206', chapterId: 'm-c9', sectionId: 'm-c9s7', title: '非周期函数的奇延拓与偶延拓',
      summary: '对只定义在有限区间上的函数，可通过奇延拓或偶延拓展开为正弦级数或余弦级数，延拓方式不同得到的级数不同。',
      formulas: ['定义在 [0,l] 上的函数可奇延拓为正弦级数，或偶延拓为余弦级数'],
      params: [],
      page: 398,
      excerpt: '在 (0,l) 内两种展开都收敛于原函数，端点处收敛值需单独验证。'
    },
    {
      id: 'm-k207', chapterId: 'm-c10', sectionId: 'm-c10s1', title: '基本概念',
      summary: '含有未知函数导数或微分的方程称为微分方程；通解含任意常数，特解是满足初始条件的确定解。',
      formulas: ['微分方程的阶：方程中未知函数最高阶导数的阶数', '通解含独立任意常数的个数等于阶数', '特解：满足初始条件的解'],
      params: [],
      page: 406,
      excerpt: '初始条件的个数通常等于方程的阶数。'
    },
    {
      id: 'm-k208', chapterId: 'm-c10', sectionId: 'm-c10s2', title: '可分离变量方程',
      summary: '能化为一端只含 y、另一端只含 x 的方程称为可分离变量方程，两边积分即可求解。',
      formulas: ['dy/dx=f(x)g(y) ⇒ ∫ dy/g(y)=∫ f(x)dx'],
      params: [],
      page: 412,
      excerpt: '分离变量时要注意 g(y)=0 的特解是否丢失。'
    },
    {
      id: 'm-k209', chapterId: 'm-c10', sectionId: 'm-c10s2', title: '齐次方程',
      summary: '齐次方程可通过变量代换 u=y/x 化为可分离变量方程求解。',
      formulas: ['dy/dx=φ(y/x)，令 u=y/x 化为可分离变量方程 x du/dx=φ(u)−u'],
      params: [],
      page: 412,
      excerpt: '有些方程可平移坐标化为齐次方程。'
    },
    {
      id: 'm-k210', chapterId: 'm-c10', sectionId: 'm-c10s2', title: '一阶线性微分方程',
      summary: '一阶线性非齐次方程的解由对应齐次通解加一个特解构成，可用常数变易法或公式法求解。',
      formulas: ['y′+P(x)y=Q(x) ⇒ y=e^{−∫P dx}[∫Q e^{∫P dx} dx + C]'],
      params: [],
      page: 412,
      excerpt: 'Q(x)≡0 时为一阶线性齐次方程，用分离变量法求解。'
    },
    {
      id: 'm-k211', chapterId: 'm-c10', sectionId: 'm-c10s2', title: '全微分方程',
      summary: '若 P dx+Q dy 是某函数的全微分，则该方程为全微分方程，通解为该函数等于任意常数。',
      formulas: ['P dx+Q dy=0 且 ∂P/∂y=∂Q/∂x ⇒ 存在 u(x,y) 使 du=P dx+Q dy，通解 u=C'],
      params: [],
      page: 412,
      excerpt: '不满足全微分条件时，有时可乘积分因子使其化为全微分方程。'
    },
    {
      id: 'm-k212', chapterId: 'm-c10', sectionId: 'm-c10s3', title: 'y^{(n)}=f(x) 型与 y″=f(x,y′) 型（缺 y）',
      summary: '对缺未知函数 y 的高阶方程，可通过令 p=y′ 降低一阶求解。',
      formulas: ['y^{(n)}=f(x) 逐次积分 n 次', 'y″=f(x,y′) 令 p=y′，化为一阶方程 p′=f(x,p)'],
      params: [],
      page: 421,
      excerpt: '每次积分都要引入一个任意常数。'
    },
    {
      id: 'm-k213', chapterId: 'm-c10', sectionId: 'm-c10s3', title: 'y″=f(y,y′) 型（缺 x）',
      summary: '对缺自变量 x 的二阶方程，令 p=y′ 并把 y 视为新的自变量，利用 y″=p dp/dy 降阶。',
      formulas: ['令 p=y′，则 y″=p dp/dy，化为关于 p、y 的一阶方程 p dp/dy=f(y,p)'],
      params: [],
      page: 421,
      excerpt: '降阶后先解出 p 与 y 的关系，再由 dy/dx=p 求出通解。'
    },
    {
      id: 'm-k214', chapterId: 'm-c10', sectionId: 'm-c10s4', title: '线性微分方程解的结构',
      summary: '线性方程解的结构是求解的基础：齐次通解叠加非齐次特解得到非齐次通解。',
      formulas: ['非齐次通解 = 对应齐次通解 + 非齐次一个特解', '齐次方程：y″+p y′+q y=0，特征方程 r²+p r+q=0'],
      params: [],
      page: 426,
      excerpt: '线性无关的齐次解构成通解的基本部分。'
    },
    {
      id: 'm-k215', chapterId: 'm-c10', sectionId: 'm-c10s4', title: '二阶常系数齐次线性方程',
      summary: '二阶常系数齐次方程由特征方程的根的三种情况（相异实根、重根、共轭复根）给出通解。',
      formulas: ['两不等实根 r₁,r₂：y=C₁e^{r₁x}+C₂e^{r₂x}', '重根 r：y=(C₁+C₂x)e^{rx}', '共轭复根 α±βi：y=e^{αx}(C₁cos βx+C₂sin βx)'],
      params: [],
      page: 426,
      excerpt: '特征根的类型决定通解的形式。'
    },
    {
      id: 'm-k216', chapterId: 'm-c10', sectionId: 'm-c10s4', title: '二阶常系数非齐次线性方程（待定系数法）',
      summary: '对右端为多项式乘指数或正余弦的非齐次项，可用待定系数法求特解，特解形式由右端函数和特征根共同决定。',
      formulas: ['f(x)=e^{λx}P_m(x)：设特解 y*=x^k e^{λx}Q_m(x)，k=λ 是特征根的重数', 'f(x)=e^{λx}[P_l cos ωx+P_n sin ωx]：设 y*=x^k e^{λx}[R_m cos ωx+S_m sin ωx]'],
      params: [],
      page: 426,
      excerpt: 'k 的取值：λ±ωi 不是特征根时 k=0，是单根时 k=1。'
    },
    {
      id: 'm-k217', chapterId: 'm-c10', sectionId: 'm-c10s5', title: '微分方程建模',
      summary: '微分方程在物理、生物、经济等领域有广泛应用，建模的关键是根据已知规律建立变量变化率的等量关系。',
      formulas: ['建模步骤：翻译等量关系 → 列微分方程 → 确定定解条件 → 求解并验证', '典型模型：增长/衰减 dy/dt=k y，牛顿冷却定律，机械振动等'],
      params: [],
      page: 434,
      excerpt: '求出解后要结合实际意义检验结果的合理性。'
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
      id: 'm-q8', type: 'judge', stem: '函数在某点连续，则它在该点一定可导。',
      options: [], answer: 1, score: 10, knowledgeId: 'm-k13',
      hints: [
        '先回忆可导与连续的关系：可导必连续，连续未必可导。',
        '可检查图像有尖点的函数，例如 y=|x| 在 x=0 处。',
        '完整解析：题述错误。y=|x| 在 x=0 连续，但左导数为 −1、右导数为 +1，左右导数不等，因此 f′(0) 不存在。'
      ],
      reference: '可导一定连续，但连续不一定可导。反例：f(x)=|x| 在 x=0 处连续，但左导数为 −1、右导数为 +1，所以 f′(0) 不存在。',
      keywords: ['连续', '可导', '左导数', '右导数', '|x|'],
      diagnosis: {
        reason: '把“连续”误认为“可导”的充分条件，忽略了尖点处左右导数可能不相等。',
        advice: '回到教材第 27 页，用 y=|x| 在 x=0 处的左右导数理解“连续未必可导”。',
        similar: '判断：函数在某点可导，则它在该点连续。'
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
