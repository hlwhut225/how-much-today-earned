# 实施任务清单

> 由 spec.md 生成
> 任务总数: 5
> 核心原则: 先搭建可测试基础，再建立确定性的计算契约，随后接入本地设置、仪表盘和展示专用动效。

## 依赖关系总览

Task 1（项目基础）
  ↓
Task 2（收入计算）
  ↓
Task 3（本地设置）
  ↓
Task 4（实时仪表盘）
  ↓
Task 5（钱包反馈与最终验证）

## 变更影响概览

### 文件变更清单

| 文件 | 操作 | 涉及任务 | 说明 |
|---|---|---|---|
| `package.json`、`vite.config.ts`、`tsconfig.json` | 新建 | Task 1 | 构建和测试配置 |
| `src/main.tsx`、`src/App.tsx`、`src/styles.css` | 新建/修改 | Task 1, 3, 4, 5 | 应用入口、页面流程、样式 |
| `src/types.ts`、`src/lib/earnings.ts` | 新建 | Task 2 | 数据契约和纯收入计算 |
| `src/lib/storage.ts`、`src/components/SetupForm.tsx` | 新建 | Task 3 | 设置保存与输入 |
| `src/hooks/useDashboardClock.ts`、`src/components/EarningsDashboard.tsx` | 新建 | Task 4 | 时钟和仪表盘 |
| `src/components/WalletReward.tsx` | 新建 | Task 5 | 五分钟展示反馈 |
| `src/**/*.test.*` | 新建 | Task 1–5 | 自动化测试 |
| `README.md` | 新建 | Task 5 | 本地运行与限制说明 |

### 受影响接口

| 接口 | 变更类型 | 调用方 | 涉及任务 |
|---|---|---|---|
| `calculateEarnings(settings, now)` | 新增 | 时钟 hook、仪表盘 | Task 2, 4 |
| `validateSettings(settings)` | 新增 | 设置表单 | Task 2, 3 |
| `loadSettings()` / `saveSettings()` | 新增 | App | Task 3 |

### 构建系统变更

- `package.json`：新增 Vite、React、TypeScript、Vitest 与测试脚本（Task 1）。

## 风险与假设

| # | 描述 | 影响任务 | 假设/处理 |
|---|---|---|---|
| 1 | 设备时区会变化 | Task 2, 4 | 默认浏览器时区；用户可手动覆盖；恢复时重新计算 |
| 2 | localStorage 可能被禁用 | Task 3 | 捕获异常、提示临时使用，不阻断收入计算 |
| 3 | 月薪没有统一计薪口径 | Task 2 | 固定使用 `52 ÷ 12` 平均工作周，并在页面说明 |

## 任务列表

### 任务 1: [ ] 初始化可测试的静态 React 应用
- 文件: `package.json`、`vite.config.ts`、`tsconfig.json`、`index.html`、`src/main.tsx`、`src/App.tsx`、`src/test/setup.ts`（新建）
- 依赖: 无
- spec 映射: 1.2、3.2
- 说明: 用 Vite、React、TypeScript、Vitest 和 React Testing Library 建立可构建、可测试的空应用。
- context:
  - 仓库为空，无上游或下游实现。
  - `src/App.tsx` 将成为后续设置和仪表盘的唯一流程入口。
- 验收标准:
  - [ ] `npm test -- src/App.test.tsx` 返回成功。
  - [ ] `npm run build` 返回成功。
- 子任务:
  - [ ] 1.1: 先为标题“今天赚了多少？”写失败的 `src/App.test.tsx`。
  - [ ] 1.2: 创建构建、测试配置与最小 `App`。
  - [ ] 1.3: 运行测试和生产构建。

### 任务 2: [ ] 建立确定性的收入计算契约
- 文件: `src/types.ts`、`src/lib/earnings.ts`、`src/lib/earnings.test.ts`（新建）
- 依赖: Task 1
- spec 映射: 3.1、3.2
- 说明: 用纯函数计算三种收入、班次边界、固定中点休息、时区和格式化，不依赖 UI 或存储。
- context:
  - `src/types.ts` 为上游表单、下游时钟和仪表盘共享设置类型。
  - `calculateEarnings(settings, now)` 由 Task 4 的时钟 hook 调用。
