# 知课 AI 换电脑交接说明（可直接复制给接手的大模型）

你是接手「知课 AI · 基于课件的教学一体化平台」的新开发助手。请先完整读完以下现状，再开始操作。项目在 TRAE 内开发，参加「创熠」AI 聚变黑客松 AI+教育赛道，团队为杨敬雯、崔天晴、徐浩铭。今天是 2026-11-29，12:30 封版提交，逾期不再接收，封版后仓库和线上 Demo 都不能再改。当前约 12:00，距封版不足 1 小时。

一、项目定位与地址
- 项目名称：知课 AI · 基于课件的教学一体化平台。
- 一句话定位：把课件变成知识导图、练习、批改与学情的 AI 教学闭环，面向高校课堂，前端静态实现 + 轻量 Node 模型中转。
- GitHub 仓库：https://github.com/yyyy3046/AI- （public，main 分支）。
- 在线演示：https://37mm2aov7f1fc96uido.traesite.cn （以实际部署版本为准；如页面未更新，以本地 dist 和源码为准）。
- 离线单文件版：dist/知课AI-单文件版.html，双击即可打开，不需要服务器。
- 旧电脑本地目录：e:\AI+教育\trae文件开发；新电脑克隆后路径可以不同。

二、当前代码状态（以 Git 为准）
- 最新提交：11a4daa（2026-11-29 11:48，AI 出题失败提示改为服务暂不可用）；实际以 git log -1 为准。
- 本地 main 与 origin/main 已同步，0 ahead / 0 behind。
- 工作区除本交接文档外已无未提交改动；server.js、views-student.js、dist 等已由后续提交纳入仓库。
- 封版前只需确认最新提交已推送；本交接文档是否需要入库由团队决定；不要提交 server/llm-secret.json。
- 技术栈：原生 HTML / CSS / JavaScript，无 npm、无前端构建依赖。js 目录包含 accounts.js、actions.js、app.js、data.js、data-math.js、data-physics.js、deck-store.js、export-pdf.js、image-store.js、pptx.js、slide-decks.js、store.js、views-common.js、views-student.js、views-teacher.js。
- 运行方式：直接打开 dist 单文件版；或在仓库根目录运行 python -m http.server 5173，访问 http://127.0.0.1:5173/。
- 重新打包：python tools/build_dist.py，会把 index.html、styles.css、js/*.js、slides/ 内联成 dist/知课AI-单文件版.html；新增 JS 文件时要同步维护脚本里的 JS_FILES 顺序。
- 本地数据：业务数据在浏览器 localStorage；答题图片在 IndexedDB（库名 zhike-ai-answer-images）；模型密钥在服务端（环境变量 LLM_API_KEY 或 server/llm-secret.json），不在浏览器。换电脑或换浏览器不会带走业务数据，首次打开是种子数据。

三、当前完成程度
- 学生端：多课程、知识导图（章节/小节/知识点、公式、课件页码溯源）、课堂与作业、错题本与重做、举一反三（往年真题 / AI 出新题 / 真题+AI 混合）、AI 问答（按教材 / 按作业题，标注页码与“真实模型 / 本地兜底”）、拍照上传与手写公式识别、扫码或班级号入班、私信与广场。
- 教师端：课件工坊（PPTX 真实解析页数/文本/图片、PPT 章节导图卡片、教师编辑复核）、备课出题（教材例题 / 课后习题 / AI 出题 / 自拟题）、发布作业与试卷、批改复核（客观题自动判分、主观题 AI 初评 + 教师复核）、学情看板（知识点雷达、错题与提问汇总）、班级管理（班级号/二维码、学生管理、重置学生密码）、账号改密、整库导出/恢复、重置数据二次确认。
- AI 能力：固定使用 Agnes AI agnes-3.0-flash，前端同源调用 /api/llm，由 server.js 持有密钥并转发到 https://api.agnes-ai.cn/v1；前端已无模型配置入口。服务端未配置密钥或断网时自动回退本地演示答案，AI 评分仅供参考，教师复核后才是最终成绩。
- 参赛材料：docs/参赛材料/项目说明.md（含 AI 使用声明、3 条已知限制、Demo 操作路径、开发留痕索引）、docs/参赛材料/Demo基本操作路径.md。
- 开发留痕：docs/开发留痕/ 下有开发过程记录 PDF、开发提示词记录 PDF、7 张截图（05/06/07 为 TRAE 开发会话）。参赛必交的演示文稿 PPT 目前不在仓库里（docs/参赛材料/ 只有两个 md），需要恢复或重做。

四、还没做完的事（按优先级）
1. 重新部署线上 Demo：当前线上是旧版，必须用最新 dist 重新部署到原站点，并复验学生 / 教师主流程、AI 服务是否可用、PPT 导图卡片。部署后要实际打开线上地址检查，不能只看部署成功。
2. 补参赛演示 PPT（必交第 3 项）：仓库 docs/参赛材料/ 下没有 PPT。历史提交 3d51681 曾包含 docs/参赛材料/知课AI-参赛演示.pptx，可执行 git checkout 3d51681 -- "docs/参赛材料/知课AI-参赛演示.pptx" 恢复后更新，或直接重做。内容要覆盖问题来源、方案思路、核心功能、AI 作用、后续计划。
3. 确认工作区干净、最新提交已推送；本交接文档是否入库由团队决定。封版后不能再改。
4. 确认赛事提交入口：选手手册写的是“待公布”，实际通过选手群二维码进入飞书多维表格；同时确认 11/25 前的组队登记表已经提交。
5. 选交项：2 分钟内演示视频尚未制作；如时间允许可补。提交成功后截图保存成功页面。
6. 注意：线上 Demo 是旧版，不要用线上页面判断最新功能；以本地 dist 和源码为准。

五、换电脑后的起步步骤
1. 安装 Git、Python 3（打包脚本需要）；如需本地运行 server.js，再装 Node 20+。前端本身不需要 npm install。
2. 配置 Git 身份，准备 SSH key 或 GitHub PAT；克隆 git@github.com:yyyy3046/AI-.git（或 https://github.com/yyyy3046/AI-.git），进入仓库后确认在 main，git log -1 应为 11a4daa 或更新提交。
3. 打开 dist/知课AI-单文件版.html，或在根目录运行 python -m http.server 5173 后访问 127.0.0.1:5173，先走一遍教师 / 学生主流程。
4. 配置模型密钥（服务端）：前端没有模型配置入口。本地运行时在根目录执行 node server.js（默认 8000 端口），把密钥写入 server/llm-secret.json 的 apiKey 字段，或设置环境变量 LLM_API_KEY。Key 不在浏览器，换电脑必须重新配置；server/llm-secret.json 已被 .gitignore 排除。
5. 重新登录演示账号：student（学生）、gaoshu（高等数学教师）、wuli（大学物理教师）。演示口令已从仓库移除，需从团队内部记录或主办方获取，不在 GitHub 里；学生首次登录输入班级号 AI-2401 入班。
6. 服务端中转已接入：前端 store.js 调用同源 /api/llm，server.js 固定 agnes-3.0-flash 并转发到上游。直接双击单文件版或只用静态服务器时，/api/llm 不可用，AI 会走本地兜底；需要真实 AI 时必须运行 node server.js，或部署为可运行 Node 的站点。
7. 改完源码后执行 python tools/build_dist.py 重建单文件版，再刷新浏览器验证；Node 可用时先跑 node --check 检查改动的 JS。
8. 部署：使用 TRAE 的部署能力把最新 dist 重新部署到原站点，部署完成后实际打开线上地址复验。

六、注意事项
- 比赛要求核心开发在 TRAE 内完成，不要用其他平台生成核心部分；模型可以接入第三方，但要按项目说明如实写明。
- 仓库里不能出现任何 API Key；server/llm-secret.json 只保留在本机，已在 .gitignore 中排除。
- 演示数据只存在当前浏览器；换电脑后班级、作业、作答、上传课件都不会过去，需要重新入班 / 发布或使用种子数据。
- 服务端未配置密钥或上游不可用时，AI 会回退本地答案；路演前要确认演示环境的 server.js 与密钥可用，并准备离线单文件版和关键截图兜底。
- 线上 Demo 未更新前，评委看到的仍是旧版；封版前务必完成重新部署。
- 12:30 封版后不要再改仓库或线上内容；提交入口以选手群二维码为准。
