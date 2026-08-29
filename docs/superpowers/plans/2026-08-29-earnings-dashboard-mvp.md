# 今日收入仪表盘 MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 创建一个浏览器本地的实时收入仪表盘，支持三种收入模式、多币种、时区与五分钟钱包反馈。

**Architecture:** React + TypeScript 单页应用。纯收入计算模块依据设置与当前时间重新计算；localStorage 仅保存设置；UI 和动效不改变计算结果。

**Tech Stack:** Vite、React、TypeScript、Vitest、React Testing Library、原生 CSS、`Intl`、`localStorage`、`matchMedia`。

**Spec:** `docs/superpowers/specs/2026-08-29-earnings-dashboard-mvp-design.md`

## Global Constraints

- 无账号、无后端、无网络请求、无云端数据。
- 默认浏览器 IANA 时区，允许手动覆盖。
- 不支持跨午夜班次；固定休息位于班次中点，默认 60 分钟。
- 每 5 分钟的钱包反馈不能改变金额；减少动态效果时关闭飞币动画。

## 文件结构

- `src/types.ts`：共享设置和结果类型。
- `src/lib/earnings.ts`：纯收入计算、验证与货币格式化。
- `src/lib/storage.ts`：浏览器设置持久化。
- `src/hooks/useDashboardClock.ts`：每秒、恢复时重新计算。
- `src/components/SetupForm.tsx`：首次和编辑设置。
- `src/components/EarningsDashboard.tsx`：主仪表盘与当天控制。
- `src/components/WalletReward.tsx`：五分钟反馈。
- `src/styles.css`：响应式和减少动态效果样式。

### Task 1: 搭建可测试的 React 静态应用

**Files:** `package.json`、`vite.config.ts`、`tsconfig.json`、`index.html`、`src/main.tsx`、`src/App.tsx`、`src/styles.css`、测试配置。

- [x] 先为 `App` 写一个渲染“今天赚了多少？”标题的失败测试。
- [x] 用 Vite、React、TypeScript、Vitest 和 React Testing Library 创建最小项目。
- [x] 运行该测试与生产构建，确认通过。
- [x] 提交：`chore: scaffold earnings dashboard`。

### Task 2: 实现并测试确定性的收入计算

**Files:** `src/types.ts`、`src/lib/earnings.ts`、`src/lib/earnings.test.ts`。

- [x] 先写时薪、日薪、月薪、迟打开、午休、上下班边界、无效班次和货币格式化的失败测试。
- [x] 实现 `calculateEarnings(settings, now)`、`validateSettings(settings)` 和 `formatMoney(amount, currency, locale)`。
- [x] 运行计算测试，确认通过。
- [x] 提交：`feat: add deterministic earnings calculation`。

### Task 3: 实现本地设置与表单

**Files:** `src/lib/storage.ts`、`src/lib/storage.test.ts`、`src/components/SetupForm.tsx`、`src/components/SetupForm.test.tsx`、`src/App.tsx`。

- [ ] 先测试设置保存、存储不可用降级、表单校验和有效提交。
- [ ] 实现读取/保存设置与包含三种收入模式的表单。
- [ ] 运行测试，确认通过。
- [ ] 提交：`feat: save local earnings settings`。

### Task 4: 实现实时仪表盘和当天控制

**Files:** `src/hooks/useDashboardClock.ts`、`src/components/EarningsDashboard.tsx`、相关组件测试、`src/App.tsx`。

- [ ] 先测试金额、已计薪时长、预计全天收入、迟打开与开始/暂停/结束控制。
- [ ] 实现按墙上时间重新计算的时钟，监听 `visibilitychange` 和 `focus`。
- [ ] 实现仪表盘；运行完整测试。
- [ ] 提交：`feat: show real-time local earnings dashboard`。

### Task 5: 实现钱包反馈、响应式样式与发布验证

**Files:** `src/components/WalletReward.tsx`、`src/styles.css`、仪表盘测试、`README.md`。

- [ ] 先测试五分钟结算、不到五分钟不触发、减少动态效果仍保留文字反馈。
- [ ] 实现展示专用钱包和 CSS 动效；添加移动优先布局与无障碍标签。
- [ ] 写运行说明；运行 `npm test && npm run build`，并手动验证设置、午休、时区、刷新与窄屏。
- [ ] 提交：`feat: polish local earnings dashboard mvp`。
