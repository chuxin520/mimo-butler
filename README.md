# 🦞 mimo-butler

> 个人效率自动化 AI 助手，基于 OpenClaw + Xiaomi MiMo 构建

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org)
[![MiMo](https://img.shields.io/badge/MiMo-V2.5-blue.svg)](https://mimo.xiaomi.com)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 🎯 项目简介

**mimo-butler** 是一个运行在腾讯云 Lighthouse 上的个人效率自动化 Agent，解决信息过载痛点：

- 📧 **智能邮件筛选** — 自动识别重要邮件，提取行动项
- 📅 **日程智能提醒** — 分析即将到来的日程，推送准备建议
- 📊 **每日信息聚合** — 邮件+日程+待办一键汇总
- 💬 **交互式助手** — 自然语言查询和任务下发

## 🏗️ 技术架构

```
┌─────────────────────────────────────────────────────┐
│                   mimo-butler                       │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐       │
│  │ Mail      │  │ Calendar  │  │ Summary   │       │
│  │ Monitor   │  │ Reminder  │  │ Generator │       │
│  └─────┬─────┘  └─────┬─────┘  └─────┬─────┘       │
│        │              │              │              │
│        └──────────────┼──────────────┘              │
│                       ▼                              │
│              ┌───────────────┐                      │
│              │  Butler Core  │                      │
│              │  (MiMo API)   │                      │
│              └───────────────┘                      │
└─────────────────────────────────────────────────────┘
                        │
                        ▼
        ┌───────────────────────────────┐
        │   腾讯云 Lighthouse Server     │
        │   (Ubuntu 22.04 + Node.js)    │
        └───────────────────────────────┘
```

## 🚀 核心逻辑流

1. **定时触发**：node-cron 每日/每小时自动执行任务
2. **数据聚合**：从邮件、日历、待办等数据源拉取信息
3. **AI 推理**：调用 MiMo API 进行智能分析和摘要生成
4. **结果推送**：通过微信/Telegram/邮件发送摘要报告

## 📦 快速开始

```bash
# 克隆项目
git clone https://github.com/your-username/mimo-butler.git
cd mimo-butler

# 安装依赖
npm install

# 配置环境变量
cp .env.example .env
# 编辑 .env 填入你的 MiMo API Key

# 运行
npm start summary      # 生成每日摘要
npm start mail         # 检查重要邮件
npm start schedule     # 启动后台调度器
```

## 🔧 配置项

| 变量 | 说明 | 必填 |
|------|------|------|
| `MIMO_API_KEY` | Xiaomi MiMo API Key | ✅ |
| `OPENCLAW_URL` | OpenClaw 服务地址 | ❌ |
| `USER_EMAIL` | 用户邮箱（用于邮件检查） | ❌ |
| `TIMEZONE` | 时区（默认 Asia/Shanghai） | ❌ |

## 📈 Token 消耗预估

| 场景 | 单次 Token | 日频次 | 日消耗 |
|------|------------|--------|--------|
| 每日摘要 | ~15,000 | 1 | ~15,000 |
| 邮件分析 | ~8,000 | 12 | ~96,000 |
| 会议提醒 | ~5,000 | 48 | ~240,000 |
| **合计** | — | — | **~350,000/天** |

> 月消耗约 **10M+ Tokens**，实际可扩展至多用户场景

## 🎬 使用示例

```bash
# 生成今日摘要
$ npm start summary

📊 正在生成每日摘要...

【今日重点】
1. ⚠️ 张三的邮件需要回复 - 项目进度更新
2. 📅 15:00 周会 - 请提前准备本周数据

【时间安排建议】
09:00-10:00 回复张三邮件
10:00-12:00 完成周报
14:00-15:00 准备周会材料
15:00-16:00 周会
...

# 启动后台调度（推荐在服务器上用 PM2 运行）
$ npm start schedule
✅ 调度器已启动
  - 每天 08:00 发送每日摘要
  - 每小时检查重要邮件
  - 每 30 分钟检查即将到来的会议
```

## 🌟 项目特色

1. **真实落地** — 解决实际痛点，每天稳定运行消耗 Token
2. **可扩展** — 模块化设计，可接入更多数据源（微信、Notion、飞书等）
3. **轻量部署** — 单 Node.js 进程，腾讯云 Lighthouse 低成本运行
4. **开源透明** — 完整代码在 GitHub，可复用改进

## 📝 开发计划

- [ ] 接入真实邮件 API（Gmail/Outlook）
- [ ] 接入日历 API（Google Calendar/飞书日历）
- [ ] 微信/Telegram Bot 推送
- [ ] 多用户支持
- [ ] Web Dashboard 可视化

## 📄 License

MIT License

## 🙏 致谢

- [Xiaomi MiMo](https://mimo.xiaomi.com) — 提供强大的推理模型
- [OpenClaw](https://openclaw.ai) — Agent 框架支持
- [腾讯云 Lighthouse](https://cloud.tencent.com/product/lighthouse) — 服务器基础设施