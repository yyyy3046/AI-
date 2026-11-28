window.SUBJECTS = window.SUBJECTS || {};

/* 大学物理：内容按用户提供的教材扫描件（第六章 静电场，教材 P133—173）整理 */
window.SUBJECTS.physics = {
  id: 'physics',
  course: {
    name: '大学物理', code: 'PHYS-101', teacher: '刘老师',
    className: '人工智能 2401 班', studentCount: 24
  },
  courseware: {
    fileName: '大学物理·第六章 静电场（P133-173）.pdf', size: '6.2 MB', pages: 173,
    uploadedAt: '11-27 20:55', status: 'done'
  },
  mindMap: [
    {
      id: 'p-c1', title: '第六章 静电场', meta: '§6-1—§6-5 · 教材 P133—173',
      sections: [
        { id: 'p-s1', title: '§6-1 电场强度', points: ['p-k1', 'p-k2', 'p-k3', 'p-k4', 'p-k5'] },
        { id: 'p-s2', title: '§6-2 高斯定理', points: ['p-k6', 'p-k7', 'p-k8'] },
        { id: 'p-s3', title: '§6-3 电势', points: ['p-k9', 'p-k10', 'p-k11', 'p-k12'] },
        { id: 'p-s4', title: '§6-4 静电场中的导体和电介质', points: ['p-k13', 'p-k14'] },
        { id: 'p-s5', title: '§6-5 电容 电场的能量', points: ['p-k15', 'p-k16'] }
      ]
    }
  ],
  points: [
    {
      id: 'p-k1', chapterId: 'p-c1', sectionId: 'p-s1', title: '电荷与电荷守恒定律',
      summary: '电荷有正负两种，同性相斥、异性相吸；电荷是量子化的，且在孤立系统中电荷的代数和保持不变。',
      formulas: ['e = 1.602×10⁻¹⁹ C（元电荷）', 'Σq = 常量（电荷守恒）'],
      params: [
        { sym: 'e', name: '元电荷', desc: '一个电子或质子所带电量的绝对值，所有带电体电量都是 e 的整数倍' },
        { sym: 'Σq', name: '电荷代数和', desc: '孤立系统内正负电荷电量的代数和，与外界无电荷交换时保持不变' }
      ],
      example: '摩擦起电、感应起电都没有创造或消灭电荷，只是电荷从一个物体转移到另一个物体，总电量不变。',
      page: 134,
      excerpt: '教材第 134 页：电荷守恒定律指出，与外界无电荷交换的系统，正负电荷的代数和在任何物理过程中都保持不变。电荷是量子化的，任何带电体所带电量都是元电荷 e=1.602×10⁻¹⁹ C 的整数倍。'
    },
    {
      id: 'p-k2', chapterId: 'p-c1', sectionId: 'p-s1', title: '库仑定律',
      summary: '真空中两个静止点电荷之间的相互作用力，与电量乘积成正比、与距离平方成反比，方向沿连线。',
      formulas: ['F₂₁ = (1/4πε₀)·(q₁q₂/r²)·eᵣ', 'k = 1/(4πε₀) ≈ 9.0×10⁹ N·m²/C²'],
      params: [
        { sym: 'q₁, q₂', name: '两点电荷电量', desc: '代数量，同号相斥、异号相吸' },
        { sym: 'r', name: '两点电荷间距', desc: '点电荷模型要求间距远大于电荷本身线度' },
        { sym: 'ε₀', name: '真空电容率', desc: 'ε₀ ≈ 8.854×10⁻¹² C²/(N·m²)，由 k=1/(4πε₀) 定义' }
      ],
      example: '两个点电荷电量各为 1.0×10⁻⁶ C，相距 0.10 m，作用力 F = 9.0×10⁹ × 10⁻¹² / 0.01 = 0.90 N。',
      page: 135,
      excerpt: '教材第 135 页：真空中两个静止点电荷之间的相互作用力 F₁₂=−F₂₁=k·q₁q₂/r²·eᵣ，其中 k=1/(4πε₀)≈9.0×10⁹ N·m²/C²，ε₀ 称为真空电容率。'
    },
    {
      id: 'p-k3', chapterId: 'p-c1', sectionId: 'p-s1', title: '电场与电场强度',
      summary: '电荷周围存在电场，电荷间的相互作用通过电场传递；电场强度描述电场的强弱与方向。',
      formulas: ['E = F / q₀', 'F = q E（点电荷受力）'],
      params: [
        { sym: 'E', name: '电场强度', desc: '矢量，单位 N/C（等于 V/m），规定正试探电荷受力方向为 E 的方向' },
        { sym: 'q₀', name: '试探电荷', desc: '电量和线度都足够小，不影响原电场分布' }
      ],
      example: '场强为 200 N/C 的匀强电场中，一个 q=+5×10⁻⁹ C 的电荷受到的电场力 F=qE=1.0×10⁻⁶ N，方向与 E 相同。',
      page: 136,
      excerpt: '教材第 136 页：电场强度定义为 E=F/q₀，单位为 N/C（也等于 V/m）。正电荷在电场中受力方向与 E 相同，负电荷受力方向与 E 相反。'
    },
    {
      id: 'p-k4', chapterId: 'p-c1', sectionId: 'p-s1', title: '点电荷的场强与场强叠加原理',
      summary: '点电荷的场强沿径向、与距离平方成反比；多个点电荷的场强等于各自场强的矢量和。',
      formulas: ['E = (1/4πε₀)·(Q/r²)·eᵣ', 'E = Σ Eᵢ（矢量叠加）'],
      params: [
        { sym: 'Q', name: '场源电荷', desc: '产生电场的点电荷，Q>0 时 E 背离电荷，Q<0 时指向电荷' },
        { sym: 'r', name: '场点到场源距离', desc: 'r→0 时点电荷模型失效，公式不再适用' }
      ],
      example: '两个等量异号点电荷在连线中点处，两场强方向相同（都指向负电荷），合场强为单个场强的 2 倍。',
      page: 137,
      excerpt: '教材第 137 页：点电荷 Q 在距其 r 处产生的场强为 E=(1/4πε₀)(Q/r²)eᵣ。场强叠加原理指出，点电荷系在某点的场强等于各点电荷单独存在时在该点产生场强的矢量和。'
    },
    {
      id: 'p-k5', chapterId: 'p-c1', sectionId: 'p-s1', title: '连续带电体的场强积分',
      summary: '把连续带电体分割成无数电荷元，每个电荷元视为点电荷，用积分求总场强（矢量积分要分解到坐标轴）。',
      formulas: ['dE = (1/4πε₀)·(dq/r²)·eᵣ', 'E = ∫ dE（矢量积分）', 'λ=dq/dl，σ=dq/dS，ρ=dq/dV'],
      params: [
        { sym: 'dq', name: '电荷元', desc: '从连续带电体上取出的极小带电部分，可视为点电荷' },
        { sym: 'λ, σ, ρ', name: '线/面/体电荷密度', desc: '单位长度/面积/体积的电量，用于把 dq 写成坐标的微分' }
      ],
      example: '教材第 140 页：线电荷密度为 λ 的无限长均匀带电细棒，距棒 a 处场强 E=λ/(2πε₀a)，方向垂直于棒。',
      page: 137,
      excerpt: '教材第 137—138 页：计算任意带电体的场强时，把带电体分割成无数电荷元 dq，每个电荷元的场强 dE=(1/4πε₀)(dq/r²)eᵣ，总场强 E=∫dE。线、面、体带电的电荷密度分别为 λ=dq/dl、σ=dq/dS、ρ=dq/dV。'
    },
    {
      id: 'p-k6', chapterId: 'p-c1', sectionId: 'p-s2', title: '电场线与电场强度通量',
      summary: '用电场线形象描述场强分布；电场强度通量是电场线穿过某曲面的条数。',
      formulas: ['dΦₑ = E·dS = E cosθ dS', 'Φₑ = ∫ₛ E·dS（曲面）', 'Φₑ = ∮ₛ E·dS（闭合曲面）'],
      params: [
        { sym: 'θ', name: 'E 与面元法向夹角', desc: 'θ<90° 通量为正（穿出），θ>90° 为负（穿入）' },
        { sym: 'dS', name: '面元矢量', desc: '大小为面元面积，方向为法向；闭合曲面取外法线方向' }
      ],
      example: '匀强电场 E 垂直穿过面积为 S 的平面时，Φₑ=ES；若平面与 E 平行，则 Φₑ=0。',
      page: 143,
      excerpt: '教材第 143 页：电场线起自正电荷（或无穷远），终于负电荷（或无穷远），不形成闭合曲线，在无电荷处不中断、不相交。通过曲面 S 的电场强度通量 Φₑ=∫ₛ E·dS，闭合曲面的 Φₑ=∮ₛ E·dS。'
    },
    {
      id: 'p-k7', chapterId: 'p-c1', sectionId: 'p-s2', title: '高斯定理',
      summary: '通过任意闭合曲面的 E 通量，等于面内所围电荷代数和除以 ε₀；它揭示静电场是有源场。',
      formulas: ['∮ₛ E·dS = (1/ε₀) Σ qᵢ（S 内）'],
      params: [
        { sym: 'Σqᵢ', name: '闭合面内电荷代数和', desc: '只计面内电荷，面外电荷对总通量贡献为零' },
        { sym: 'E', name: '面上的场强', desc: '是面内、外所有电荷共同产生的合场强，并非只由面内电荷产生' }
      ],
      example: '点电荷 q 被半径为 r 的球面包围，球面 E=q/(4πε₀r²)，通量 Φₑ=E·4πr²=q/ε₀，与 r 无关。',
      page: 144,
      excerpt: '教材第 144 页：高斯定理：通过任意闭合曲面的电场强度通量，等于该曲面所包围的所有电荷的代数和除以 ε₀，即 ∮ₛ E·dS=(1/ε₀)Σqᵢ。它表明静电场是有源场。'
    },
    {
      id: 'p-k8', chapterId: 'p-c1', sectionId: 'p-s2', title: '用高斯定理计算场强',
      summary: '当电荷分布具有球、轴或面对称时，选合适的高斯面可把 E 提出积分号，从而简便求场强。',
      formulas: ['均匀带电球壳：r>R 时 E=q/(4πε₀r²)，r<R 时 E=0', '无限大均匀带电平面：E=σ/(2ε₀)'],
      params: [
        { sym: '高斯面', name: '选取的闭合面', desc: '要求面上各点 E 大小相等、方向与面元法向平行或垂直' },
        { sym: '对称性', name: '前提条件', desc: '电荷分布须具有球/轴/面对称，否则 E 不能从积分号提出' }
      ],
      example: '教材第 147 页：无限大均匀带电平面两侧为匀强电场，E=σ/(2ε₀)；两等量异号平行板之间 E=σ/ε₀，板外 E=0。',
      page: 146,
      excerpt: '教材第 146 页：当电荷分布具有球对称、轴对称或面对称时，可选适当的高斯面，使面上 E 大小处处相等且方向与面元法向平行（或垂直），从而用高斯定理简便地求出场强。'
    },
    {
      id: 'p-k9', chapterId: 'p-c1', sectionId: 'p-s3', title: '静电场环路定理与电势能',
      summary: '静电场力做功与路径无关，静电场是保守场；由此可引入电势能和电势。',
      formulas: ['∮ₗ E·dl = 0（环路定理）', 'Eₚₐ − Eₚᵦ = Wₐᵦ = q₀ ∫ₐᵇ E·dl'],
      params: [
        { sym: '保守场', name: '做功与路径无关', desc: '沿任意闭合回路移动电荷，电场力做功为零' },
        { sym: 'Eₚ', name: '电势能', desc: '属于电荷与电场组成的系统，只有两点间的差值有绝对意义' }
      ],
      example: '在匀强电场 E 中沿电场方向移动电荷 q 通过距离 d，电场力做功 W=qEd，电势能减少 qEd。',
      page: 149,
      excerpt: '教材第 149—150 页：静电场的环路定理 ∮ₗ E·dl=0，说明静电场是保守场、电场力做功与路径无关。由此引入电势能：Eₚₐ−Eₚᵦ=Wₐᵦ=q₀∫ₐᵇ E·dl。'
    },
    {
      id: 'p-k10', chapterId: 'p-c1', sectionId: 'p-s3', title: '电势与电势差',
      summary: '电势差是单位正电荷从 a 到 b 电场力做的功；电势是相对零电势点的电势差，单位为伏特。',
      formulas: ['Uₐᵦ = Vₐ − Vᵦ = ∫ₐᵇ E·dl', 'Wₐᵦ = q₀ (Vₐ − Vᵦ)', 'Vₐ = ∫ₐ^∞ E·dl（取无穷远为零）'],
      params: [
        { sym: 'Vₐ', name: 'a 点电势', desc: '标量，其值与零电势点的选取有关，通常取无穷远或大地为零' },
        { sym: 'Uₐᵦ', name: '电势差（电压）', desc: '与零电势点选取无关，1 V = 1 J/C，且 1 V/m = 1 N/C' }
      ],
      example: '电场力把 q=2×10⁻⁶ C 的电荷从 a 移到 b 做功 6×10⁻⁴ J，则 Uₐᵦ=W/q=300 V，a 点电势高于 b 点。',
      page: 150,
      excerpt: '教材第 150—151 页：a、b 两点间的电势差 Uₐᵦ=Vₐ−Vᵦ=∫ₐᵇ E·dl，电场力做功 Wₐᵦ=q₀(Vₐ−Vᵦ)。通常取无穷远为零电势点，a 点电势 Vₐ=∫ₐ^∞ E·dl。电势的单位是伏特（V），1 V/m=1 N/C。'
    },
    {
      id: 'p-k11', chapterId: 'p-c1', sectionId: 'p-s3', title: '点电荷的电势与电势叠加原理',
      summary: '点电荷电势与距离成反比；电势是标量，多个电荷的电势直接代数相加，比场强叠加简单。',
      formulas: ['V = (1/4πε₀)·(q/r)', 'V = Σ Vᵢ = (1/4πε₀) Σ(qᵢ/rᵢ)（标量叠加）', 'V = (1/4πε₀) ∫ dq/r'],
      params: [
        { sym: 'r', name: '到场源距离', desc: 'r 不能为零；q>0 时 V>0，q<0 时 V<0（以无穷远为零）' },
        { sym: '标量叠加', name: '代数和', desc: '电势是标量，叠加时直接相加，无需像场强那样做矢量分解' }
      ],
      example: '教材第 155 页：均匀带电球面（q,R），r≥R 时 V=q/(4πε₀r)，r≤R 时 V=q/(4πε₀R)，球面内为等势区。',
      page: 152,
      excerpt: '教材第 152 页：点电荷 q 的电势 V=(1/4πε₀)(q/r)。电势叠加原理：点电荷系在某点的电势等于各点电荷单独存在时在该点电势的代数和（标量叠加）。任意带电体 V=(1/4πε₀)∫dq/r。'
    },
    {
      id: 'p-k12', chapterId: 'p-c1', sectionId: 'p-s3', title: '等势面与场强和电势的微分关系',
      summary: '等势面与电场线正交；场强等于电势的负梯度，方向指向电势降低最快的方向。',
      formulas: ['Eₗ = −∂V/∂l', 'E = −(∂V/∂x i + ∂V/∂y j + ∂V/∂z k) = −∇V'],
      params: [
        { sym: '∇V', name: '电势梯度', desc: '指向电势升高最快的方向；E 与之反向，指向电势降低最快的方向' },
        { sym: '等势面', name: '电势相等的曲面', desc: '电场线与等势面处处正交，等势面密集处场强大' }
      ],
      example: '已知某区域电势沿 x 方向变化 V=kx，则 Eₓ=−∂V/∂x=−k，场强沿 x 负方向，大小为 k。',
      page: 153,
      excerpt: '教材第 153—157 页：等势面是电势相等的点构成的曲面，电场线与等势面处处正交。场强与电势的微分关系为 Eₗ=−∂V/∂l，即 E=−(∂V/∂x i + ∂V/∂y j + ∂V/∂z k)，场强方向指向电势降低最快的方向。'
    },
    {
      id: 'p-k13', chapterId: 'p-c1', sectionId: 'p-s4', title: '静电平衡与导体上的电荷分布',
      summary: '导体静电平衡时内部场强为零，是等势体，净电荷只分布在表面，表面附近场强 E=σ/ε₀。',
      formulas: ['E（导体内）= 0', 'E（表面附近）= σ/ε₀（垂直表面）'],
      params: [
        { sym: '静电平衡', name: '导体内部无电荷定向移动', desc: '条件是导体内部合场强处处为零' },
        { sym: 'σ', name: '导体表面面电荷密度', desc: '表面附近场强大小与该处 σ 成正比，尖端处 σ 大、易发生尖端放电' }
      ],
      example: '空腔导体可屏蔽外电场；接地的空腔导体还能屏蔽内部带电体对外界的影响，这就是静电屏蔽。',
      page: 159,
      excerpt: '教材第 159 页：导体静电平衡的条件是内部场强处处为零。静电平衡时导体是等势体、表面是等势面，净电荷只分布在导体表面，导体表面附近的场强大小 E=σ/ε₀，方向垂直于表面。'
    },
    {
      id: 'p-k14', chapterId: 'p-c1', sectionId: 'p-s4', title: '电介质的极化与电位移矢量',
      summary: '电介质极化后内部场强削弱；引入电位移矢量 D 后，高斯定理右边只含自由电荷，简化计算。',
      formulas: ['E = E₀ / εᵣ（介质内场强削弱）', 'D = ε₀εᵣ E = ε E', '∮ₛ D·dS = Σ q（自由电荷）'],
      params: [
        { sym: 'εᵣ', name: '相对电容率', desc: '真空 εᵣ=1，空气 εᵣ≈1.005，其他电介质 εᵣ>1；ε=ε₀εᵣ 为电容率' },
        { sym: 'D', name: '电位移矢量', desc: '辅助物理量，D=εE；其通量只与闭合面内的自由电荷有关' },
        { sym: 'Σq', name: '自由电荷代数和', desc: '不含极化电荷，这正是引入 D 带来的便利' }
      ],
      example: '教材第 165 页：半径 R、带电量 q 的均匀介质球（ε₁），球外充满 ε₂，用 D 的高斯定理可求得球内 D=qr/(4πR³)、E=qr/(4πε₁R³)，球外 D=q/(4πr²)、E=q/(4πε₂r²)。',
      page: 162,
      excerpt: '教材第 162—164 页：电介质极化后内部场强削弱为 E=E₀/εᵣ。引入电位移矢量 D=ε₀εᵣE=εE，电介质中的高斯定理为 ∮ₛ D·dS=Σq（闭合曲面所围自由电荷的代数和），它避开了难以测定的极化电荷，简化了介质中电场的计算。'
    },
    {
      id: 'p-k15', chapterId: 'p-c1', sectionId: 'p-s5', title: '电容与电容器',
      summary: '电容是电容器储存电荷本领的量度，等于一个极板电量与极板间电压之比；典型电容器有平板、球形、柱形。',
      formulas: ['C = Q / U', '平板：C = εS/d', '球形：C = 4πε₀R₁R₂/(R₂−R₁)', '柱形：C = 2πεl / ln(R₂/R₁)'],
      params: [
        { sym: 'C', name: '电容', desc: '单位法拉（F），1 F=1 C/V；常用 μF（10⁻⁶F）、pF（10⁻¹²F）' },
        { sym: 'U', name: '极板间电势差', desc: '两极板带等量异号电荷 +Q、−Q 时的电压' },
        { sym: 'ε', name: '极板间介质电容率', desc: 'C 与 ε 成正比，插入电介质电容增大' }
      ],
      example: '平板电容器极板面积 S=0.02 m²、间距 d=1 mm、中间为空气，C=ε₀S/d≈8.85×10⁻¹²×0.02/0.001≈1.77×10⁻¹⁰ F。',
      page: 166,
      excerpt: '教材第 166—167 页：电容器的电容定义为 C=Q/U，单位是法拉（F）。平板电容器 C=εS/d；球形电容器 C=4πε₀R₁R₂/(R₂−R₁)；圆柱形电容器 C=2πεl/ln(R₂/R₁)。'
    },
    {
      id: 'p-k16', chapterId: 'p-c1', sectionId: 'p-s5', title: '电容器储能与电场能量密度',
      summary: '电容器储存的静电能可视为储存在电场中；能量密度与场强平方成正比，说明电场本身具有能量。',
      formulas: ['Wₑ = Q²/(2C) = ½CU² = ½UQ', 'wₑ = ½εE²', 'Wₑ = ∫ᵥ ½εE² dV'],
      params: [
        { sym: 'Wₑ', name: '电场总能量', desc: '等于充电过程中电源所做的功，单位焦耳（J）' },
        { sym: 'wₑ', name: '电场能量密度', desc: '单位体积内的电场能量，wₑ=½εE²，对非均匀场需积分求总能量' },
        { sym: 'V', name: '电场存在的体积', desc: '电场能量分布在整个电场占据的空间，证明电磁场是物质的一种形态' }
      ],
      example: '电容 10 μF 的电容器充电到 100 V，储存能量 Wₑ=½CU²=½×10⁻⁵×10⁴=0.05 J。',
      page: 169,
      excerpt: '教材第 169—170 页：电容器储存的静电能 Wₑ=Q²/(2C)=½CU²=½UQ。电场能量密度 wₑ=½εE²，即单位体积内的电场能量与场强平方成正比；整个电场的总能量 Wₑ=∫ᵥ ½εE² dV。'
    }
  ],
  questions: [
    {
      id: 'p-q1', type: 'single', stem: '真空中点电荷 q₂ = −3.0×10⁻⁹ C，在距它 0.30 m 处产生的电场强度大小约为（k = 9.0×10⁹ N·m²/C²）？',
      options: ['300 N/C', '200 N/C', '600 N/C', '900 N/C'], answer: 0, score: 10, knowledgeId: 'p-k4',
      hints: [
        '先回忆点电荷场强的计算公式，注意用的是电量的绝对值求大小。',
        'E = k|q|/r²，把 q=3.0×10⁻⁹ C、r=0.30 m 代入。',
        '完整解析：E = 9.0×10⁹ × 3.0×10⁻⁹ / (0.30)² = 27 / 0.09 = 300 N/C，方向指向负电荷本身。'
      ],
      diagnosis: {
        reason: '把公式记成 E=kq/r（漏了平方），或忘记 r=0.30 的平方是 0.09 而非 0.3。',
        advice: '回到教材第 137 页点电荷场强公式 E=(1/4πε₀)(Q/r²)eᵣ，注意分母是 r 的平方。',
        similar: '若距离增大到 0.60 m，场强变为原来的多少倍？'
      }
    },
    {
      id: 'p-q2', type: 'single', stem: '半径为 R、带电量为 Q 的均匀带电薄球壳，在球壳内部（r < R）的电场强度为？',
      options: ['0', 'Q/(4πε₀R²)', 'Q/(4πε₀r²)', 'Q/(4πε₀R)'], answer: 0, score: 10, knowledgeId: 'p-k8',
      hints: [
        '先用高斯定理：在球壳内部作一个半径 r<R 的同心球面作为高斯面。',
        '这个高斯面内包围的电荷是多少？',
        '完整解析：高斯面在球壳内部时面内电荷为零，由 ∮E·dS=E·4πr²=0 得 E=0，所以均匀带电球壳内部场强处处为零。'
      ],
      diagnosis: {
        reason: '误以为电荷 Q 在内部也产生场强，或把球壳内部与外部场强公式混淆。',
        advice: '对照教材第 146 页例 6-5：均匀带电球壳 r<R 时 E=0，r>R 时才等于 Q/(4πε₀r²)。',
        similar: '若是均匀带电的实心介质球，内部场强还为零吗？为什么？'
      }
    },
    {
      id: 'p-q3', type: 'single', stem: '关于静电场中电场强度与电势的关系，下列说法正确的是？',
      options: ['场强越大处电势越高', '场强为零处电势一定为零', '场强方向是电势升高最快的方向', '场强等于电势的负梯度，方向指向电势降低最快的方向'], answer: 3, score: 10, knowledgeId: 'p-k12',
      hints: [
        '回想 E 和 V 的微分关系：Eₗ = −∂V/∂l。',
        '负号说明 E 指向 V 减小的方向，而不是增大的方向。',
        '完整解析：E=−∇V，即场强等于电势的负梯度，方向指向电势降低最快的方向；场强与电势的大小没有必然的正比/零值对应关系。'
      ],
      diagnosis: {
        reason: '把“场强是电势的变化率”误解为“场强与电势大小成正比”，或记错梯度的方向。',
        advice: '回到教材第 157 页：Eₗ=−∂V/∂l，负号是关键，说明 E 指向电势降落最快的方向。',
        similar: '匀强电场中沿电场线方向电势如何变化？垂直电场线方向呢？'
      }
    },
    {
      id: 'p-q4', type: 'short', stem: '叙述电介质中的高斯定理，写出电位移矢量 D 与场强 E 的关系，并说明引入 D 为什么能简化电介质中电场的计算。',
      options: [], answer: null, score: 20, knowledgeId: 'p-k14',
      hints: [
        '先写出电介质中高斯定理的积分形式，注意右边是哪种电荷。',
        '说明 D 和 E 的关系式，以及 ε=ε₀εᵣ 的含义。',
        '完整解析：∮ₛ D·dS=Σq（自由电荷），D=ε₀εᵣE=εE。右边只含自由电荷，避开了难以测定的极化电荷，所以先求 D 再求 E 更简便。'
      ],
      reference: '电介质中的高斯定理：通过任意闭合曲面的电位移通量，等于该曲面所包围的自由电荷的代数和，即 ∮ₛ D·dS=Σq。电位移矢量与场强的关系为 D=ε₀εᵣE=εE，其中 ε=ε₀εᵣ 是电介质的电容率。引入 D 后定理右边只含自由电荷，避开了难以直接测定的极化电荷；只要知道自由电荷分布并利用对称性，就可先求出 D，再由 D=εE 求出场强 E，从而大大简化均匀电介质中电场的计算。',
      keywords: ['D', '自由电荷', 'εE'],
      diagnosis: {
        reason: '只写出 D=εE，没有说明高斯定理的形式，也没有解释“为什么简化”。',
        advice: '按“定理形式—D 与 E 关系—简化的原因（避开极化电荷）”三层作答，参考教材第 162—164 页。',
        similar: '为什么电介质中的高斯定理右边不出现极化电荷？极化电荷的影响体现在哪里？'
      }
    },
    {
      id: 'p-q5', type: 'judge', stem: '在电介质中引入电位移矢量 D 后，高斯定理右侧只需计算闭合曲面内的自由电荷。',
      options: [], answer: 0, score: 10, knowledgeId: 'p-k14',
      hints: [
        '回忆电介质中的高斯定理 ∮ₛD·dS=Σq，注意等式右边电荷的类型。',
        '引入 D 的目的正是避开难以直接确定的极化电荷。',
        '完整解析：题述正确。∮ₛD·dS=Σq自由，且 D=ε₀εᵣE=εE；先由自由电荷求 D，再求 E，可以简化计算。'
      ],
      reference: '电介质中的高斯定理右侧是闭合曲面内自由电荷的代数和，不包含极化电荷；电位移矢量满足 D=ε₀εᵣE=εE。',
      keywords: ['自由电荷', '极化电荷', 'D', 'εE'],
      diagnosis: {
        reason: '混淆自由电荷与极化电荷，没有理解引入电位移矢量 D 的作用。',
        advice: '对照教材第 162—164 页，记住 D 的高斯定理只统计自由电荷。',
        similar: '判断：电介质中的高斯定理右侧需要同时计算自由电荷和极化电荷。'
      }
    }
  ],
  assignments: [
    {
      id: 'p-a1', mode: 'quiz', title: '第 1 次课堂问答 · 电场强度与高斯定理',
      questionIds: ['p-q1', 'p-q2'], publishedAt: '11-27 09:20', note: '课堂内 10 分钟完成', duration: 10
    },
    {
      id: 'p-a2', mode: 'homework', title: '课后作业 · 电势与电介质',
      questionIds: ['p-q3', 'p-q4'], publishedAt: '11-27 16:40', note: '教材 P157—164 例题后可完成'
    },
    {
      id: 'p-a3', mode: 'quiz', title: '第 2 次课堂问答 · 电势与电介质',
      questionIds: ['p-q3', 'p-q5'], publishedAt: '11-28 10:20', note: '讲完电势与电介质后课堂检测', duration: 10
    }
  ],
  /* 自主练习真题库：基于课件知识点编制的考试风格题，供学生课下自主练习 */
  examQuestions: [
    {
      id: 'p-eq1', type: 'single', source: '真题', difficulty: '基础', score: 5, knowledgeId: 'p-k2',
      stem: '真空中两点电荷 q₁=+2.0×10⁻⁹ C、q₂=−3.0×10⁻⁹ C 相距 0.10 m，它们之间库仑力的大小约为（k=9.0×10⁹ N·m²/C²）？',
      options: ['5.4×10⁻⁶ N', '5.4×10⁻⁵ N', '5.4×10⁻⁷ N', '2.7×10⁻⁶ N'], answer: 0,
      hints: ['用库仑定律 F=k|q₁q₂|/r²。', '代入数值计算。', '完整解析：F=9e9×6e-18/0.01=5.4×10⁻⁶ N。'],
      diagnosis: { reason: '公式记错或数量级算错。', advice: '记住 F=kq₁q₂/r²，注意 10 的幂。', similar: '求 q₁=1e-9C、q₂=2e-9C、r=0.3m 时的力。' }
    },
    {
      id: 'p-eq2', type: 'single', source: '真题', difficulty: '基础', score: 5, knowledgeId: 'p-k4',
      stem: '真空中两个等量正点电荷，在它们连线中点处的合场强为？',
      options: ['0', '指向其中一个电荷', '垂直连线向外', '无法确定'], answer: 0,
      hints: ['两个点电荷在中点产生的场强大小相等。', '方向相反，相互抵消。', '完整解析：两场强等大反向，合场强为 0。'],
      diagnosis: { reason: '只算了一个电荷的场强，或方向判断错。', advice: '场强是矢量，要叠加。', similar: '等量异种电荷连线中点场强是多少？' }
    },
    {
      id: 'p-eq3', type: 'single', source: '真题', difficulty: '提高', score: 5, knowledgeId: 'p-k8',
      stem: '无限大均匀带电平面（面电荷密度 σ）两侧的电场强度大小为？',
      options: ['σ/(2ε₀)', 'σ/ε₀', '0', '2σ/ε₀'], answer: 0,
      hints: ['用高斯定理，取柱形高斯面。', '两个底面都有通量。', '完整解析：2E·ΔS=σΔS/ε₀ → E=σ/(2ε₀)。'],
      diagnosis: { reason: '漏算一个底面的通量，得到 σ/ε₀。', advice: '高斯面两侧都穿出电场线。', similar: '两带等量异号电荷的无限大平面间场强是多少？' }
    },
    {
      id: 'p-eq4', type: 'single', source: '真题', difficulty: '基础', score: 5, knowledgeId: 'p-k10',
      stem: '匀强电场中场强大小为 E，沿电场方向相距 d 的两点之间电势差的大小为？',
      options: ['Ed', 'E/d', 'd/E', '0'], answer: 0,
      hints: ['匀强电场中 U=Ed（d 沿场强方向）。', '电势差 = 场强 × 沿场方向距离。', '完整解析：U=Ed。'],
      diagnosis: { reason: '公式记反或用错距离。', advice: 'U=Ed 中 d 必须是沿电场方向的投影。', similar: '场强 200V/m，沿场方向 0.5m 两点电势差多大？' }
    },
    {
      id: 'p-eq5', type: 'single', source: '真题', difficulty: '基础', score: 5, knowledgeId: 'p-k13',
      stem: '导体处于静电平衡时，其内部电场强度为？',
      options: ['0', 'σ/ε₀', '不为零', '取决于导体形状'], answer: 0,
      hints: ['静电平衡时内部自由电子不再定向移动。', '内部场强必须为零。', '完整解析：静电平衡导体内部 E=0。'],
      diagnosis: { reason: '混淆内部与表面场强。', advice: '内部 E=0，表面场强垂直表面。', similar: '静电平衡时导体是等势体吗？' }
    },
    {
      id: 'p-eq6', type: 'single', source: '真题', difficulty: '提高', score: 5, knowledgeId: 'p-k11',
      stem: '真空中点电荷 +q 在距它 r 处产生的电势（取无穷远为零势点）为？',
      options: ['kq/r', 'kq/r²', '−kq/r', '0'], answer: 0,
      hints: ['点电荷电势公式 V=kq/r。', '注意是 1/r 不是 1/r²。', '完整解析：V=kq/r。'],
      diagnosis: { reason: '把电势公式和场强公式混淆。', advice: '场强 ∝ 1/r²，电势 ∝ 1/r。', similar: 'q=2e-9C、r=0.5m 处电势多大？' }
    },
    {
      id: 'p-eq7', type: 'short', source: '真题', difficulty: '提高', score: 10, knowledgeId: 'p-k7',
      stem: '叙述静电场的高斯定理，写出其数学表达式，并说明用高斯定理求场强时对电荷分布对称性的要求。',
      options: [], answer: null,
      keywords: ['∮E·dS', 'q/ε₀', '对称性'],
      reference: '高斯定理：∮_S E·dS = q_内 / ε₀，即穿过任意闭合曲面的电场强度通量等于该曲面所包围电荷的代数和除以 ε₀。用它求场强要求电荷分布具有球对称、轴对称或面对称，使高斯面上 E 大小处处相等、方向与面元法向平行（或垂直），才能把 E 提到积分号外。',
      hints: ['先写定理的文字表述和公式。', '再说明能解出 E 的对称性条件。', '完整解析：见 reference。'],
      diagnosis: { reason: '公式写错，或没说清对称性要求。', advice: '高斯定理普遍成立，但只有对称分布才能用来求 E。', similar: '为什么一般带电体不能直接用高斯定理求场强？' }
    },
    {
      id: 'p-eq8', type: 'short', source: '真题', difficulty: '基础', score: 10, knowledgeId: 'p-k15',
      stem: '写出平行板电容器电容的公式，并说明插入电介质后电容如何变化及其原因。',
      options: [], answer: null,
      keywords: ['C=εS/d', '电介质', '增大'],
      reference: '平行板电容器 C=εS/d，其中 ε=ε_r ε₀ 为介质的介电常数。插入电介质后 ε_r>1，ε 增大，因此电容 C 增大；原因是介质极化产生束缚电荷，削弱了极板间场强，在相同电压下可容纳更多电荷。',
      hints: ['先写电容公式。', '说明插入介质后哪个量变了。', '完整解析：见 reference。'],
      diagnosis: { reason: '公式中 ε 写成 ε₀，或没解释原因。', advice: '注意真空与介质的区别在于 ε_r。', similar: '插入金属板（不接触）电容如何变？' }
    }
  ],
  textbook: {
    examples: [
      {
        id: 'p-exm-1', title: '例 6-1 · 电偶极子中垂线上的场强', page: 138, knowledgeId: 'p-k4',
        stem: '计算电偶极子（+q 与 −q 相距 l）中垂线上任一点 P 的场强，设 P 到连线中点的距离为 y，且 y≫l。',
        solution: '两电荷在 P 点的场强大小相等、方向关于连线对称，垂直分量抵消、沿连线分量叠加，得 E = −(1/4πε₀)(ql/y³) = −(1/4πε₀)(p/y³)，其中 p=ql 为电偶极矩，方向与 p 相反。',
        source: '教材第 138 页'
      },
      {
        id: 'p-exm-2', title: '例 6-2 · 无限长均匀带电细棒的场强', page: 140, knowledgeId: 'p-k5',
        stem: '求线电荷密度为 λ 的无限长均匀带电细棒外、距棒 a 处的场强。',
        solution: '把棒分成无数电荷元，积分后垂直分量抵消、平行分量叠加，得 E=λ/(2πε₀a)，方向垂直于细棒（λ>0 时背离棒）。可见无限长带电体场强与 a 成反比。',
        source: '教材第 140 页'
      },
      {
        id: 'p-exm-3', title: '例 6-5 · 均匀带电球壳的场强', page: 146, knowledgeId: 'p-k8',
        stem: '求半径为 R、带电量为 q 的均匀带电薄球壳内外的场强分布。',
        solution: '取半径 r 的同心球面为高斯面。r>R 时面内电荷为 q，E·4πr²=q/ε₀，得 E=q/(4πε₀r²)（同点电荷）；r<R 时面内电荷为零，E=0。',
        source: '教材第 146 页'
      },
      {
        id: 'p-exm-4', title: '例 6-6 · 无限大均匀带电平面的场强', page: 147, knowledgeId: 'p-k8',
        stem: '求面电荷密度为 σ 的无限大均匀带电平面两侧的场强。',
        solution: '取轴线垂直于平面的圆柱面为高斯面，两底面在平面两侧对称位置。通量 E·2ΔS=σΔS/ε₀，得 E=σ/(2ε₀)，两侧均为匀强电场。两等量异号平行板之间 E=σ/ε₀、板外 E=0。',
        source: '教材第 147 页'
      },
      {
        id: 'p-exm-5', title: '例 6-9 · 均匀带电球面的电势', page: 155, knowledgeId: 'p-k11',
        stem: '求半径为 R、带电量为 q 的均匀带电球面内外的电势分布（取无穷远为零）。',
        solution: 'r≥R 时 V=∫ᵣ^∞ E·dr=∫ᵣ^∞ q/(4πε₀r²) dr=q/(4πε₀r)；r≤R 时因球面内 E=0，积分从 R 开始，得 V=q/(4πε₀R)，即球面内为等势区。',
        source: '教材第 155 页'
      },
      {
        id: 'p-exm-6', title: '例 6-11 · 均匀带电介质球内外的场强', page: 165, knowledgeId: 'p-k14',
        stem: '半径为 R、总电量为 q 的均匀带电介质球，球内电容率为 ε₁、球外充满电容率为 ε₂ 的均匀介质，求球内外的 D 和 E。',
        solution: '由 D 的高斯定理：球内 D·4πr²=q r³/R³，得 D=qr/(4πR³)、E=D/ε₁=qr/(4πε₁R³)；球外 D·4πr²=q，得 D=q/(4πr²)、E=q/(4πε₂r²)。在 r=R 处 D 连续而 E 不连续。',
        source: '教材第 165 页'
      },
      {
        id: 'p-exm-7', title: '例 6-12 · 平行长直导线的分布电容', page: 167, knowledgeId: 'p-k15',
        stem: '两根半径为 a、轴线相距 d（d≫a）的平行长直导线，求单位长度的分布电容。',
        solution: '先由高斯定理求两导线间的场强分布，再积分求两导线间电势差 U，最后由 C′=λ/U 得单位长度电容 C′=πε₀/ln(d/a)。',
        source: '教材第 167 页'
      },
      {
        id: 'p-exm-8', title: '例 6-14 · 同轴圆柱面的电场能量与电容', page: 170, knowledgeId: 'p-k16',
        stem: '长为 l、内半径 a、外半径 b 的同轴圆柱面间充满电容率为 ε 的介质，带电量 ±Q，求电场总能量并由此推出电容。',
        solution: '两柱面间 E=λ/(2πεr)（λ=Q/l），能量密度 wₑ=½εE²。取薄圆柱壳 dV=2πrl dr 积分，得 Wₑ=∫ₐᵇ ½εE²·2πrl dr = Q²/(4πεl) ln(b/a)。再由 Wₑ=Q²/(2C) 得 C=2πεl/ln(b/a)。',
        source: '教材第 170 页'
      }
    ],
    exercises: [
      {
        id: 'p-exr-1', title: '习题 6-1 · 库仑力与万有引力比较', page: 141, knowledgeId: 'p-k2', difficulty: '基础',
        stem: '比较氢原子中电子与质子之间的库仑力和万有引力的大小，说明为什么在原子尺度上万有引力可以忽略。',
        reference: '库仑力 Fₑ=k e²/r²，万有引力 Fₘ=G mₑmₚ/r²，比值 Fₑ/Fₘ=k e²/(G mₑmₚ)≈2.3×10³⁹，库仑力远大于万有引力，故万有引力可忽略。'
      },
      {
        id: 'p-exr-2', title: '习题 6-3 · 点电荷场强公式的适用条件', page: 142, knowledgeId: 'p-k4', difficulty: '基础',
        stem: '有人认为由 E=kQ/r² 可知，当 r→0 时 E→∞。这种说法对吗？为什么？',
        reference: '不对。E=kQ/r² 是点电荷的场强公式，r→0 时带电体已不能看作点电荷，公式失效；此时必须考虑电荷的实际分布，场强不会趋于无穷大。'
      },
      {
        id: 'p-exr-3', title: '习题 6-9 · 高斯定理的概念判断', page: 148, knowledgeId: 'p-k7', difficulty: '提高',
        stem: '判断下列说法是否正确并说明理由：（1）高斯面内电荷代数和为零，则高斯面上各点场强必为零；（2）高斯面上各点场强为零，则高斯面内必无电荷。',
        reference: '（1）错误。面内电荷代数和为零只说明总通量为零，不代表面上各点 E 为零（如电偶极子的包围面）。（2）错误。面上 E 处处为零说明总通量为零、面内净电荷为零，但面内可存在等量异号电荷。'
      },
      {
        id: 'p-exr-4', title: '习题 6-15 · 由场强求电势差', page: 157, knowledgeId: 'p-k10', difficulty: '基础',
        stem: '匀强电场的场强为 E，方向沿 x 轴正方向，求 x=a 与 x=b（a<b）两点间的电势差 Uₐᵦ，并比较哪点电势高。',
        reference: 'Uₐᵦ=Vₐ−Vᵦ=∫ₐᵇ E·dl=E(a−b)。因 a<b，Uₐᵦ<0，即 Vₐ<Vᵦ，沿电场线方向（x 增大方向）电势降低，故 b 点电势低、a 点电势高。'
      },
      {
        id: 'p-exr-5', title: '习题 6-21 · 导体球壳的感应电荷', page: 158, knowledgeId: 'p-k13', difficulty: '提高',
        stem: '把电量为 +q 的点电荷放在中性导体球壳的球心，求球壳内表面和外表面的感应电荷各是多少；若球壳接地，结果又如何？',
        reference: '不接地时：内部电场使内表面感应出 −q，由电荷守恒外表面感应出 +q。接地后：外表面电荷被大地中和，外表面不带电，内表面仍为 −q。'
      },
      {
        id: 'p-exr-6', title: '习题 6-27 · 电介质对电容的影响', page: 172, knowledgeId: 'p-k15', difficulty: '综合',
        stem: '平行板电容器两极板间电压 U 保持不变（始终接电源），插入相对电容率为 εᵣ 的电介质充满空间，极板上的电荷变为原来的几倍？场强变为原来的几倍？若充电后先断开电源再插入介质，结果又如何？',
        reference: '电压不变时：C 变为 εᵣ 倍，Q=CU 也变为 εᵣ 倍；E=U/d 不变。断开电源后：Q 不变，C 变为 εᵣ 倍，U=Q/C 变为 1/εᵣ 倍；E=U/d 也变为 1/εᵣ 倍。'
      },
      {
        id: 'p-exr-7', title: '习题 6-30 · 球形电容器电场能量的证明', page: 172, knowledgeId: 'p-k16', difficulty: '提高',
        stem: '球形电容器两同心金属球面半径为 R₁ 和 R₂（R₁<R₂），带电量分别为 +Q 和 −Q，两球面间充满电容率为 ε 的均匀电介质。设其电容为 C，证明电场的能量为 Wₑ=Q²/(2C)。',
        reference: '两球面间 E=Q/(4πεr²)，能量密度 wₑ=½εE²。取半径 r、厚 dr 的薄球壳 dV=4πr² dr 积分：Wₑ=∫_{R₁}^{R₂} ½εE²·4πr² dr = Q²/(8πε) ∫_{R₁}^{R₂} dr/r² = Q²(R₂−R₁)/(8πεR₁R₂)。而球形电容 C=4πεR₁R₂/(R₂−R₁)，代入即得 Wₑ=Q²/(2C)。'
      },
      {
        id: 'p-exr-8', title: '讨论参考题之四 · 均匀场强方向区域场强大小相等', page: 172, knowledgeId: 'p-k12', difficulty: '综合',
        stem: '证明：在真空中的静电场中，凡是电场强度方向处处相同的区域，电场强度的大小必定处处相等。',
        reference: '在该区域取一矩形闭合回路，一组对边平行于 E、长度为 l，另一组对边垂直于 E。沿此回路积分 ∮E·dl=E₁l−E₂l（垂直边贡献为零）。由静电场环路定理 ∮E·dl=0，得 E₁=E₂。由于回路位置可任选，故场强大小处处相等。'
      }
    ]
  },
  shortAnswers: {
    high: '电介质中的高斯定理：通过任意闭合曲面的电位移通量，等于该曲面所包围的自由电荷的代数和，即 ∮ₛ D·dS=Σq。电位移矢量与场强的关系为 D=ε₀εᵣE=εE，其中 ε=ε₀εᵣ 为电介质的电容率。引入 D 后定理右边只含自由电荷，避开了难以直接测定的极化电荷；只要知道自由电荷分布并利用对称性，就可先求出 D，再由 D=εE 求出场强 E，从而大大简化均匀电介质中电场的计算。',
    mid: '电介质中的高斯定理是 ∮D·dS=Σq（自由电荷），D 和 E 的关系是 D=εE。引入 D 是因为公式里只出现自由电荷，不用考虑极化电荷，计算更方便。',
    low: 'D 等于 ε 乘以 E，高斯定理写出来只跟自由电荷有关。'
  },
  seedMessages: [
    {
      id: 'p-seed-1', authorId: 'p03', authorName: '刘洋', anonymous: true, visibility: 'public',
      body: '老师，用高斯定理求场强时为什么一定要先分析对称性？我随便选一个闭合面，不也能算出 E 吗？',
      questionId: 'p-q2',
      answer: '高斯定理对任意闭合面都成立，但要把 E 从积分号里提出来（∮E·dS=E·S），就要求面上各点 E 大小相等、方向与面元法向平行或垂直，这只有在电荷分布具有球对称、轴对称或面对称时才能做到。随便选面，E 在面上是变量，积分积不出来。参考教材第 146 页的解题步骤。',
      answeredBy: '刘老师', createdAt: '11-27 19:05', answeredAt: '11-27 19:40'
    }
  ]
};

