# 计科导论 · 选择题题库

计算机科学导论（11 讲）选择题练习网站，纯静态、无后端、无构建步骤，可直接部署到 GitHub Pages。

## 功能

- **125 道选择题**：覆盖 L1–L11 与跨讲综合，每题 4 个选项、含解析与课件出处。
- **四种练习模式**：
  - 随机练习：随机 10 题，提交后立即显示解析。
  - 模拟测试：10 / 20 / 30 题，计时、答题卡跳转、交卷后统一批改。
  - 错题重练：错题自动归集；在任意模式答对即自动移出。
  - 收藏练习：点亮星标，集中回顾重点题。
- **按讲次练习**：11 讲 + 综合，共 12 组，卡片显示各讲进度。
- **学习统计**：累计作答、正确率、覆盖题数、各讲掌握度、最近模拟测试记录。
- **本地持久化**：进度保存在浏览器 `localStorage`，不上传任何服务器。
- **PWA / 离线**：首次加载后由 Service Worker 缓存，支持添加到手机主屏幕并离线刷题。
- **移动端竖屏优先**：最大宽度 480px，适配安全区域（刘海/底部手势条）、大号点击区域与 360px 窄屏。

## 文件结构

```text
cs-quiz/
├── index.html              # 页面入口
├── styles.css              # 移动端优先样式
├── app.js                  # 练习、模拟测试、错题本、收藏、统计逻辑
├── questions.js            # 网站实际加载的题库（window.LECTURES / window.QUESTION_BANK）
├── data/
│   └── questions.json      # 同内容 JSON，便于查阅或二次处理
├── manifest.webmanifest    # PWA 配置
├── sw.js                   # Service Worker 离线缓存
├── icons/
│   ├── icon-192.png
│   └── icon-512.png
├── 404.html                # GitHub Pages 404 自动回首页
├── .nojekyll               # 关闭 Jekyll 处理
└── README.md
```

## 本地预览

在 `cs-quiz` 目录启动任意静态服务器即可（不要直接双击 `index.html`，否则 Service Worker 不会启用）：

```bash
cd cs-quiz
python3 -m http.server 4173
```

浏览器打开 <http://localhost:4173>。手机预览时可把 `localhost` 换成电脑的局域网 IP，或直接用 Chrome DevTools 的手机竖屏模式。

## 部署到 GitHub Pages

1. 在 GitHub 新建一个仓库（例如 `ics-quiz`）。
2. 把 **`cs-quiz` 目录里的全部内容** 上传到仓库根目录（确保 `index.html` 在仓库根目录，而不是在子文件夹里）。
3. 打开仓库 **Settings → Pages**：
   - **Build and deployment → Source**：`Deploy from a branch`
   - **Branch**：`main`，目录选 `/ (root)`，点击 **Save**
4. 等待约 1–2 分钟，访问：
   - 普通仓库：`https://<你的用户名>.github.io/<仓库名>/`
   - 若仓库名是 `<你的用户名>.github.io`：`https://<你的用户名>.github.io/`

用命令行推送的方式：

```bash
cd cs-quiz
git init
git add .
git commit -m "Add intro CS quiz"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

所有资源均使用 `./` 相对路径，因此放在项目页子路径下也能正常工作。

## 修改与更新

- **修改题目**：编辑 `questions.js` 里的 `window.QUESTION_BANK`（或先改 `data/questions.json`，再同步到 `questions.js`）。每题结构：

  ```js
  {
    id: "L2-01",
    lecture: "L2",            // L1–L11 或 "综合"
    topic: "半加器",
    difficulty: "基础",       // 基础 / 易错 / 进阶
    question: "题干……",
    options: ["选项 A", "选项 B", "选项 C", "选项 D"],
    answer: 2,                // 正确选项下标 0–3
    explanation: "解析……",
    source: "L2·05"           // 课件出处
  }
  ```

- **更新后避免旧离线缓存**：每次发布新版本时，把 `sw.js` 中的 `const CACHE = 'ics-quiz-v3'` 递增为 `ics-quiz-v4`、`v5`……再推送。
- **主屏幕 App 仍显示旧版**：先确认 GitHub Pages 部署完成、仓库根目录是最新文件；旧版 Service Worker 和 HTTP 缓存不会因为关闭后台而清除。新版本上线后等待约 10 分钟，连续重新打开 App 一两次即可；仍不生效时在 iPhone「设置 → App → Safari 浏览器 → 高级 → 网站数据」中删除该站点数据（只删除主屏幕图标不会清除缓存）。v3 起已强制绕过 HTTP 缓存并自动接管刷新，后续更新无需手动清理。
- **换配色**：编辑 `styles.css` 顶部的 `:root` 变量（`--navy`、`--blue`、`--amber` 等）。
- **题库数据由谁提供**：页面只加载 `questions.js`；`data/questions.json` 是同内容备份，不会自动被页面读取。

## 答题与键盘操作

- 手机：点击选项后点“提交答案”；练习模式提交后立即显示解析。
- 桌面：练习模式可用 `1–4` / `A–D` 选项，`Enter` 提交或下一题；`←` / `→` 切换题目。
- 模拟测试中可随时打开“答题卡”跳题，交卷前可修改答案。

## 说明

- 题库内容依据 2026 年《计算机科学导论》11 讲课件与配套速查手册整理；带“延伸”的解析属于答题常用的标准补充。
- `localStorage` 仅保存于当前浏览器；清除站点数据或换设备后不会同步。
- 本项目不需要任何第三方依赖或 API Key。