- 验收标准:
  - [ ] `npm test -- src/lib/earnings.test.ts` 覆盖时薪、日薪、月薪、迟打开、午休、上下班边界和无效输入后成功。
  - [ ] `npm run build` 返回成功。
- 子任务:
  - [ ] 2.1: 写失败测试并定义 `DashboardSettings`、`EarningsSnapshot`。
  - [ ] 2.2: 实现 `calculateEarnings`、`validateSettings`、`formatMoney`。
  - [ ] 2.3: 运行计算测试和构建。

### 任务 3: [ ] 接入本地设置与首次配置
- 文件: `src/lib/storage.ts`、`src/lib/storage.test.ts`、`src/components/SetupForm.tsx`、`src/components/SetupForm.test.tsx`、`src/App.tsx`（新建/修改）
- 依赖: Task 2
- spec 映射: 3.1、3.2
- 说明: 保存设置并让用户创建、校验、修改本地收入配置。
- context:
  - 上游是用户输入；`SetupForm` 调用 Task 2 的 `validateSettings`。
  - 下游 `App` 把有效 `DashboardSettings` 传给 Task 4 的仪表盘。
- 验收标准:
  - [ ] `npm test -- src/lib/storage.test.ts src/components/SetupForm.test.tsx` 返回成功。
  - [ ] 存储不可用时出现临时使用提示，且不抛未捕获异常。
- 子任务:
  - [ ] 3.1: 为成功保存、读回、禁用存储和表单无效输入写失败测试。
  - [ ] 3.2: 实现存储接口和带可访问标签的表单。
  - [ ] 3.3: 在 `App` 中按设置是否存在切换表单和仪表盘占位。

### 任务 4: [ ] 显示实时收入仪表盘
- 文件: `src/hooks/useDashboardClock.ts`、`src/components/EarningsDashboard.tsx`、`src/components/EarningsDashboard.test.tsx`、`src/App.tsx`（新建/修改）
- 依赖: Task 2, Task 3
- spec 映射: 1.3、3.1、3.2
- 说明: 基于当前墙上时间持续重新计算，页面恢复时立即刷新，并显示当天控制和估算提示。
- context:
  - `useDashboardClock(settings)` 调用 `calculateEarnings(settings, new Date())`。
  - `EarningsDashboard` 消费时钟快照，后续将向 Task 5 提供结算差额。
- 验收标准:
  - [ ] `npm test -- src/components/EarningsDashboard.test.tsx` 验证迟打开、显示金额、暂停/恢复和结束今天后成功。
  - [ ] 页面包含“按计划工作时间估算”和“修改设置”。
- 子任务:
  - [ ] 4.1: 写假时钟测试。
  - [ ] 4.2: 实现每秒刷新及 `visibilitychange`、`focus` 处理。
  - [ ] 4.3: 实现响应式仪表盘和当天临时控制。

### 任务 5: [ ] 加入钱包反馈并完成发布验证
- 文件: `src/components/WalletReward.tsx`、`src/styles.css`、`README.md`、仪表盘测试（新建/修改）
- 依赖: Task 4
- spec 映射: 2、3.1、3.2
- 说明: 每五分钟展示消费计算结果的反馈，完善移动布局、减少动态效果和项目说明。
- context:
  - `WalletReward` 接收 Task 4 已计算出的结算金额，不自行计算总收入。
  - `src/styles.css` 由所有 UI 组件消费。
- 验收标准:
  - [ ] `npm test` 和 `npm run build` 返回成功。
  - [ ] 减少动态效果时不出现飞币动画但仍出现到账文字。
  - [ ] `README.md` 说明本地运行、数据存储位置和 MVP 限制。
- 子任务:
  - [ ] 5.1: 为五分钟结算与减少动态效果写失败测试。
  - [ ] 5.2: 实现钱包和 CSS 动效。
  - [ ] 5.3: 完成 README、响应式视觉检查和完整测试。

## Spec 覆盖映射

| Spec 章节 | 任务 | 说明 |
|---|---|---|
| 1.1–1.3 | Task 1, 4 | 空项目启动与核心使用场景 |
| 2–2.1 | Task 1–5 | 纯本地边界贯穿全部任务 |
| 3.1 | Task 2–5 | 计算、设置、仪表盘和反馈 |
| 3.2 | Task 1–5 | 测试、可访问性、恢复和构建 |
