# 日本語スピーキング練習帳 · 日语口语题库

以 **IELTS / 雅思口语题库** 为蓝本（2026 年 9–12 月题库 + 2027 年 1–4 月换题季公开预测题），
并原创日本文化・日常闲聊话题，全部改写成**自然的日语题**，做成一个仿题库页面的刷题站：
目录分区、话题卡片、搜索筛选、中日英对照、汉字假名注音。

- **156 个话题**（较旧版 +66）：Part 1 短问答 62 个，Part 2 & 3 长题 94 个
- **1000 条题目**（+416），全部日语题干（附中文对照 + 英文原题，可开关）
- 新增 **2027 年 1–4 月换题季预测** 39 个话题 + **日本文化・日常原创** 27 个话题
- **🎲 模拟考试模式**：按 Part 1 → Part 2 → Part 3 随机抽题，Part 2 带 1 分钟准备 + 2 分钟计时器
- 纯静态站，Vite + React，零后端

> 说明：截至 2026 年 12 月，雅思官方尚未公布 2027 年 1–4 月完整新题；`year2027` 分区依据各机构公开的
> 换题季预测题单（IELTS With Roop、English With Roop、IELTS Fever、雅思中国网等）整理并改写为日本语境。
> 正式考试题目以当季考生回忆为准。

## 快速开始

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # 产物在 dist/
node scripts/check-data.mjs   # 题库数据自检
```

## 题库结构

| 分区 | Part 1 | Part 2 & 3 |
| --- | --- | --- |
| 一、2027 年 1–4 月新题（换题季预测） | 13 | 26（人物 4 / 地点 6 / 事物 7 / 事件 9） |
| 二、日本文化・日常话题（原创） | 15 | 12（人物 2 / 地点 3 / 事物 3 / 事件 4） |
| 三、2026 年 9–12 月新题 | 11 | 27（人物 11 / 地点 5 / 事物 2 / 事件 9） |
| 四、2026 年 9–12 月保留题 | 17 | 27（人物 5 / 地点 4 / 事物 10 / 事件 8） |
| 五、必考题（高频核心） | 5 | — |
| 六、补充报告题 | 1 | 2 |

数据在 `src/data/` 下按来源分文件：

- 2027 预测：`year2027Part1.js`、`year2027Part2People.js`、`year2027Part2Places.js`、`year2027Part2Things.js`、`year2027Part2Events.js`
- 日本文化原创：`japanCulturePart1.js`、`japanCulturePart2a.js`、`japanCulturePart2b.js`
- 2026 题库：`newPart1.js`、`newPart2.js`、`retainedPart1.js`、`retainedPart2.js`、`corePart1.js`、`supplementary.js`

每条记录的字段：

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

改完数据跑一次 `node scripts/check-data.mjs`，它会校验 id 唯一性、字段完整性、
每题数量（Part 1 = 4 问；Part 2 = 4 条 cue point + 3 问），并检查日语字段里是否混入简体字。

## 模拟考试（随机抽题）

点击页面顶部或工具栏的「🎲 模拟考试」进入全屏模考模式（`src/components/MockExam.jsx`）：

- **Part 1**：从所选范围随机抽 3 个话题 × 4 问（约 4–5 分钟）
- **Part 2**：随机抽 1 张 cue card，附 1 分钟准备 + 2 分钟スピーチ倒计时（可暂停 / 跳过准备 / 重置）
- **Part 3**：围绕该 Part 2 主题的 3 个深入问题（约 4–5 分钟）
- 可在「全部题库 / 2027 新题 / 日本文化 / 2026 题库」之间切换出题范围，一键「抽選し直す」重新组合
- 模考内同样支持中文 / English 对照开关，结束时显示本次组合总结

## 添加新话题

1. 在对应文件里按上面的结构追加一条记录；
2. 如果新开一个分区，在 `src/data/index.js` 的 `SECTIONS` 里挂上；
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
