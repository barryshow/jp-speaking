# 日本語スピーキング練習帳 · 日语口语练习

面向中文母语者的日语开口练习。页面可独立开关假名、中文和英文。所有练习都随静态站点发布，无需翻译接口或后端。

- **24 个情境，共 48 轮对话**。朋友、校园、职场、在日生活各 6 个。先读对方的话，自己接一句，再看一种可行的回应。第二轮按上一句示范往下聊。
- **62 组短问答**。每组 4 问，从个人经历、习惯或眼前的选择开始。
- **94 张长题卡**。每张含 1 条题面、4 条提示和 3 条追问。短问答和长题卡共 1,000 条，不含情境对话。
- **计时模考**。保留 Part 1 → 2 → 3 的抽题方式及原有话题链接。Part 2 有 1 分钟准备和 2 分钟发言时间。
- 题卡参考雅思口语话题及日本文化素材。年份和来源标签用于组织练习，2027 年分区来自公开预测。日中英三语都按练习语境改写。

## 快速开始

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # 产物在 dist/
node scripts/check-data.mjs   # 题库数据自检
```

## 情境对话

`src/data/scenes.js` 单独维护对话，避免两轮接话混入模考。通过 `#talk-school` 可以直接打开校园交流中的「うちの学校では…」。没有参加过文化祭，也可以介绍自己的学校活动，再问对方的经历。

每个场景有全站唯一的 `id`、场合 `group`、语体 `register`，以及三语标题 `title` 和情境说明 `setting`。`turns` 中每一轮都包含练习目标 `goal`、对方的台词 `partner`、示范 `reply` 和接话提示 `tip`。每一项都包含 `ja`、`zh`、`en`。添加时核对双方关系、称呼、语气和时间。第二轮要能接得上前一轮的示范。

## 题库结构

| 分区 | Part 1 | Part 2 & 3 |
| --- | --- | --- |
| 一、2027 年 1–4 月新题（换题季预测） | 13 | 26（人物 4 / 地点 6 / 事物 7 / 事件 9） |
| 二、日本文化・日常话题（原创） | 15 | 12（人物 2 / 地点 3 / 事物 3 / 事件 4） |
| 三、2026 年 9–12 月新题 | 11 | 27（人物 11 / 地点 5 / 事物 2 / 事件 9） |
| 四、2026 年 9–12 月保留题 | 17 | 27（人物 5 / 地点 4 / 事物 10 / 事件 8） |
| 五、必考题（高频核心） | 5 | — |
| 六、补充报告题 | 1 | 2 |

题卡按来源存放在 `src/data/` 下。

- 2027 预测：`year2027Part1.js`、`year2027Part2People.js`、`year2027Part2Places.js`、`year2027Part2Things.js`、`year2027Part2Events.js`
- 日本文化原创：`japanCulturePart1.js`、`japanCulturePart2a.js`、`japanCulturePart2b.js`
- 2026 题库：`newPart1.js`、`newPart2.js`、`retainedPart1.js`、`retainedPart2.js`、`corePart1.js`、`supplementary.js`

下面是两种题卡的简化结构。

```js
// Part 1
{
  id: 'p1-japan-seasons',     // URL 锚点，需全站唯一
  section: 'japan',           // year2027 | japan | new | retained | core | extra（Part 2 另用 *-p2 分区 id）
  part: 1,
  group: 'part1',             // part1 | people | place | thing | event
  tag: '日本文化',            // 2027新题 | 日本文化 | 9月新题 | 保留题 | 高频核心 | 补充报告
  titleJa: '日本の四季',
  titleZh: '日本的四季',
  titleEn: 'Japan’s four seasons',
  questions: [{ ja: '春になると、何をしたくなりますか。', zh: '一到春天，你会想做什么？', en: 'What do you feel like doing when spring comes?' }],
}

// Part 2 & 3
{
  id: 'p2-local-festival',
  section: 'year2027',
  part: 2,
  group: 'event',
  tag: '2027新题',
  titleJa: '地域の祭りや行事',
  titleZh: '当地的祭典或节庆活动',
  titleEn: 'Describe a festival or celebration that is important in your area',
  cue:     { ja, zh, en },             // 题面
  bullets: [{ ja, zh, en }, ...],      // 4 条 cue point
  part3:   [{ ja, zh, en }, ...],      // 3 条深入提问
}
```

