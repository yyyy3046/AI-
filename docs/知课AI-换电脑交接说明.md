# 知课 AI 换电脑交接说明（可直接复制给接手的大模型）

你是接手「知课 AI · 基于课件的教学一体化平台」的新开发助手。请先完整读完以下现状，再开始操作。项目在 TRAE 内开发，参加「创熠」AI 聚变黑客松 AI+教育赛道，团队为杨敬雯、崔天晴、徐浩铭。今天是 2026-11-29，12:30 封版提交，逾期不再接收；封版后仓库和线上 Demo 都不能再改。当前约 12:03，距封版约 27 分钟。

一、项目定位与地址
- 项目名称：知课 AI · 基于课件的教学一体化平台。
- 一句话定位：把课件变成知识导图、练习、批改与学情的 AI 教学闭环，面向高校课堂。
- 参赛赛道：AI+教育。
- 团队成员：杨敬雯、崔天晴、徐浩铭。
- 开发平台：TRAE（核心开发与 AI 编程均在 TRAE 内完成）。
- GitHub 仓库：https://github.com/yyyy3046/AI- （public，main 分支）。
- 最新提交：92006f4（2026-11-29 11:58，更新线上演示地址并同步参赛文档与提示词记录）。本地 main 与 origin/main 同步，0 ahead / 0 behind；截至 92006f4 提交时工作区干净。本次交接说明的更新尚未提交，提交后才会进入新电脑的克隆。
- 线上演示：https://37mm2aov7f1fc96uido.traesite.cn （已实际访问，HTTP 200，返回内容长度 3,847,472 字节，与本地 dist 单文件版一致）。
- 旧演示地址已废弃，不要再用。
- 离线单文件版：dist/知课AI-单文件版.html，双击可打开，不需要服务器。
- 旧电脑本地目录：e:\AI+教育\trae文件开发；新电脑克隆后路径可不同。

二、当前架构与技术栈
- 前端：原生 HTML / CSS / JavaScript，无 npm、无前端构建依赖。js 目录包含 accounts.js、actions.js、app.js、data.js、data-math.js、data-physics.js、deck-store.js、export-pdf.js、image-store.js、pptx.js、slide-decks.js、store.js、views-common.js、views-student.js、views-teacher.js。
- 服务端：server.js，Node.js 20+，只用内置 http、fs、path 与全局 fetch，无第三方 npm 依赖。它同时做两件事：托管前端静态文件；把前端 POST /api/llm 的请求转发到上游模型。
- 线上形态：服务端托管的 Node 形态，不是纯静态站点。server.js 是入口，模型固定 agnes-3.0-flash，密钥只在服务端环境变量，前端不持有 Key。
- 模型接口：OpenAI Chat Completions 兼容协议；前端同源 POST /api/llm；server.js 转发到 https://api.agnes-ai.cn/v1/chat/completions；模型为 Agnes AI 的 agnes-3.0-flash（固定，前端不可切换）；密钥优先读环境变量 LLM_API_KEY，本地也可写 server/llm-secret.json（已 .gitignore，绝不能提交）。
- 第三方代码 / 工具库：
  1. jsQR 1.4.0：浏览器端二维码识别（班级扫码入班）；jsDelivr 主源 https://cdn.jsdelivr.net/npm/jsqr@1.4.0/，unpkg 备用 https://unpkg.com/jsqr@1.4.0/。
  2. pdf.js 3.11.174：浏览器端解析 PDF 题目 / 试卷；cdnjs https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/（含 pdf.worker.min.js）。
  3. api.qrserver.com：生成班级号二维码图片的外部接口；https://api.qrserver.com/v1/create-qr-code/。
  4. Node.js 20 内置模块：server.js 使用 http、fs、path 与 fetch，无第三方依赖。
  说明：前端无 npm、无构建依赖；PDF 练习卷为浏览器零依赖导出。不要再写“浏览器直连、可切换 DeepSeek / 硅基流动 / OpenRouter / 通义千问、Key 存 localStorage”，这些是旧版本，已被当前代码移除。
- 数据：业务数据在浏览器 localStorage；答题图片在 IndexedDB（库名 zhike-ai-answer-images）；服务端不存储业务数据，只做静态托管与模型转发。

三、当前完成程度
- 学生端：多课程、知识导图（章节/小节/知识点、公式、课件页码溯源）、课堂与作业、错题本与重做、举一反三（往年真题 / AI 出新题 / 真题+AI 混合）、AI 问答（按教材 / 按作业题，标注页码与“真实模型 / 本地兜底”）、拍照上传与手写公式识别、扫码或班级号入班、私信与广场。
- 教师端：课件工坊（PPTX 真实解析页数/文本/图片、PPT 章节导图卡片、教师编辑复核）、备课出题（教材例题 / 课后习题 / AI 出题 / 自拟题）、发布作业与试卷、批改复核（客观题自动判分、主观题 AI 初评 + 教师复核）、学情看板（知识点雷达、错题与提问汇总）、班级管理（班级号/二维码、学生管理、重置学生密码）、账号改密、整库导出/恢复、重置数据二次确认。
- AI 能力：固定 Agnes AI agnes-3.0-flash，经 /api/llm 转发；服务端未配置密钥、断网或上游失败时自动回退本地演示答案；AI 评分仅供参考，教师复核后才是最终成绩。
- 参赛材料：docs/参赛材料/项目说明.md（含可提交关键信息、第三方与模型接口、AI 使用声明、3 条已知限制、数据隐私、Demo 操作路径）、docs/参赛材料/Demo基本操作路径.md。
- 开发留痕：docs/开发留痕/开发过程记录.pdf、docs/开发留痕/开发提示词记录.pdf（535,949 字节，7 页，覆盖 11/26 21:53—11/29 11:48，68 条需求、78 次提交；源文件为 docs/开发留痕/开发提示词记录.html）、docs/开发留痕/截图/ 共 7 张（05/06/07 为 TRAE 开发会话）。

