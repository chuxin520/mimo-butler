/**
 * Butler Core - AI Agent Logic
 * Handles task orchestration and MiMo API calls
 */

export class Butler {
  constructor(config) {
    this.config = config;
    this.timezone = config.timezone || 'Asia/Shanghai';
    this.apiKey = config.mimoApiKey;
    this.baseUrl = 'https://api.xiaomimimo.com/v1';
    this.demoMode = !this.apiKey; // 无 API Key 时自动启用演示模式
  }

  /**
   * 调用 MiMo API 进行推理
   */
  async callMiMo(prompt, options = {}) {
    // 演示模式：返回模拟结果
    if (this.demoMode) {
      console.log('  [演示模式] 模拟 MiMo API 响应...');
      return this.mockResponse(prompt);
    }

    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model: options.model || 'MiMo-V2.5-8B',
        messages: [
          { role: 'system', content: '你是 mimo-butler，一个高效的个人助理。用中文回复，简洁专业。' },
          { role: 'user', content: prompt }
        ],
        temperature: options.temperature || 0.7,
        max_tokens: options.maxTokens || 2000
      })
    });

    if (!response.ok) {
      throw new Error(`MiMo API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  }

  /**
   * 每日摘要：聚合邮件、日历、待办
   */
  async dailySummary() {
    console.log('\n📊 正在生成每日摘要...\n');
    
    // 模拟从各数据源获取信息（实际可接入邮件/日历API）
    const mockData = {
      mails: [
        { from: '张三', subject: '项目进度更新', time: '09:30', important: true },
        { from: 'GitHub', subject: 'PR merged', time: '11:20' },
        { from: '淘宝', subject: '包裹已签收', time: '14:00' }
      ],
      events: [
        { title: '周会', time: '15:00', duration: '1h' },
        { title: '代码评审', time: '17:00', duration: '30min' }
      ],
      todos: [
        '完成周报',
        '回复张三邮件',
        '部署新版本'
      ]
    };

    const prompt = `
作为我的个人助理，请根据以下信息生成今日摘要：

【邮件】(3封)
${mockData.mails.map(m => `- [${m.time}] ${m.from}: ${m.subject}${m.important ? ' ⭐重要' : ''}`).join('\n')}

【日程】
${mockData.events.map(e => `- ${e.time} ${e.title} (${e.duration})`).join('\n')}

【待办】
${mockData.todos.map(t => `- ${t}`).join('\n')}

请：
1. 标注需要立即处理的事项
2. 给出今日时间安排建议
3. 提醒可能遗漏的事项
`;

    const summary = await this.callMiMo(prompt);
    console.log(summary);
    return summary;
  }

  /**
   * 检查重要邮件
   */
  async checkImportantMails() {
    console.log('\n📧 检查重要邮件...\n');
    
    // 实际场景：接入 Gmail/Outlook/企业邮箱 API
    const prompt = `
分析最近的邮件，识别：
1. 需要立即回复的邮件
2. 包含行动项的邮件
3. 可能是垃圾邮件的内容

请给出分类结果和处理建议。
`;

    const result = await this.callMiMo(prompt);
    console.log(result);
    return result;
  }

  /**
   * 检查即将到来的日程
   */
  async checkUpcomingEvents() {
    console.log('\n📅 检查即将到来的日程...\n');
    
    const now = new Date();
    const prompt = `
当前时间：${now.toLocaleString('zh-CN', { timeZone: this.timezone })}
分析今日日程，给出：
1. 下一个日程的准备建议
2. 可能的时间冲突
3. 需要提前准备的会议材料
`;

    const result = await this.callMiMo(prompt);
    console.log(result);
    return result;
  }

  /**
   * 交互式对话
   */
  async chat(query) {
    console.log(`\n💬 处理请求: "${query}"\n`);
    
    const response = await this.callMiMo(query);
    console.log(response);
    return response;
  }

  /**
   * 启动定时任务调度
   */
  async startScheduler() {
    const cron = (await import('node-cron')).default;
    
    // 每天早上 8:00 发送摘要
    cron.schedule('0 8 * * *', async () => {
      console.log('\n⏰ 定时任务：每日摘要');
      await this.dailySummary();
    }, { timezone: this.timezone });

    // 每小时检查重要邮件
    cron.schedule('0 * * * *', async () => {
      console.log('\n⏰ 定时任务：检查邮件');
      await this.checkImportantMails();
    }, { timezone: this.timezone });

    // 会议前 30 分钟提醒
    cron.schedule('*/30 * * * *', async () => {
      console.log('\n⏰ 定时任务：会议提醒检查');
      await this.checkUpcomingEvents();
    }, { timezone: this.timezone });

    console.log('✅ 调度器已启动');
    console.log('  - 每天 08:00 发送每日摘要');
    console.log('  - 每小时检查重要邮件');
    console.log('  - 每 30 分钟检查即将到来的会议');
    
    // 保持进程运行
    process.on('SIGINT', () => {
      console.log('\n👋 调度器已停止');
      process.exit(0);
    });
  }

  /**
   * 获取 Token 使用统计
   */
  async getTokenStats() {
    // 实际场景：从日志数据库统计
    return {
      today: { input: 15000, output: 8000 },
      week: { input: 85000, output: 42000 },
      month: { input: 320000, output: 168000 }
    };
  }

  /**
   * 演示模式：模拟 AI 响应
   */
  mockResponse(prompt) {
    // 模拟不同场景的响应
    if (prompt.includes('每日摘要') || prompt.includes('今日摘要')) {
      return `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 今日摘要 (2026/5/2)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚡ 需立即处理：
  • 张三邮件「项目进度更新」- 请在 12:00 前回复
  • 周会准备 - 需整理本周数据报告

📅 今日时间安排建议：
  09:00-10:00 ✅ 回复张三邮件
  10:00-12:00 ✅ 完成周报
  12:00-13:00 🍜 午休
  14:00-15:00 ✅ 准备周会材料
  15:00-16:00 📅 周会
  16:00-17:00 ✅ 部署新版本
  17:00-17:30 📅 代码评审

⚠️ 提醒事项：
  • 淘宝包裹已签收，记得取件
  • GitHub PR 已合并，可拉取最新代码
  • 会议前确认会议室和投影设备可用

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
预计今日 Token 消耗：~15,000
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;
    }

    if (prompt.includes('邮件')) {
      return `
📧 邮件分析结果
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔴 需立即回复：
  • 张三「项目进度更新」- 含关键决策点

🟡 包含行动项：
  • GitHub「PR merged」- 需拉取代码测试

⚪ 通知类：
  • 淘宝「包裹已签收」- 无需操作

建议处理顺序：张三邮件 → 拉取代码 → 其他

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;
    }

    if (prompt.includes('日程') || prompt.includes('会议')) {
      return `
📅 日程提醒
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

下一个日程：15:00 周会
准备建议：
  • 准备本周项目进度 PPT
  • 整理关键数据指标
  • 确认会议室设备

时间冲突：无

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;
    }

    // 默认响应
    return `
🤖 mimo-butler 已收到你的请求

（演示模式：实际运行时会调用 MiMo API 生成智能响应）

提示：设置 MIMO_API_KEY 环境变量以启用真实 AI 推理。
`;
  }
}