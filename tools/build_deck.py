# -*- coding: utf-8 -*-
"""生成知课 AI 参赛路演 PPT（16:9，纯 python-pptx 原生形状）。"""
import os
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from pptx.oxml.ns import qn
from lxml import etree

# ---------- 主题 ----------
INK    = RGBColor(0x1B, 0x25, 0x59)
INK2   = RGBColor(0x24, 0x30, 0x6B)
BRAND  = RGBColor(0x3B, 0x5B, 0xFD)
SKY    = RGBColor(0x38, 0xBD, 0xF8)
MINT   = RGBColor(0x10, 0xB9, 0x81)
AMBER  = RGBColor(0xF5, 0x9E, 0x0B)
ROSE   = RGBColor(0xE1, 0x4D, 0x6B)
BG     = RGBColor(0xF6, 0xF8, 0xFF)
CARD   = RGBColor(0xFF, 0xFF, 0xFF)
LINE   = RGBColor(0xDF, 0xE5, 0xF5)
TXT    = RGBColor(0x24, 0x2C, 0x45)
MUTED  = RGBColor(0x6B, 0x74, 0x88)
WHITE  = RGBColor(0xFF, 0xFF, 0xFF)
SOFT   = RGBColor(0xEE, 0xF2, 0xFF)

SERIF = "SimSun"            # 标题衬线
SANS  = "Microsoft YaHei"   # 正文无衬线

SW, SH = 13.333, 7.5
M = 0.62                    # 页边距


def set_font(run, name, size, bold=False, color=TXT, spacing=None):
    run.font.name = name
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = color
    rPr = run._r.get_or_add_rPr()
    ea = rPr.find(qn("a:ea"))
    if ea is None:
        ea = etree.SubElement(rPr, qn("a:ea"))
    ea.set("typeface", name)
    if spacing is not None:
        rPr.set("spc", str(int(spacing * 100)))


def text(slide, s, x, y, w, h, size=14, color=TXT, bold=False, font=SANS,
         align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP, line=1.2, spacing=None):
    box = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = box.text_frame
    tf.word_wrap = True
    tf.margin_left = 0
    tf.margin_right = 0
    tf.margin_top = 0
    tf.margin_bottom = 0
    tf.vertical_anchor = anchor
    lines = s.split("\n")
    for i, ln in enumerate(lines):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        p.line_spacing = line
        r = p.add_run()
        r.text = ln
        set_font(r, font, size, bold, color, spacing)
    return box


def rect(slide, x, y, w, h, fill=CARD, line_color=None, radius=0.08, shape=MSO_SHAPE.ROUNDED_RECTANGLE):
    sp = slide.shapes.add_shape(shape, Inches(x), Inches(y), Inches(w), Inches(h))
    if shape == MSO_SHAPE.ROUNDED_RECTANGLE:
        try:
            sp.adjustments[0] = radius
        except Exception:
            pass
    if fill is None:
        sp.fill.background()
    else:
        sp.fill.solid()
        sp.fill.fore_color.rgb = fill
    if line_color is None:
        sp.line.fill.background()
    else:
        sp.line.color.rgb = line_color
        sp.line.width = Pt(1)
    sp.shadow.inherit = False
    return sp


def circle(slide, x, y, d, fill=BRAND):
    sp = slide.shapes.add_shape(MSO_SHAPE.OVAL, Inches(x), Inches(y), Inches(d), Inches(d))
    sp.fill.solid()
    sp.fill.fore_color.rgb = fill
    sp.line.fill.background()
    sp.shadow.inherit = False
    return sp


def chip(slide, s, x, y, w, color=BRAND, size=10.5, fill=SOFT):
    rect(slide, x, y, w, 0.32, fill=fill, radius=0.5)
    text(slide, s, x, y + 0.055, w, 0.24, size=size, color=color, bold=True, align=PP_ALIGN.CENTER)


def bg(slide, color):
    f = slide.background.fill
    f.solid()
    f.fore_color.rgb = color