## 校对与注音

执行 `node scripts/check-data.mjs`。检查覆盖题卡结构、场景轮数、三语完整性、重复题干及日文还原。重复的追问会使校验失败，即使只是改了标点。

在 `src/data/readings.js` 中用「汉字[读音]」维护注音。程序优先匹配长词，保留原文中的送假名、片假名和标点。例如 `十分[じゅっぷん]くらい` 表示时长，`十分[じゅうぶん]` 表示足够。遇到多音字要结合整句人工校对，并给易混的读法加回归测试。

## 模拟考试（随机抽题）

点击页面顶部或工具栏的「模拟考试」进入全屏模考模式（`src/components/MockExam.jsx`）：

- **Part 1**：从所选范围随机抽 3 个话题 × 4 问（约 4–5 分钟）
- **Part 2**：随机抽 1 张 cue card，附 1 分钟准备 + 2 分钟スピーチ倒计时（可暂停 / 跳过准备 / 重置）
- **Part 3**：围绕该 Part 2 主题的 3 个深入问题（约 4–5 分钟）
- 可在「全部题库 / 2027 新题 / 日本文化 / 2026 题库」之间切换出题范围，一键「抽選し直す」重新组合
- 模考内同样支持中文 / English 对照开关，结束时显示本次组合总结

## 添加新话题

1. 在对应文件里按上面的结构追加一条记录。
2. 如果新开一个分区，在 `src/data/index.js` 的 `SECTIONS` 里注册。
3. `node scripts/check-data.mjs && npm run build` 确认无误。

## 部署与自定义域名

正式地址：**<https://jpspeaking.barryshow.net/>**

推送到 `main` 分支后，`.github/workflows/deploy.yml` 会自动跑数据校验 → 构建 → 发布到
GitHub Pages。构建以根路径（`BASE_PATH=/`）产出，仓库根的 `public/CNAME` 声明自定义域名
`jpspeaking.barryshow.net`，Vite 构建时会自动把它复制到 `dist/`。

GitHub Pages 侧需要（仓库 **Settings → Pages**）：

- Source 选择 **GitHub Actions**；
- Custom domain 填 `jpspeaking.barryshow.net`，DNS 生效后勾选 **Enforce HTTPS**。

Cloudflare DNS 侧新增一条记录：

| 类型 | 名称 | 内容 | 代理状态 |
| --- | --- | --- | --- |
| CNAME | `jpspeaking` | `barryshow.github.io` | **DNS only**（灰云） |

不要开橙云：Cloudflare 代理 GitHub Pages 容易出现重定向循环，且 GitHub 签发证书需要直连回源。
DNS 生效后 GitHub 会自动签发 Let's Encrypt 证书，通常几分钟内可用。

如果临时想回到 GitHub Pages 的项目子路径（`https://<用户名>.github.io/<仓库名>/`），
把 `public/CNAME` 删掉并按子路径构建即可：

```bash
BASE_PATH=/jp-speaking/ npm run build
```

## 来源与许可

- 2026 年 9–12 月题库：Mr.Mou @ ShiShi AP Center《雅思口语 2026年9月-12月题库》，
  <https://shishiapcs.github.io/esl-speaking-ielts-topics-september-to-december-2026/>。
- 2027 年 1–4 月预测题单（截至 2026 年 12 月，仅供参考，非官方题库）：
  - IELTS With Roop — <https://ieltswithroop.com/ielts-cue-cards-jan-to-april-2027/>
  - English With Roop PDF — <https://englishwithroop.com/assets/pdf/english-with-roop-ielts-speaking-cue-cards-jan-apr-2027.pdf>
  - IELTS Fever — <https://ieltsfever.org/january-2027-to-april-2027-cue-cards-with-sample-answers-updating-weekly/>
  - 雅思中国网 2027 年 1–4 月预测 — <https://www.ieltschn.com/yuce/34902.html>
  - Tryashore（换题季说明）— <https://tryashore.com/zh-cn/ielts/speaking/questions/2027-january-april>
- 日本文化・日常话题：围绕日本人的日常闲聊（花见、夏祭り、温泉、部活、文化祭、初詣、商店街、銭湯等）原创编写。
- 本站为学习用途的日语改写与再编排，代码以 MIT License 发布（见 [LICENSE](LICENSE)）。