四、可提交的项目说明关键信息
项目名称：知课 AI · 基于课件的教学一体化平台
一句话简介（27 字）：把课件变成知识导图、练习、批改与学情的 AI 教学闭环
参赛赛道：AI+教育
团队成员：杨敬雯、崔天晴、徐浩铭
第三方库：jsQR 1.4.0（jsDelivr / unpkg，二维码识别）、pdf.js 3.11.174（cdnjs，PDF 解析）、api.qrserver.com（二维码图片外部接口）、Node.js 20 内置模块（server.js，无第三方 npm 依赖）。
模型接口：OpenAI Chat Completions 兼容协议；前端同源 POST /api/llm；server.js 转发到 https://api.agnes-ai.cn/v1/chat/completions；固定模型 Agnes AI agnes-3.0-flash；密钥在服务端环境变量 LLM_API_KEY（本地可用 server/llm-secret.json，已忽略）；视觉识别同样走该链路。

五、还没做完的事（按优先级）
1. 参赛演示 PPT（必交第 3 项）仍缺失：docs/参赛材料/ 下只有两个 md。历史提交 3d51681 曾包含 docs/参赛材料/知课AI-参赛演示.pptx，可执行 git checkout 3d51681 -- "docs/参赛材料/知课AI-参赛演示.pptx" 恢复后更新，或直接重做。内容要覆盖问题来源、方案思路、核心功能、AI 作用、后续计划。
2. 封版前收尾：确认最新提交 92006f4 已推送；确认赛事提交入口（选手群二维码进入飞书多维表格）和 11/25 前的组队登记；按提交表单逐项粘贴项目名称、27 字简介、赛道、成员、第三方库、模型接口；提交成功后截图保存。
3. 线上复验：新地址已返回 200，但仍要实际走一遍教师发布 → 学生作答 → 教师复核 → 学情看板，并确认 AI 问答能走 /api/llm（服务端环境变量已配置）。
4. 选交项：2 分钟内演示视频未制作；如时间允许可补。
5. 封版后（12:30 起）不要再改仓库、线上站点或提交内容。

六、换电脑后的起步步骤
1. 安装环境：Git；Node.js 20+（必须，server.js 与 /api/llm 依赖）；Python 3（仅打包单文件版需要）。前端不需要 npm install，仓库没有 npm 依赖。
2. 配置 Git：设置 user.name / user.email，准备 SSH key 或 GitHub PAT；克隆 git@github.com:yyyy3046/AI-.git（或 https://github.com/yyyy3046/AI-.git），进入仓库后确认在 main，git log -1 应为 92006f4 或更新提交。
3. 配置模型密钥（必须重新配，仓库里没有）：推荐设置环境变量 LLM_API_KEY；本地也可新建 server/llm-secret.json，内容为 {"apiKey":"..."}。该文件已被 .gitignore 排除，绝不能提交。线上部署时在托管平台的环境变量里配置同名变量。
4. 本地跑起含 /api/llm 的服务：在仓库根目录执行 node server.js（默认 8000 端口），访问 http://127.0.0.1:8000。这样前端和 /api/llm 同源，AI 才能走真实模型。只运行 python -m http.server 5173 时没有 /api/llm，AI 会自动回退本地答案。
5. 重新打包单文件版：python tools/build_dist.py，会生成 dist/知课AI-单文件版.html；新增 JS 文件时要同步维护脚本里的 JS_FILES 顺序。注意：直接双击单文件版没有服务端，/api/llm 不可用，AI 会回退；要真实 AI 必须用 node server.js 或部署 Node 形态。
6. 重新准备浏览器数据：业务数据在 localStorage、答题图片在 IndexedDB，换电脑或换浏览器不会带走。首次打开是种子数据；学生登录后输入班级号 AI-2401 入班。演示口令不在仓库，需从团队内部记录或主办方获取。
7. 部署：按 Node 形态部署，入口 server.js，Node 20+，在平台环境变量配置 LLM_API_KEY；部署后打开新地址，检查首页 200、/api/llm 可用、AI 问答有“真实模型推理”标识，再走一遍主流程。
8. 提交前检查：node --check js/*.js（Node 可用时）；python tools/build_dist.py 后刷新验证；git status 除本次交接说明外应干净；确认没有密钥进入仓库。

七、注意事项
- 比赛要求核心开发在 TRAE 内完成，不要用其他平台生成核心部分；模型可接入第三方，但按项目说明如实写明。
- 旧演示地址已废弃；线上统一用 https://37mm2aov7f1fc96uido.traesite.cn。
- 线上是 Node 形态，不是纯静态；部署时如果只传 dist 静态文件，/api/llm 不会存在，AI 只能走本地兜底。
- 仓库里不能出现任何 API Key；server/llm-secret.json 只在本机，已 .gitignore。
- 线上版本已与本地 dist 对齐（返回长度 3,847,472 字节），但封版前仍要人工复验主流程。
- 12:30 封版后不要再改仓库或线上内容；提交入口以选手群二维码为准。