/* 定一动三公式可视化：每个知识点提供四个物理量，锁定一个后可调节其余三个。
   数值统一使用滑块所示单位，计算引擎负责换算为 SI；图像与场景共用同一份计算结果。 */
window.PHYSICS_VISUALIZATIONS = [
  {
    id: 'pv-charge-conservation', pointId: 'p-k1', kind: 'charge', chartKey: 'n1',
    title: '电荷量子化与系统总电荷', formula: 'Σq = (n₁ + n₂ + n₃ + n₄)e',
    insight: '每个物体的电荷量都是元电荷 e 的整数倍；滑块用于比较不同电荷分布，同一孤立系统的真实转移过程中总电荷不变。',
    output: { symbol: 'Σq', name: '系统总电荷', unit: 'C' },
    variables: [
      { key: 'n1', symbol: 'n₁', name: '物体 1 元电荷数', unit: '个', min: -20, max: 20, step: 1, value: 6 },
      { key: 'n2', symbol: 'n₂', name: '物体 2 元电荷数', unit: '个', min: -20, max: 20, step: 1, value: -2 },
      { key: 'n3', symbol: 'n₃', name: '物体 3 元电荷数', unit: '个', min: -20, max: 20, step: 1, value: 4 },
      { key: 'n4', symbol: 'n₄', name: '物体 4 元电荷数', unit: '个', min: -20, max: 20, step: 1, value: -7 }
    ]
  },
  {
    id: 'pv-coulomb', pointId: 'p-k2', kind: 'coulomb', chartKey: 'r',
    title: '库仑定律：距离与电荷的作用', formula: 'F = k|q₁q₂| / (εᵣr²)',
    insight: '同号电荷相斥、异号电荷相吸；距离增大时力按平方反比衰减，介质会削弱相互作用。',
    output: { symbol: 'F', name: '库仑力大小', unit: 'N' },
    variables: [
      { key: 'q1', symbol: 'q₁', name: '点电荷 1', unit: 'μC', min: -10, max: 10, step: 0.1, value: 2 },
      { key: 'q2', symbol: 'q₂', name: '点电荷 2', unit: 'μC', min: -10, max: 10, step: 0.1, value: -3 },
      { key: 'r', symbol: 'r', name: '两电荷间距', unit: 'm', min: 0.05, max: 0.5, step: 0.01, value: 0.2 },
      { key: 'er', symbol: 'εᵣ', name: '相对电容率', unit: '', min: 1, max: 10, step: 0.1, value: 1 }
    ]
  },
  {
    id: 'pv-electric-force', pointId: 'p-k3', kind: 'netForce', chartKey: 'E',
    title: '匀强电场中试探电荷的受力', formula: 'Fₓ = E(q₁ + q₂ + q₃)',
    insight: '正电荷受力沿电场方向，负电荷受力反向；三个试探电荷的合电场力等于各自受力的矢量和。',
    output: { symbol: 'Fₓ', name: '合电场力', unit: 'N' },
    variables: [
      { key: 'E', symbol: 'E', name: '匀强电场强度', unit: 'N/C', min: -500, max: 500, step: 10, value: 200 },
      { key: 'q1', symbol: 'q₁', name: '试探电荷 1', unit: 'nC', min: -20, max: 20, step: 1, value: 5 },
      { key: 'q2', symbol: 'q₂', name: '试探电荷 2', unit: 'nC', min: -20, max: 20, step: 1, value: -3 },
      { key: 'q3', symbol: 'q₃', name: '试探电荷 3', unit: 'nC', min: -20, max: 20, step: 1, value: 8 }
    ]
  },
  {
    id: 'pv-field-superposition', pointId: 'p-k4', kind: 'fieldSuperposition', chartKey: 'r',
    title: '两个点电荷的场强矢量叠加', formula: 'E = √(E₁² + E₂² + 2E₁E₂cosθ)',
    insight: '场强是矢量。两个点电荷在场点产生的场强按平行四边形定则合成，夹角会改变合场强大小。',
    output: { symbol: 'E', name: '合场强大小', unit: 'N/C' },
    variables: [
      { key: 'q1', symbol: 'Q₁', name: '场源电荷 1 大小', unit: 'μC', min: 0, max: 10, step: 0.1, value: 3 },
      { key: 'q2', symbol: 'Q₂', name: '场源电荷 2 大小', unit: 'μC', min: 0, max: 10, step: 0.1, value: 2 },
      { key: 'r', symbol: 'r', name: '各电荷到场点距离', unit: 'm', min: 0.1, max: 1, step: 0.02, value: 0.4 },
      { key: 'theta', symbol: 'θ', name: '两场强矢量夹角', unit: '°', min: 0, max: 180, step: 1, value: 60 }
    ]
  },
  {
    id: 'pv-line-charge', pointId: 'p-k5', kind: 'lineField', chartKey: 'a',
    title: '均匀带电细棒的场强积分', formula: 'E = k|λ|L / [εᵣa√(a² + (L/2)²)]',
    insight: '把细棒分成电荷元后逐段积分；场点位于细棒中垂线上，水平分量抵消，竖直分量相加。',
    output: { symbol: 'E', name: '中垂线上场强', unit: 'N/C' },
    variables: [
      { key: 'lambda', symbol: 'λ', name: '线电荷密度', unit: 'μC/m', min: -10, max: 10, step: 0.1, value: 4 },
      { key: 'L', symbol: 'L', name: '细棒长度', unit: 'm', min: 0.2, max: 4, step: 0.1, value: 2 },
      { key: 'a', symbol: 'a', name: '场点到细棒距离', unit: 'm', min: 0.1, max: 2, step: 0.05, value: 0.5 },
      { key: 'er', symbol: 'εᵣ', name: '相对电容率', unit: '', min: 1, max: 10, step: 0.1, value: 1 }
    ]
  },
  {
    id: 'pv-electric-flux', pointId: 'p-k6', kind: 'flux', chartKey: 'theta',
    title: '匀强电场穿过矩形平面的通量', formula: 'Φₑ = E·ab·cosθ',
    insight: '通量取决于有效投影面积。θ=0° 时穿出的通量最大，θ=90° 时平面与电场平行，通量为零。',
    output: { symbol: 'Φₑ', name: '电场强度通量', unit: 'N·m²/C' },
    variables: [
      { key: 'E', symbol: 'E', name: '电场强度', unit: 'N/C', min: 0, max: 500, step: 10, value: 200 },
      { key: 'a', symbol: 'a', name: '矩形边长 a', unit: 'm', min: 0.1, max: 2, step: 0.05, value: 1 },
      { key: 'b', symbol: 'b', name: '矩形边长 b', unit: 'm', min: 0.1, max: 2, step: 0.05, value: 0.8 },
      { key: 'theta', symbol: 'θ', name: '场强与法线夹角', unit: '°', min: 0, max: 180, step: 1, value: 45 }
    ]
  },
  {
    id: 'pv-gauss-law', pointId: 'p-k7', kind: 'gauss', chartKey: 'q1',
    title: '高斯定理：闭合面内电荷与通量', formula: 'Φₑ = (q₁ + q₂ + q₃) / (ε₀εᵣ)',
    insight: '总通量只由闭合面内电荷的代数和决定；面外电荷可改变局部场强，但不改变闭合面的总通量。',
    output: { symbol: 'Φₑ', name: '闭合面总通量', unit: 'N·m²/C' },
    variables: [
      { key: 'q1', symbol: 'q₁', name: '面内电荷 1', unit: 'nC', min: -20, max: 20, step: 1, value: 8 },
      { key: 'q2', symbol: 'q₂', name: '面内电荷 2', unit: 'nC', min: -20, max: 20, step: 1, value: -3 },
      { key: 'q3', symbol: 'q₃', name: '面内电荷 3', unit: 'nC', min: -20, max: 20, step: 1, value: 5 },
      { key: 'er', symbol: 'εᵣ', name: '介质相对电容率', unit: '', min: 1, max: 10, step: 0.1, value: 1 }
    ]
  },
  {
    id: 'pv-gauss-shell', pointId: 'p-k8', kind: 'shell', chartKey: 'r',
    title: '均匀带电球壳内外的场强', formula: 'r<R：E=0；r≥R：E=k|q|/(εᵣr²)',
    insight: '球壳内部高斯面不包围电荷，因此场强为零；球壳外部等效于全部电荷集中在球心。',
    output: { symbol: 'E', name: '高斯面上场强', unit: 'N/C' },
    variables: [
      { key: 'q', symbol: 'q', name: '球壳总电荷', unit: 'μC', min: -10, max: 10, step: 0.1, value: 4 },
      { key: 'R', symbol: 'R', name: '球壳半径', unit: 'm', min: 0.1, max: 1, step: 0.02, value: 0.4 },
      { key: 'r', symbol: 'r', name: '高斯面半径', unit: 'm', min: 0.05, max: 1.5, step: 0.01, value: 0.8 },
      { key: 'er', symbol: 'εᵣ', name: '相对电容率', unit: '', min: 1, max: 10, step: 0.1, value: 1 }
    ]
  },
  {
    id: 'pv-field-work', pointId: 'p-k9', kind: 'work', chartKey: 'd',
    title: '静电场力做功与电势能变化', formula: 'Wₐᵦ = qEd·cosθ，ΔEₚ = −Wₐᵦ',
    insight: '静电场力做功只由初末位置决定。正功使电势能减少，负功使电势能增加，闭合路径总功为零。',
    output: { symbol: 'Wₐᵦ', name: '电场力做功', unit: 'J' },
    variables: [
      { key: 'q', symbol: 'q', name: '移动电荷', unit: 'μC', min: -10, max: 10, step: 0.1, value: 2 },
      { key: 'E', symbol: 'E', name: '匀强电场强度', unit: 'N/C', min: 0, max: 500, step: 10, value: 200 },
      { key: 'd', symbol: 'd', name: '位移大小', unit: 'm', min: 0, max: 2, step: 0.05, value: 0.8 },
      { key: 'theta', symbol: 'θ', name: '位移与电场夹角', unit: '°', min: 0, max: 180, step: 1, value: 30 }
    ]
  },
  {
    id: 'pv-potential-difference', pointId: 'p-k10', kind: 'potentialDifference', chartKey: 'd',
    title: '匀强电场中的电势差', formula: 'Vₐ = Vᵦ + Ed·cosθ',
    insight: '沿电场线方向电势降低。这里 θ 是从 a 到 b 的位移与电场方向的夹角，Uₐᵦ=Vₐ−Vᵦ。',
    output: { symbol: 'Vₐ', name: 'a 点电势', unit: 'V' },
    variables: [
      { key: 'E', symbol: 'E', name: '匀强电场强度', unit: 'V/m', min: 0, max: 500, step: 10, value: 200 },
      { key: 'd', symbol: 'd', name: 'a 到 b 的位移', unit: 'm', min: 0, max: 2, step: 0.05, value: 0.5 },
      { key: 'theta', symbol: 'θ', name: '位移与电场夹角', unit: '°', min: 0, max: 180, step: 1, value: 60 },
      { key: 'Vb', symbol: 'Vᵦ', name: 'b 点电势', unit: 'V', min: -200, max: 200, step: 5, value: 20 }
    ]
  },
  {
    id: 'pv-potential-superposition', pointId: 'p-k11', kind: 'potentialSum', chartKey: 'r',
    title: '两个点电荷的电势标量叠加', formula: 'V = k(q₁ + q₂) / (εᵣr)',
    insight: '两个场源到场点的距离均为 r。电势是标量，正负电荷的电势直接代数相加，不做矢量分解。',
    output: { symbol: 'V', name: '场点总电势', unit: 'V' },
    variables: [
      { key: 'q1', symbol: 'q₁', name: '点电荷 1', unit: 'nC', min: -20, max: 20, step: 1, value: 8 },
      { key: 'q2', symbol: 'q₂', name: '点电荷 2', unit: 'nC', min: -20, max: 20, step: 1, value: -3 },
      { key: 'r', symbol: 'r', name: '各电荷到场点距离', unit: 'm', min: 0.1, max: 2, step: 0.05, value: 0.5 },
      { key: 'er', symbol: 'εᵣ', name: '相对电容率', unit: '', min: 1, max: 10, step: 0.1, value: 1 }
    ]
  },
  {
    id: 'pv-potential-gradient', pointId: 'p-k12', kind: 'gradient', chartKey: 'x',
    title: '电势梯度与电荷的电势能', formula: 'V(x)=V₀+kx，Eₓ=−k，Eₚ=qV(x)',
    insight: '电势沿 x 方向线性变化，场强指向电势降低最快的方向；电势能还取决于放入该处的电荷。',
    output: { symbol: 'Eₚ', name: '电荷在 x 处的电势能', unit: 'J' },
    variables: [
      { key: 'V0', symbol: 'V₀', name: '原点电势', unit: 'V', min: -100, max: 100, step: 5, value: 50 },
      { key: 'k', symbol: 'k', name: '电势变化率 dV/dx', unit: 'V/m', min: -100, max: 100, step: 5, value: 40 },
      { key: 'x', symbol: 'x', name: '场点坐标', unit: 'm', min: -2, max: 2, step: 0.1, value: 0.8 },
      { key: 'q', symbol: 'q', name: '试探电荷', unit: 'μC', min: -10, max: 10, step: 0.1, value: 2 }
    ]
  },
  {
    id: 'pv-conductor-field', pointId: 'p-k13', kind: 'conductor', chartKey: 'A',
    title: '导体表面附近场强与试探电荷受力', formula: 'σ=Q/A，E=|σ|/(ε₀εᵣ)，F=|q|E',
    insight: '静电平衡导体内部场强为零，表面附近场强垂直表面；此处用均匀表面近似计算外侧试探电荷受力大小。',
    output: { symbol: 'F', name: '外侧试探电荷受力大小', unit: 'N' },
    variables: [
      { key: 'Q', symbol: 'Q', name: '导体表面电荷', unit: 'μC', min: -20, max: 20, step: 0.5, value: 6 },
      { key: 'A', symbol: 'A', name: '所取表面面积', unit: 'm²', min: 0.1, max: 2, step: 0.05, value: 0.5 },
      { key: 'er', symbol: 'εᵣ', name: '外部介质相对电容率', unit: '', min: 1, max: 10, step: 0.1, value: 1 },
      { key: 'q', symbol: 'q', name: '外侧试探电荷', unit: 'nC', min: -20, max: 20, step: 1, value: 4 }
    ]
  },
  {
    id: 'pv-dielectric-polarization', pointId: 'p-k14', kind: 'dielectric', chartKey: 'er',
    title: '电介质极化与总电偶极矩', formula: 'P=ε₀(εᵣ−1)E₀/εᵣ，p总=P·S·d',
    insight: '外加真空参考场 E₀ 使介质内部场强变为 E₀/εᵣ；极化强度与介质体积共同决定总电偶极矩。',
    output: { symbol: 'p总', name: '介质总电偶极矩', unit: 'C·m' },
    variables: [
      { key: 'E0', symbol: 'E₀', name: '真空参考场强', unit: 'V/m', min: 0, max: 500, step: 10, value: 200 },
      { key: 'er', symbol: 'εᵣ', name: '相对电容率', unit: '', min: 1, max: 10, step: 0.1, value: 3 },
      { key: 'S', symbol: 'S', name: '介质横截面积', unit: 'm²', min: 0.01, max: 0.2, step: 0.005, value: 0.05 },
      { key: 'd', symbol: 'd', name: '介质厚度', unit: 'm', min: 0.001, max: 0.02, step: 0.001, value: 0.005 }
    ]
  },
  {
    id: 'pv-capacitance', pointId: 'p-k15', kind: 'capacitance', chartKey: 'd',
    title: '平行板电容器的电荷储存', formula: 'C=ε₀εᵣS/d，Q=CU',
    insight: '增大极板面积或插入电介质会增大电容，增大板间距会减小电容；电压一定时 Q 与 C 成正比。',
    output: { symbol: 'Q', name: '极板电荷量大小', unit: 'C' },
    variables: [
      { key: 'er', symbol: 'εᵣ', name: '相对电容率', unit: '', min: 1, max: 10, step: 0.1, value: 2 },
      { key: 'S', symbol: 'S', name: '极板有效面积', unit: 'm²', min: 0.005, max: 0.1, step: 0.005, value: 0.02 },
      { key: 'd', symbol: 'd', name: '极板间距', unit: 'm', min: 0.001, max: 0.02, step: 0.001, value: 0.004 },
      { key: 'U', symbol: 'U', name: '极板间电压', unit: 'V', min: 0, max: 500, step: 10, value: 100 }
    ]
  },
  {
    id: 'pv-field-energy', pointId: 'p-k16', kind: 'energy', chartKey: 'U',
    title: '平行板电容器储存的电场能', formula: 'Wₑ=½CU²，C=ε₀εᵣS/d',
    insight: '能量储存在极板间的电场中。电容不变时能量与电压平方成正比，能量密度为 wₑ=½εE²。',
    output: { symbol: 'Wₑ', name: '电场总能量', unit: 'J' },
    variables: [
      { key: 'er', symbol: 'εᵣ', name: '相对电容率', unit: '', min: 1, max: 10, step: 0.1, value: 2 },
      { key: 'S', symbol: 'S', name: '极板有效面积', unit: 'm²', min: 0.005, max: 0.1, step: 0.005, value: 0.02 },
      { key: 'd', symbol: 'd', name: '极板间距', unit: 'm', min: 0.001, max: 0.02, step: 0.001, value: 0.004 },
      { key: 'U', symbol: 'U', name: '极板间电压', unit: 'V', min: 0, max: 500, step: 10, value: 100 }
    ]
  }
];

