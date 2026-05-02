#!/usr/bin/env node
/**
 * 独立调度器进程
 * 用于后台运行定时任务
 */

import { Butler } from './butler.js';
import cron from 'node-cron';

const butler = new Butler({
  mimoApiKey: process.env.MIMO_API_KEY,
  timezone: process.env.TIMEZONE || 'Asia/Shanghai'
});

console.log('🤖 mimo-butler scheduler started');
console.log('📅 Time:', new Date().toLocaleString('zh-CN'));

// 每日摘要：早上 8:00
cron.schedule('0 8 * * *', async () => {
  console.log('\n=== 每日摘要 ===');
  try {
    await butler.dailySummary();
  } catch (err) {
    console.error('Error:', err.message);
  }
}, { timezone: 'Asia/Shanghai' });

// 邮件检查：每 2 小时
cron.schedule('0 */2 * * *', async () => {
  console.log('\n=== 邮件检查 ===');
  try {
    await butler.checkImportantMails();
  } catch (err) {
    console.error('Error:', err.message);
  }
}, { timezone: 'Asia/Shanghai' });

// 会议提醒：每 30 分钟
cron.schedule('*/30 * * * *', async () => {
  console.log('\n=== 会议提醒 ===');
  try {
    await butler.checkUpcomingEvents();
  } catch (err) {
    console.error('Error:', err.message);
  }
}, { timezone: 'Asia/Shanghai' });

console.log('✅ Scheduler running...');
console.log('  - 08:00 每日摘要');
console.log('  - 每 2 小时邮件检查');
console.log('  - 每 30 分钟会议提醒');

// 保持运行
process.stdin.resume();