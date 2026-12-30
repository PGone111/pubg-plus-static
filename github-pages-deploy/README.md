# PUBG.PLUS 静态克隆站

PUBG 战绩查询网站的静态克隆版本，纯 HTML/CSS/JS 实现，无需后端。

## 部署到 GitHub Pages

1. 创建 GitHub 仓库（建议名称：`pubg-plus-static`）
2. 上传本目录所有文件到仓库根目录
3. 进入仓库 Settings → Pages
4. Source 选择 "Deploy from a branch"
5. Branch 选择 `main` (或 `master`)，文件夹选择 `/ (root)`
6. 点击 Save，等待几分钟后获得访问链接：`https://你的用户名.github.io/pubg-plus-static/`

## 文件说明

- `index.html` - 首页（开发版，引用外部 CSS/JS）
- `index-standalone.html` - 首页（独立版，CSS/JS 全内联）
- `player.html` / `player-standalone.html` - 玩家查询页
- `player-result.html` / `player-result-standalone.html` - 战绩结果页
- `assets/` - CSS 样式文件
- `img/` - 图片资源

## 技术栈

- 纯静态 HTML/CSS/JavaScript
- 无后端依赖
- 深色主题适配
- 响应式布局

## 注意事项

- 原站数据来自 PUBG 官方 API，本克隆仅展示静态示例数据
- 地图背景图为占位图，非真实地图截图
- 所有图标和 logo 属于 PUBG Corporation / KRAFTON