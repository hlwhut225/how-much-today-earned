# 今日收入仪表盘

本地浏览器收入估算器。运行 `npm install` 后使用 `npm run dev`；测试用 `npm test`，生产构建用 `npm run build`。

设置只保存在当前浏览器。金额按计划作息估算；MVP 不支持跨午夜班次、历史流水或跨设备同步。

## 页面地址

开发服务器启动后，以下英文公开页是无需 JavaScript 也可读取的 SEO 内容页：

- `http://127.0.0.1:5173/`
- `http://127.0.0.1:5173/hourly-wage-calculator/`
- `http://127.0.0.1:5173/daily-pay-calculator/`
- `http://127.0.0.1:5173/monthly-salary-calculator/`

中文实时计算器位于 `http://127.0.0.1:5173/app/`。它使用浏览器本地存储保存设置，不作为搜索结果页面。

确定正式域名后，再添加绝对 canonical URL、`robots.txt` 和 `sitemap.xml`；不要在发布前填写猜测的域名。
