#!/usr/bin/env node
/**
 * mimo-butler - Personal Productivity AI Assistant
 * Powered by OpenClaw + Xiaomi MiMo
 * 
 * GitHub: https://github.com/your-username/mimo-butler
 */

import { Butler } from './butler.js';

async function main() {
  const butler = new Butler({
    mimoApiKey: process.env.MIMO_API_KEY,
    openclawUrl: process.env.OPENCLAW_URL || 'http://localhost:3000',
    userEmail: process.env.USER_EMAIL,
    timezone: process.env.TIMEZONE || 'Asia/Shanghai'
  });

  console.log('🦞 mimo-butler starting...');
  console.log('📅 Time:', new Date().toLocaleString('zh-CN', { timeZone: butler.timezone }));
  
  // 示例：运行每日摘要任务
  const command = process.argv[2] || 'summary';
  
  switch (command) {
    case 'summary':
      await butler.dailySummary();
      break;
    case 'mail':
      await butler.checkImportantMails();
      break;
    case 'calendar':
      await butler.checkUpcomingEvents();
      break;
    case 'chat':
      const query = process.argv.slice(3).join(' ');
      if (query) {
        await butler.chat(query);
      } else {
        console.log('Usage: npm run start chat "你的问题"');
      }
      break;
    case 'schedule':
      console.log('Starting scheduler mode...');
      await butler.startScheduler();
      break;
    default:
      console.log('Unknown command:', command);
      console.log('Available: summary, mail, calendar, chat, schedule');
  }
}

main().catch(console.error);