def header(slide, num, title, sub):
    text(slide, num, M, 0.40, 1.8, 0.26, 10.5, BRAND, True)
    text(slide, title, M, 0.70, 11.6, 0.62, 30, INK, True, SERIF)
    text(slide, sub, M, 1.34, 11.6, 0.36, 12, MUTED)
    ln = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(M), Inches(1.12), Inches(0.56), Inches(0.055))
    ln.fill.solid(); ln.fill.fore_color.rgb = BRAND; ln.line.fill.background(); ln.shadow.inherit = False


def footer(slide, idx, total=12):
    text(slide, "知课 AI ｜ AI+教育 ｜ 创熠 AI 聚变黑客松", M, SH - 0.42, 8.0, 0.25, 8.5, MUTED)
    text(slide, f"{idx:02d} / {total}", SW - M - 1.0, SH - 0.42, 1.0, 0.25, 8.5, MUTED, align=PP_ALIGN.RIGHT)


def notes(slide, s):
    slide.notes_slide.notes_text_frame.text = s


def build():
    prs = Presentation()
    prs.slide_width = Inches(SW)
    prs.slide_height = Inches(SH)
    blank = prs.slide_layouts[6]

    # ========== 1 封面 ==========
    s = prs.slides.add_slide(blank); bg(s, INK)
    rect(s, 8.9, 0.0, 3.9, 3.9, fill=INK2, radius=0.5, shape=MSO_SHAPE.OVAL)
    rect(s, 10.9, 4.7, 2.3, 2.3, fill=RGBColor(0x20, 0x2B, 0x63), radius=0.5, shape=MSO_SHAPE.OVAL)
    rect(s, M, 1.35, 0.9, 0.06, fill=SKY, radius=0)
    text(s, "创熠 AI 聚变黑客松 · AI+教育赛道", M + 1.05, 1.2, 7.0, 0.35, 13, SKY, True, spacing=1)
    text(s, "知课 AI", M, 1.85, 8.0, 1.25, 60, WHITE, True, SERIF, spacing=2.5)
    text(s, "基于课件的教学一体化平台", M, 3.08, 8.0, 0.55, 25, RGBColor(0xD8, 0xE2, 0xFF), False, SERIF)
    text(s, "把课件变成知识导图、练习、批改与学情的 AI 教学闭环", M, 3.72, 8.6, 0.4, 14, RGBColor(0xA9, 0xB8, 0xE8))
    chip(s, "可现场运行 Demo", M, 4.55, 1.85, BRAND, 10.5, RGBColor(0x2C, 0x3A, 0x86))
    chip(s, "离线单文件版", M + 1.98, 4.55, 1.75, SKY, 10.5, RGBColor(0x2C, 0x3A, 0x86))
    chip(s, "TRAE 开发", M + 3.86, 4.55, 1.3, MINT, 10.5, RGBColor(0x2C, 0x3A, 0x86))
    text(s, "团队：杨敬雯 · 崔天晴 · 徐浩铭", M, 6.28, 7.0, 0.3, 12, RGBColor(0xB9, 0xC5, 0xEC))
    text(s, "2026.11.27 — 11.29 ｜ 48 小时限时共创", M, 6.62, 7.0, 0.3, 11, RGBColor(0x8F, 0x9C, 0xC7))
    notes(s, "开场先讲清为谁、解决什么问题：高校课堂里，课件、练习、批改、学情四段是断开的。知课 AI 用一条主线把它们串起来，并且让 AI 的每个回答都能回到课件页码。")

    # ========== 2 目录 ==========
    s = prs.slides.add_slide(blank); bg(s, BG)
    header(s, "CONTENTS", "目录", "5 分钟路演：问题 → 方案 → 功能 → AI → 计划")
    items = [
        ("01", "问题来源", "真实课堂里被切碎的四段工作", BRAND),
        ("02", "方案思路", "一条以课件为原点的主线", SKY),
        ("03", "核心功能", "学生端与教师端的完整闭环", MINT),
        ("04", "AI 如何参与", "五类真实模型任务与约束", AMBER),
        ("05", "技术与边界", "纯前端、数据来源与降级", ROSE),
        ("06", "后续计划", "从演示闭环到真实课堂", INK),
    ]
    for i, (n, t, d, c) in enumerate(items):
        col, row = i % 2, i // 2
        x = M + col * 6.12
        y = 1.92 + row * 1.62
        rect(s, x, y, 5.78, 1.34, CARD, LINE)
        rect(s, x, y, 0.07, 1.34, c, radius=0)
        text(s, n, x + 0.28, y + 0.3, 0.7, 0.6, 26, c, True, SERIF)
        text(s, t, x + 1.08, y + 0.26, 4.4, 0.4, 17, INK, True, SERIF, spacing=1)
        text(s, d, x + 1.08, y + 0.74, 4.4, 0.3, 11.5, MUTED)
    footer(s, 2)
    notes(s, "六段结构，对应评委关注的：真实需求、方案完整性、功能完成度、AI 作用、工程约束与后续价值。")

    # ========== 3 问题来源 ==========
    s = prs.slides.add_slide(blank); bg(s, BG)
    header(s, "01 PROBLEM", "问题来源：一节课的四段工作，彼此断开", "来自教师 / 学生访谈与匿名问卷的共性反馈")
    probs = [
        ("备", "备课与拆解靠手工", "一份 PPT 要人工拆成知识点、公式与页码，换个班还要重做一遍。", "老师：讲完一页，学生问“这是第几页”，我也要翻半天。", BRAND),
        ("练", "练习与课件对不上", "题在题库、课件在 PPT，学生做错后不知道该回看哪一页。", "学生：错了只能看答案，不知道回看哪一页。", SKY),
        ("评", "批改与学情滞后", "客观题要手改，主观题更难给过程分；讲评时已想不起谁错在哪。", "老师：一个班的错题，靠印象讲，容易漏。", AMBER),
    ]
    for i, (icon, t, d, quote, c) in enumerate(probs):
        x = M + i * 4.06
        rect(s, x, 1.86, 3.82, 3.5, CARD, LINE)
        circle(s, x + 0.28, 2.08, 0.62, c)
        text(s, icon, x + 0.28, 2.16, 0.62, 0.4, 16, WHITE, True, SANS, PP_ALIGN.CENTER)
        text(s, t, x + 1.02, 2.1, 2.6, 0.4, 15, INK, True, SERIF)
        text(s, d, x + 0.28, 2.92, 3.28, 0.95, 11.5, TXT, line=1.35)
        rect(s, x + 0.28, 3.96, 3.28, 0.92, SOFT, None, 0.12)
        text(s, quote, x + 0.42, 4.06, 3.0, 0.75, 10.5, MUTED, line=1.3)
    rect(s, M, 5.62, 12.1, 0.9, INK, None, 0.12)
    text(s, "共性：课件、练习、批改、学情各自为战；AI 回答很流畅，却回不到课件原文，老师不敢用。",
         M + 0.35, 5.86, 11.4, 0.45, 14, WHITE, True, SERIF)
    footer(s, 3)
    notes(s, "不堆砌功能，只讲三个断点。最后一句是产品的核心判断：AI 必须可核对，才能进课堂。")

    # ========== 4 方案思路 ==========
    s = prs.slides.add_slide(blank); bg(s, BG)
    header(s, "02 SOLUTION", "方案思路：以课件为原点，串起一条教学主线", "教师只上传课件，其余环节由同一条数据链自动衔接")
    steps = ["上传课件", "抽取知识点", "生成导图与题目", "课堂作答", "批改与讲评", "学情回流"]
    w, gap = 1.92, 0.08
    start = (SW - (len(steps) * w + (len(steps) - 1) * gap)) / 2
    ln = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(start), Inches(2.18), Inches(len(steps) * w + (len(steps) - 1) * gap), Inches(0.04))
    ln.fill.solid(); ln.fill.fore_color.rgb = LINE; ln.line.fill.background(); ln.shadow.inherit = False
    for i, st in enumerate(steps):
        x = start + i * (w + gap)
        c = BRAND if i in (0, 2, 4) else SKY
        rect(s, x, 1.72, w, 1.0, CARD, c)
        circle(s, x + w / 2 - 0.17, 1.55, 0.34, c)
        text(s, str(i + 1), x + w / 2 - 0.17, 1.6, 0.34, 0.24, 10, WHITE, True, align=PP_ALIGN.CENTER)
        text(s, st, x + 0.06, 1.98, w - 0.12, 0.55, 12, INK, True, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)
    vals = [
        ("同一份数据", "章节 / 小节 / 知识点 / 页码只维护一次，导图、题目、学情共用。", BRAND),
        ("每个结论可溯源", "AI 回答、题目解析、学情明细都能一键跳回课件原文。", SKY),
        ("老师掌握节奏", "发布、限时、截止、复核、讲评都由教师端控制。", MINT),
    ]
    for i, (t, d, c) in enumerate(vals):
        x = M + i * 4.06
        rect(s, x, 3.5, 3.82, 2.3, CARD, LINE)
        rect(s, x, 3.5, 3.82, 0.07, c, radius=0)
        text(s, t, x + 0.3, 3.78, 3.2, 0.4, 16, INK, True, SERIF)
        text(s, d, x + 0.3, 4.34, 3.2, 1.2, 12, TXT, line=1.45)
    text(s, "产品不做“另一个聊天框”，而是把 AI 放进老师已有的教学动作里。", M, 6.16, 12.1, 0.4, 13, BRAND, True, SERIF)
    footer(s, 4)
    notes(s, "主线六步对应产品信息架构。强调：不是加一个 AI 功能，而是把四段工作接起来。")

    # ========== 5 学生端 ==========
    s = prs.slides.add_slide(blank); bg(s, BG)
    header(s, "03 PRODUCT", "核心功能 · 学生端", "从看懂一页课件，到做对一类题")
    feats = [
        ("知识导图", "10 章 68 节 140 个知识点，可折叠、缩放、按范围切换；点击知识点看公式与课件页码。", BRAND),
        ("课件 PPT", "按页码浏览，只保留知识点摘要与原文，学生看到的就是老师讲的那一页。", SKY),
        ("自我检测", "按章节标记“已掌握 / 待巩固”，筛选后仍保留完整知识树。", MINT),
        ("课堂与作业", "课堂问答逐题限时，课后作业按待完成 / 已截止 / 已完成聚合。", AMBER),
        ("AI 问答", "教材问答与作业题问答两种模式，回答必须带页码、原文引用与跳转。", ROSE),
        ("错题举一反三", "错题本一键生成同知识点变式题，也可用真题 / AI / 混合组卷。", INK),
    ]
    for i, (t, d, c) in enumerate(feats):
        col, row = i % 3, i // 3
        x = M + col * 4.06
        y = 1.78 + row * 2.36
        rect(s, x, y, 3.82, 2.1, CARD, LINE)
        circle(s, x + 0.26, y + 0.24, 0.4, c)
        text(s, ["图", "页", "检", "课", "问", "反"][i], x + 0.26, y + 0.31, 0.4, 0.26, 10, WHITE, True, align=PP_ALIGN.CENTER)
        text(s, t, x + 0.8, y + 0.28, 2.8, 0.35, 15, INK, True, SERIF)
        text(s, d, x + 0.28, y + 0.83, 3.28, 1.1, 11.5, TXT, line=1.4)
    text(s, "移动端 390px 适配：无横向溢出、无文字遮挡，课堂上用手机即可作答。", M, 6.58, 12.1, 0.3, 11, MUTED)
    footer(s, 5)
    notes(s, "学生端只讲三件事：看得懂（导图+课件）、做得完（课堂与作业）、补得上（错题举一反三）。")

    # ========== 6 教师端 ==========
    s = prs.slides.add_slide(blank); bg(s, BG)
    header(s, "03 PRODUCT", "核心功能 · 教师端", "备课、发布、批改、学情，都在一个工作台")
    tfeats = [
        ("课件工坊", "页码标注、导图订正、课件预览；教材例题、课后习题、AI 出题统一发放。", BRAND),
        ("组卷与发布", "课堂问答支持选择 / 判断 / 填空 / 大题，整场限时 + 每题限时。", SKY),
        ("批改复核", "客观题自动判分、采分点标注；主观题 AI 初评 + 教师逐题复核。", MINT),
        ("学情看板", "知识点掌握度雷达图，未测不伪造 0%；共性问题与错题按知识点聚合。", AMBER),
        ("问答汇总", "私信、问答广场、AI 提问按知识点合并，标注问的人数和错题人数。", ROSE),
        ("班级管理", "专业 → 行政班 → 课程三层模型，一门课可开多个班，学生入班即得课程。", INK),
    ]
    for i, (t, d, c) in enumerate(tfeats):
        col, row = i % 3, i // 3
        x = M + col * 4.06
        y = 1.78 + row * 2.36
        rect(s, x, y, 3.82, 2.1, CARD, LINE)
        rect(s, x, y, 0.07, 2.1, c, radius=0)
        text(s, t, x + 0.3, y + 0.26, 3.2, 0.35, 15, INK, True, SERIF)
        text(s, d, x + 0.3, y + 0.82, 3.2, 1.15, 11.5, TXT, line=1.4)
    text(s, "一次发布即可覆盖多个班级；数据按课程 + 班级隔离，跨课不混放。", M, 6.58, 12.1, 0.3, 11, MUTED)
    footer(s, 6)
    notes(s, "教师端突出“减负”：少手工、少重复、讲评有依据。")

    # ========== 7 AI 作用 ==========
    s = prs.slides.add_slide(blank); bg(s, BG)
    header(s, "04 AI", "AI 在方案里的作用：五类真实任务", "不是装饰性问答，每一类都对应一个教学动作")
    rows = [
        ("教材问答", "基于命中知识点片段作答，带页码与原文引用", "证据：章节 / 小节 / 页码 + 原文卡片"),
        ("AI 出题", "按知识点、难度、题量生成，或生成同知识点变式题", "约束：必须落在课程知识点内"),
        ("主观题判分", "对照采分点给出分数与评语", "边界：分数夹取到 0—满分，教师可改"),
        ("手写公式识别", "视觉模型逐行转 LaTeX，再与标准解答逐步比对", "兜底：失败回退文本判分 / 本地评分"),
        ("学情与讲评", "把提问与错题按知识点聚合，定位共性难点", "输出：问的人数 + 错题人数 + 错误率"),
    ]
    tbl_shape = s.shapes.add_table(len(rows) + 1, 3, Inches(M), Inches(1.8), Inches(12.1), Inches(4.1))
    tbl = tbl_shape.table
    tbl.columns[0].width = Inches(2.2)
    tbl.columns[1].width = Inches(6.2)
    tbl.columns[2].width = Inches(3.7)
    heads = ["场景", "模型做什么", "输出与约束"]
    for j, h in enumerate(heads):
        cell = tbl.cell(0, j)
        cell.fill.solid(); cell.fill.fore_color.rgb = INK
        cell.margin_left = Inches(0.16); cell.margin_right = Inches(0.1)
        cell.margin_top = Inches(0.08); cell.margin_bottom = Inches(0.08)
        cell.vertical_anchor = MSO_ANCHOR.MIDDLE
        p = cell.text_frame.paragraphs[0]
        r = p.add_run(); r.text = h
        set_font(r, SANS, 12, True, WHITE)
    for i, (a, b, c) in enumerate(rows, start=1):
        vals = [a, b, c]
        for j, v in enumerate(vals):
            cell = tbl.cell(i, j)
            cell.fill.solid(); cell.fill.fore_color.rgb = CARD if i % 2 else SOFT
            cell.margin_left = Inches(0.16); cell.margin_right = Inches(0.1)
            cell.margin_top = Inches(0.06); cell.margin_bottom = Inches(0.06)
            cell.vertical_anchor = MSO_ANCHOR.MIDDLE
            p = cell.text_frame.paragraphs[0]
            r = p.add_run(); r.text = v
            set_font(r, SANS, 11.5, j == 0, INK if j == 0 else TXT)
    text(s, "默认模型 Agnes · agnes-3.0-flash（OpenAI 兼容接口）；顶栏可切换 DeepSeek / 硅基流动 / OpenRouter / 通义 / 自定义。",
         M, 6.18, 12.1, 0.5, 10.5, MUTED, line=1.35)
    footer(s, 7)
    notes(s, "逐项说明模型输入输出和边界。评委最关心 AI 到底做了什么、出错怎么办。")

    # ========== 8 AI 工程化 ==========
    s = prs.slides.add_slide(blank); bg(s, INK)
    text(s, "04 AI", M, 0.42, 2.0, 0.3, 11, SKY, True)
    text(s, "让 AI 可核对：四条工程约束", M, 0.7, 11.8, 0.62, 30, WHITE, True, SERIF, spacing=1.5)
    text(s, "模型可以自由接，但课堂里不能“看起来对”。", M, 1.4, 11.8, 0.36, 12.5, RGBColor(0xAE, 0xBD, 0xE9))
    eng = [
        ("01", "页码锚定与生成解耦", "原文引用卡片、页码按钮由前端知识点匹配层给出；模型只负责在命中片段内组织语言。", SKY),
        ("02", "命中阈值 + 诚实回退", "匹配分数不达标且用户未主动选页时，明确回答“教材未覆盖”，不硬塞默认页。", MINT),
        ("03", "全链路降级", "未配 Key、超时、识别失败时，依次回退到文本判分、本地评分与演示回答，演示不中断。", AMBER),
        ("04", "隐私与密钥", "API Key 只存本机 localStorage，不进代码、不入仓库；教师端学生姓名统一匿名。", ROSE),
    ]
    for i, (n, t, d, c) in enumerate(eng):
        col, row = i % 2, i // 2
        x = M + col * 6.14
        y = 2.0 + row * 2.16
        rect(s, x, y, 5.86, 1.92, INK2, None, 0.1)
        rect(s, x, y, 0.06, 1.92, c, radius=0)
        text(s, n, x + 0.26, y + 0.2, 0.6, 0.35, 13, c, True, SERIF)
        text(s, t, x + 0.86, y + 0.18, 4.7, 0.38, 15, WHITE, True, SERIF)
        text(s, d, x + 0.28, y + 0.72, 5.3, 1.0, 11.5, RGBColor(0xC5, 0xD0, 0xF0), line=1.4)
    text(s, "这是产品能进课堂的前提：AI 的每个结论，老师都能核对。", M, 6.52, 12.1, 0.35, 13, SKY, True, SERIF)
    footer(s, 8)
    notes(s, "这一页是技术亮点：不追求模型多强，而是保证可核对、可降级、可交付。")

    # ========== 9 演示路径 ==========
    s = prs.slides.add_slide(blank); bg(s, BG)
    header(s, "05 DEMO", "现场演示路径与示例数据", "5 分钟内可完整走通：教师发布 → 学生作答 → 自动判分 → 学情回流")
    steps = [
        ("1", "教师登录 gaoshu", "课件工坊查看导图与页码；发布一场课堂问答或课后作业。"),
        ("2", "学生登录 student", "完成课堂问答（含限时与拍照作答），查看标准答案与 AI 讲题。"),
        ("3", "回到教师端", "批改复核、学情雷达、问题汇总；错题本一键变式重做。"),
    ]
    for i, (n, t, d) in enumerate(steps):
        y = 1.86 + i * 1.32
        rect(s, M, y, 6.6, 1.14, CARD, LINE)
        circle(s, M + 0.22, y + 0.27, 0.56, BRAND if i != 1 else SKY)
        text(s, n, M + 0.22, y + 0.36, 0.56, 0.4, 15, WHITE, True, align=PP_ALIGN.CENTER)
        text(s, t, M + 0.98, y + 0.2, 5.3, 0.35, 14, INK, True)
        text(s, d, M + 0.98, y + 0.62, 5.4, 0.4, 11, MUTED)
    rect(s, 7.6, 1.86, 5.12, 3.9, CARD, LINE)
    text(s, "演示账号", 7.9, 2.06, 4.5, 0.35, 14, INK, True, SERIF)
    accs = [("学生", "student", "123456"), ("教师 · 高数", "gaoshu", "123456"), ("教师 · 大物", "wuli", "123456")]
    for i, (role, u, p) in enumerate(accs):
        y = 2.52 + i * 0.66
        text(s, role, 7.9, y, 1.6, 0.3, 11, MUTED)
        text(s, u, 9.55, y, 1.2, 0.3, 11.5, INK, True)
        text(s, p, 10.85, y, 0.9, 0.3, 11, TXT)
    rect(s, 7.9, 4.52, 4.52, 0.02, LINE, None, 0)
    text(s, "在线演示", 7.9, 4.68, 1.4, 0.3, 10.5, MUTED)
    text(s, "https://37mj8hrg4jlkf43h7df.traesite.cn", 7.9, 5.0, 4.7, 0.3, 9.5, BRAND, True)
    text(s, "离线单文件：dist/知课AI-单文件版.html", 7.9, 5.38, 4.7, 0.3, 10.5, MUTED)
    text(s, "预置高等数学（全书 10 章）与大学物理（静电场）两门课程，含 127 道高数真题。", M, 5.92, 12.1, 0.5, 11, MUTED)
    footer(s, 9)
    notes(s, "现场按这三步走。若网络异常，直接打开单文件版，演示不中断。")

    # ========== 10 技术与边界 ==========
    s = prs.slides.add_slide(blank); bg(s, BG)
    header(s, "05 TECH", "技术实现与数据边界", "纯前端静态站点，零构建依赖，可离线运行")
    rect(s, M, 1.82, 5.9, 4.55, CARD, LINE)
    text(s, "技术实现", M + 0.3, 2.0, 5.3, 0.35, 15, INK, True, SERIF)
    tech = [
        "原生 HTML / CSS / JavaScript，无后端、无 npm 构建依赖",
        "状态与答题数据存 localStorage，顶栏「重置演示」恢复初始",
        "单文件版由 tools/build_dist.py 把源码与幻灯片图片内联",
        "PDF 练习卷零依赖生成，可离线导出 3 页 A4",
        "模型经 OpenAI 兼容协议由浏览器直连，可自由切换",
    ]
    for i, t in enumerate(tech):
        text(s, "·", M + 0.3, 2.52 + i * 0.52, 0.2, 0.3, 13, BRAND, True)
        text(s, t, M + 0.55, 2.52 + i * 0.52, 5.1, 0.45, 11.5, TXT, line=1.3)
    rect(s, 6.84, 1.82, 5.88, 4.55, CARD, LINE)
    text(s, "第三方与模型接口", 7.14, 2.0, 5.3, 0.35, 15, INK, True, SERIF)
    ext = [
        ("jsQR 1.4.0", "浏览器端扫码入班（CDN）"),
        ("api.qrserver.com", "生成班级二维码图片"),
        ("Agnes agnes-3.0-flash", "默认对话 / 出题 / 判分模型"),
        ("视觉模型（可配置）", "手写照片识别与 LaTeX 转录"),
        ("DeepSeek / 硅基流动 / OpenRouter / 通义", "可切换的 OpenAI 兼容服务"),
    ]
    for i, (a, b) in enumerate(ext):
        y = 2.52 + i * 0.72
        text(s, a, 7.14, y, 5.3, 0.28, 11, INK, True)
        text(s, b, 7.14, y + 0.28, 5.3, 0.28, 10.5, MUTED)
    text(s, "素材声明：课件内容为团队自编演示数据与自制幻灯片；用户访谈与问卷为团队自主调研，均已标注出处。",
         M, 6.52, 12.1, 0.45, 10.5, MUTED, line=1.35)
    footer(s, 10)
    notes(s, "如实说明第三方组件与模型来源，符合手册对“可复现、可核查”的要求。")

    # ========== 11 后续计划 ==========
    s = prs.slides.add_slide(blank); bg(s, BG)
    header(s, "06 ROADMAP", "后续计划：从演示闭环到真实课堂", "先做深一条主线，再逐步接入真实教学流程")
    plans = [
        ("近期 · 1 个月", "真实课件接入", ["支持 PDF / PPTX 批量导入与自动拆页", "知识点抽取接入教师校对流程", "课堂问答支持投屏讲评模式"], BRAND),
        ("中期 · 1 学期", "校内试点", ["与 2—3 门课程共建题库与学情口径", "接入学校账号与班级数据", "形成可复用的课程模板"], SKY),
        ("长期 · 1 学年", "平台化", ["多课程、多院系的知识资产沉淀", "教师协作备课与题目共享", "基于真实学情的个性化练习推荐"], MINT),
    ]
    for i, (t, st, items, c) in enumerate(plans):
        x = M + i * 4.06
        rect(s, x, 1.86, 3.82, 3.9, CARD, LINE)
        rect(s, x, 1.86, 3.82, 0.08, c, radius=0)
        text(s, t, x + 0.28, 2.06, 3.2, 0.3, 11, c, True)
        text(s, st, x + 0.28, 2.42, 3.2, 0.4, 17, INK, True, SERIF)
        for j, it in enumerate(items):
            text(s, "—", x + 0.28, 3.02 + j * 0.66, 0.2, 0.3, 11, c, True)
            text(s, it, x + 0.55, 3.0 + j * 0.66, 3.0, 0.55, 11, TXT, line=1.3)
    text(s, "48 小时完成的是可运行的闭环；下一步把它交给真实课堂检验。", M, 6.12, 12.1, 0.4, 13, BRAND, True, SERIF)
    footer(s, 11)
    notes(s, "后续计划按时间递进，强调先做深一条主线，不盲目铺功能。")

    # ========== 12 结尾 ==========
    s = prs.slides.add_slide(blank); bg(s, INK)
    rect(s, 10.65, 5.2, 2.1, 2.1, INK2, None, 0.5, MSO_SHAPE.OVAL)
    text(s, "让每一页课件，", M, 2.1, 10.5, 0.75, 34, WHITE, True, SERIF, spacing=1.5)
    text(s, "都能长出一堂课。", M, 2.92, 10.5, 0.75, 34, SKY, True, SERIF, spacing=1.5)
    text(s, "知课 AI · 基于课件的教学一体化平台", M, 4.0, 10.0, 0.35, 15, RGBColor(0xC5, 0xD0, 0xF0))
    text(s, "github.com/yyyy3046/AI-", M, 4.6, 6.0, 0.32, 12, RGBColor(0xAE, 0xBD, 0xE9))
    text(s, "37mj8hrg4jlkf43h7df.traesite.cn", M, 4.98, 6.0, 0.32, 12, RGBColor(0xAE, 0xBD, 0xE9))
    text(s, "谢谢聆听 · 欢迎现场体验 Demo", M, 5.8, 8.0, 0.4, 13, SKY, True, SERIF)
    notes(s, "结尾留时间现场操作 Demo，并准备截图/录屏作为应急备份。")

    out_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "docs", "参赛材料")
    os.makedirs(out_dir, exist_ok=True)
    out = os.path.join(out_dir, "知课AI-参赛演示.pptx")
    prs.save(out)
    print("saved", out, "slides", len(prs.slides))


if __name__ == "__main__":
    build()