function physicsVizFmt(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '0';
  const abs = Math.abs(n);
  if (abs >= 10000 || abs < 0.01) {
    const parts = n.toExponential(2).split('e');
    const exp = String(Number(parts[1])).replace('-', '⁻').replace(/[0-9]/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);
    return `${parts[0]}×10${exp}`;
  }
  return String(Number(n.toPrecision(4)));
}

function physicsVizInputFmt(value) {
  return String(Number(Number(value).toFixed(6)));
}

window.PHYSICS_VIZ_ENGINE = {
  charge(v) {
    const n = v.n1 + v.n2 + v.n3 + v.n4;
    const value = n * 1.602e-19;
    return { value, level: Math.min(1, Math.abs(n) / 40), substitution: `Σq = (${physicsVizInputFmt(v.n1)} + ${physicsVizInputFmt(v.n2)} + ${physicsVizInputFmt(v.n3)} + ${physicsVizInputFmt(v.n4)}) × 1.602×10⁻¹⁹ = ${physicsVizFmt(value)} C`, aux: [`净元电荷数 N = ${n}`, value === 0 ? '系统整体电中性' : (value > 0 ? '系统带正电' : '系统带负电')] };
  },
  coulomb(v) {
    const value = 8.98755e9 * Math.abs(v.q1 * v.q2) * 1e-12 / (v.er * v.r * v.r);
    return { value, substitution: `F = 8.988×10⁹ × |${v.q1}×10⁻⁶ × ${v.q2}×10⁻⁶| / (${v.er} × ${v.r}²) = ${physicsVizFmt(value)} N`, aux: [`电荷符号：${v.q1 * v.q2 > 0 ? '同号相斥' : (v.q1 * v.q2 < 0 ? '异号相吸' : '至少一个电荷为零')}`, `距离平方 r² = ${physicsVizFmt(v.r * v.r)} m²`] };
  },
  netForce(v) {
    const q = (v.q1 + v.q2 + v.q3) * 1e-9;
    const value = v.E * q;
    return { value, substitution: `Fₓ = ${v.E} × (${v.q1} + ${v.q2} + ${v.q3})×10⁻⁹ = ${physicsVizFmt(value)} N`, aux: [`净电荷 q = ${physicsVizFmt(q)} C`, value === 0 ? '合力为零' : (value > 0 ? '合力沿 x 正方向' : '合力沿 x 负方向')] };
  },
  fieldSuperposition(v) {
    const e1 = 8.98755e9 * Math.abs(v.q1) * 1e-6 / (v.r * v.r);
    const e2 = 8.98755e9 * Math.abs(v.q2) * 1e-6 / (v.r * v.r);
    const rad = v.theta * Math.PI / 180;
    const value = Math.sqrt(Math.max(0, e1 * e1 + e2 * e2 + 2 * e1 * e2 * Math.cos(rad)));
    return { value, substitution: `E = √((${physicsVizFmt(e1)})² + (${physicsVizFmt(e2)})² + 2×(${physicsVizFmt(e1)})×(${physicsVizFmt(e2)})×cos${v.theta}°) = ${physicsVizFmt(value)} N/C`, aux: [`E₁ = ${physicsVizFmt(e1)} N/C`, `E₂ = ${physicsVizFmt(e2)} N/C`] };
  },
  lineField(v) {
    const value = 8.98755e9 * Math.abs(v.lambda) * 1e-6 * v.L / (v.er * v.a * Math.sqrt(v.a * v.a + (v.L / 2) ** 2));
    return { value, substitution: `E = 8.988×10⁹×|${v.lambda}|×10⁻⁶×${v.L} / (${v.er}×${v.a}×√(${v.a}²+${physicsVizFmt((v.L / 2) ** 2)})) = ${physicsVizFmt(value)} N/C`, aux: [`半棒长 L/2 = ${physicsVizFmt(v.L / 2)} m`, v.lambda >= 0 ? '场强方向背离细棒' : '场强方向指向细棒'] };
  },
  flux(v) {
    const value = v.E * v.a * v.b * Math.cos(v.theta * Math.PI / 180);
    return { value, substitution: `Φₑ = ${v.E}×${v.a}×${v.b}×cos${v.theta}° = ${physicsVizFmt(value)} N·m²/C`, aux: [`平面面积 S = ${physicsVizFmt(v.a * v.b)} m²`, `投影面积 S⊥ = ${physicsVizFmt(v.a * v.b * Math.cos(v.theta * Math.PI / 180))} m²`] };
  },
  gauss(v) {
    const q = (v.q1 + v.q2 + v.q3) * 1e-9;
    const value = q / (8.854e-12 * v.er);
    return { value, substitution: `Φₑ = (${v.q1}+${v.q2}+${v.q3})×10⁻⁹ / (8.854×10⁻¹²×${v.er}) = ${physicsVizFmt(value)} N·m²/C`, aux: [`面内净电荷 q = ${physicsVizFmt(q)} C`, '闭合面外电荷不计入右端'] };
  },
  shell(v) {
    const inside = v.r < v.R;
    const value = inside ? 0 : 8.98755e9 * Math.abs(v.q) * 1e-6 / (v.er * v.r * v.r);
    return { value, substitution: inside ? `r=${v.r} m < R=${v.R} m，面内净电荷为 0，因此 E = 0` : `E = 8.988×10⁹×|${v.q}|×10⁻⁶/(${v.er}×${v.r}²) = ${physicsVizFmt(value)} N/C`, aux: [inside ? '场点位于球壳内部' : '场点位于球壳上或外部', `球壳电荷面密度 σ = ${physicsVizFmt(v.q * 1e-6 / (4 * Math.PI * v.R * v.R))} C/m²`] };
  },
  work(v) {
    const value = v.q * 1e-6 * v.E * v.d * Math.cos(v.theta * Math.PI / 180);
    return { value, substitution: `Wₐᵦ = ${v.q}×10⁻⁶×${v.E}×${v.d}×cos${v.theta}° = ${physicsVizFmt(value)} J`, aux: [`电势能变化 ΔEₚ = ${physicsVizFmt(-value)} J`, value > 0 ? '电场力做正功' : (value < 0 ? '电场力做负功' : '电场力不做功')] };
  },
  potentialDifference(v) {
    const U = v.E * v.d * Math.cos(v.theta * Math.PI / 180);
    const value = v.Vb + U;
    return { value, substitution: `Vₐ = ${v.Vb} + ${v.E}×${v.d}×cos${v.theta}° = ${physicsVizFmt(value)} V`, aux: [`Uₐᵦ = Vₐ−Vᵦ = ${physicsVizFmt(U)} V`, U > 0 ? 'a 点电势较高' : (U < 0 ? 'b 点电势较高' : 'a、b 两点等势')] };
  },
  potentialSum(v) {
    const value = 8.98755e9 * (v.q1 + v.q2) * 1e-9 / (v.er * v.r);
    return { value, substitution: `V = 8.988×10⁹×(${v.q1}+${v.q2})×10⁻⁹/(${v.er}×${v.r}) = ${physicsVizFmt(value)} V`, aux: [`V₁ = ${physicsVizFmt(8.98755e9 * v.q1 * 1e-9 / (v.er * v.r))} V`, `V₂ = ${physicsVizFmt(8.98755e9 * v.q2 * 1e-9 / (v.er * v.r))} V`] };
  },
  gradient(v) {
    const potential = v.V0 + v.k * v.x;
    const value = v.q * 1e-6 * potential;
    return { value, substitution: `Eₚ = ${v.q}×10⁻⁶×(${v.V0}+${v.k}×${v.x}) = ${physicsVizFmt(value)} J`, aux: [`V(x) = ${physicsVizFmt(potential)} V`, `Eₓ = −dV/dx = ${physicsVizFmt(-v.k)} V/m`] };
  },
  conductor(v) {
    const sigma = v.Q * 1e-6 / v.A;
    const field = Math.abs(sigma) / (8.854e-12 * v.er);
    const value = Math.abs(v.q) * 1e-9 * field;
    return { value, substitution: `F = |${v.q}×10⁻⁹|×|${v.Q}×10⁻⁶/${v.A}|/(8.854×10⁻¹²×${v.er}) = ${physicsVizFmt(value)} N`, aux: [`面电荷密度 σ = ${physicsVizFmt(sigma)} C/m²`, `表面附近 E = ${physicsVizFmt(field)} N/C，导体内部 E=0`] };
  },
  dielectric(v) {
    const field = v.E0 / v.er;
    const polarization = 8.854e-12 * (v.er - 1) * field;
    const value = polarization * v.S * v.d;
    return { value, substitution: `p总 = 8.854×10⁻¹²×(${v.er}−1)×(${v.E0}/${v.er})×${v.S}×${v.d} = ${physicsVizFmt(value)} C·m`, aux: [`介质内 E = ${physicsVizFmt(field)} V/m`, `极化强度 P = ${physicsVizFmt(polarization)} C/m²，D = ${physicsVizFmt(8.854e-12 * v.E0)} C/m²`] };
  },
  capacitance(v) {
    const C = 8.854e-12 * v.er * v.S / v.d;
    const value = C * v.U;
    return { value, substitution: `Q = (8.854×10⁻¹²×${v.er}×${v.S}/${v.d})×${v.U} = ${physicsVizFmt(value)} C`, aux: [`电容 C = ${physicsVizFmt(C)} F`, `板间场强 E = ${physicsVizFmt(v.U / v.d)} V/m`] };
  },
  energy(v) {
    const C = 8.854e-12 * v.er * v.S / v.d;
    const value = 0.5 * C * v.U * v.U;
    const density = 0.5 * 8.854e-12 * v.er * (v.U / v.d) ** 2;
    return { value, substitution: `Wₑ = ½×(8.854×10⁻¹²×${v.er}×${v.S}/${v.d})×${v.U}² = ${physicsVizFmt(value)} J`, aux: [`电容 C = ${physicsVizFmt(C)} F`, `能量密度 wₑ = ${physicsVizFmt(density)} J/m³`] };
  }
};
