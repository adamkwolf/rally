#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import figlet from 'figlet';
import fs from 'fs';
import path from 'path';
import os from 'os';
import readline from 'readline';

const CONFIG_DIR = path.join(os.homedir(), '.rally');
const WINS_FILE = path.join(CONFIG_DIR, 'wins.json');

// Ensure config directory exists
if (!fs.existsSync(CONFIG_DIR)) {
  fs.mkdirSync(CONFIG_DIR, { recursive: true });
}

// ═══════════════════════════════════════════════════════════════════════════
// TARS-STYLE MESSAGES
// ═══════════════════════════════════════════════════════════════════════════

const HYPE_MESSAGES = [
  "You've debugged production at 3 AM. An interview is a vacation.",
  "They need you more than you need them. Act like it.",
  "You've shipped code that millions of people use. This is just a conversation.",
  "Remember: they're interviewing you because they already think you might be good.",
  "Worst case? You get free practice. Best case? Life upgrade. No downside.",
  "Your impostor syndrome is lying to you. It always is.",
  "You've learned entire frameworks in a weekend. You can handle 45 minutes of questions.",
  "Confidence isn't 'I'll definitely get this.' It's 'I'll be fine either way.'",
  "They're not testing if you're perfect. They're testing if they want to work with you.",
  "The fact that you're nervous means you care. Good. Channel it.",
  "You've solved harder problems than whatever they're about to throw at you.",
  "Be interested, not interesting. Curiosity beats performance.",
  "If you don't know something, say so. Then talk about how you'd figure it out.",
  "You're not here to prove you're smart. You're here to solve problems together.",
  "Take a breath. Slow down. Think out loud. They want to see how you think.",
];

const PRE_INTERVIEW_CHECKLIST = [
  "Water bottle filled? Dry mouth is the enemy.",
  "Camera at eye level? Look them in the eyes, digitally.",
  "Background clean? Or at least interestingly messy.",
  "Phone on silent? Actually silent. Not vibrate.",
  "Backup plan if WiFi dies? Hotspot ready?",
  "Questions for THEM prepared? You're evaluating them too.",
  "Know your 'tell me about yourself' cold? 90 seconds, max.",
  "Recent wins fresh in mind? We'll get to that.",
];

const BREATHING_PROMPTS = {
  inhale: "Breathe in...",
  hold: "Hold...",
  exhale: "Breathe out...",
};

const DEBRIEF_QUESTIONS = [
  "What went well? Be specific.",
  "What would you do differently?",
  "What questions surprised you?",
  "Did you learn anything about the role/team?",
  "Gut feeling: 1-10, how'd it go?",
  "Any red flags about the company?",
  "Follow-up items? (thank you email, etc.)",
];

// ═══════════════════════════════════════════════════════════════════════════
// UTILITIES
// ═══════════════════════════════════════════════════════════════════════════

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function banner(text) {
  console.log(chalk.cyan(figlet.textSync(text, { horizontalLayout: 'fitted' })));
}

function box(content, color = 'white') {
  const lines = content.split('\n');
  const maxLen = Math.max(...lines.map(l => l.length));
  const border = '═'.repeat(maxLen + 2);
  
  console.log(chalk[color](`╔${border}╗`));
  lines.forEach(line => {
    const padding = ' '.repeat(maxLen - line.length);
    console.log(chalk[color](`║ ${line}${padding} ║`));
  });
  console.log(chalk[color](`╚${border}╝`));
}

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function loadWins() {
  if (fs.existsSync(WINS_FILE)) {
    return JSON.parse(fs.readFileSync(WINS_FILE, 'utf-8'));
  }
  return [];
}

function saveWins(wins) {
  fs.writeFileSync(WINS_FILE, JSON.stringify(wins, null, 2));
}

async function prompt(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  
  return new Promise((resolve) => {
    rl.question(chalk.yellow(question + ' '), (answer) => {
      rl.close();
      resolve(answer);
    });
  });
}

// ═══════════════════════════════════════════════════════════════════════════
// COMMANDS
// ═══════════════════════════════════════════════════════════════════════════

async function hypeCommand() {
  console.log();
  banner('RALLY');
  console.log();
  
  console.log(chalk.dim('  TARS honesty level: 90%\n'));
  
  // Pick 3 random messages
  const shuffled = [...HYPE_MESSAGES].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, 3);
  
  selected.forEach((msg, i) => {
    console.log(chalk.green(`  ${i + 1}. ${msg}`));
    console.log();
  });
  
  // Show a recent win if available
  const wins = loadWins();
  if (wins.length > 0) {
    const recentWin = wins[wins.length - 1];
    console.log(chalk.cyan('  ┌─ Recent Win ─────────────────────────────────────'));
    console.log(chalk.cyan(`  │ ${recentWin.text}`));
    console.log(chalk.dim(`  │ ${recentWin.date}`));
    console.log(chalk.cyan('  └──────────────────────────────────────────────────'));
    console.log();
  }
  
  console.log(chalk.bold.white('  Now go be dangerous.\n'));
}

async function breatheCommand(options) {
  const cycles = options.cycles || 3;
  
  console.log();
  console.log(chalk.cyan('  ┌─────────────────────────────────────────┐'));
  console.log(chalk.cyan('  │') + chalk.bold.white('          Box Breathing (4-4-4)          ') + chalk.cyan('│'));
  console.log(chalk.cyan('  └─────────────────────────────────────────┘'));
  console.log();
  console.log(chalk.dim(`  ${cycles} cycles. Focus on the count.\n`));
  
  for (let i = 0; i < cycles; i++) {
    console.log(chalk.dim(`  ─── Cycle ${i + 1}/${cycles} ───`));
    
    process.stdout.write(chalk.blue('  ' + BREATHING_PROMPTS.inhale + ' '));
    for (let j = 4; j > 0; j--) {
      process.stdout.write(chalk.bold.blue(j + ' '));
      await sleep(1000);
    }
    console.log();
    
    process.stdout.write(chalk.yellow('  ' + BREATHING_PROMPTS.hold + '    '));
    for (let j = 4; j > 0; j--) {
      process.stdout.write(chalk.bold.yellow(j + ' '));
      await sleep(1000);
    }
    console.log();
    
    process.stdout.write(chalk.green('  ' + BREATHING_PROMPTS.exhale + '  '));
    for (let j = 4; j > 0; j--) {
      process.stdout.write(chalk.bold.green(j + ' '));
      await sleep(1000);
    }
    console.log('\n');
  }
  
  console.log(chalk.bold.white('  Better. Now you\'re ready.\n'));
}

async function checklistCommand() {
  console.log();
  console.log(chalk.cyan.bold('  PRE-INTERVIEW CHECKLIST'));
  console.log(chalk.dim('  ────────────────────────────────────────\n'));
  
  PRE_INTERVIEW_CHECKLIST.forEach((item, i) => {
    console.log(chalk.white(`  ${chalk.cyan('□')} ${item}`));
  });
  
  console.log();
  console.log(chalk.dim('  All checked? Run: rally hype\n'));
}

async function winCommand(options) {
  const wins = loadWins();
  
  if (options.add) {
    const winText = options.add;
    wins.push({
      text: winText,
      date: new Date().toISOString().split('T')[0],
    });
    saveWins(wins);
    console.log();
    console.log(chalk.green('  ✓ Win recorded.'));
    console.log(chalk.dim(`    "${winText}"`));
    console.log(chalk.dim(`    You now have ${wins.length} wins logged.\n`));
    return;
  }
  
  if (wins.length === 0) {
    console.log();
    console.log(chalk.yellow('  No wins logged yet.'));
    console.log(chalk.dim('  Add one: rally win --add "Shipped the thing"\n'));
    return;
  }
  
  console.log();
  console.log(chalk.cyan.bold('  YOUR WINS'));
  console.log(chalk.dim('  ────────────────────────────────────────\n'));
  
  const display = options.all ? wins : wins.slice(-5);
  
  display.forEach((win, i) => {
    console.log(chalk.white(`  ${chalk.green('✓')} ${win.text}`));
    console.log(chalk.dim(`    ${win.date}`));
    console.log();
  });
  
  if (!options.all && wins.length > 5) {
    console.log(chalk.dim(`  (showing last 5 of ${wins.length}. Use --all to see everything)\n`));
  }
  
  console.log(chalk.bold.white('  You\'ve done hard things before. You\'ll do them again.\n'));
}

async function debriefCommand() {
  console.log();
  console.log(chalk.cyan.bold('  POST-INTERVIEW DEBRIEF'));
  console.log(chalk.dim('  ────────────────────────────────────────'));
  console.log(chalk.dim('  Capture this while it\'s fresh.\n'));
  
  const answers = [];
  
  for (const question of DEBRIEF_QUESTIONS) {
    const answer = await prompt(`  ${question}`);
    answers.push({ question, answer });
    console.log();
  }
  
  // Save debrief
  const debriefDir = path.join(CONFIG_DIR, 'debriefs');
  if (!fs.existsSync(debriefDir)) {
    fs.mkdirSync(debriefDir, { recursive: true });
  }
  
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const debriefFile = path.join(debriefDir, `debrief-${timestamp}.md`);
  
  let content = `# Interview Debrief\n\n`;
  content += `**Date:** ${new Date().toLocaleString()}\n\n`;
  answers.forEach(({ question, answer }) => {
    content += `## ${question}\n\n${answer}\n\n`;
  });
  
  fs.writeFileSync(debriefFile, content);
  
  console.log(chalk.green(`  ✓ Debrief saved to ~/.rally/debriefs/`));
  console.log(chalk.dim(`    ${debriefFile}\n`));
  console.log(chalk.bold.white('  Good. Now go do something that isn\'t thinking about this.\n'));
}

async function fullCommand() {
  // The full pre-interview ritual
  await checklistCommand();
  
  console.log(chalk.dim('\n  Press Enter when checklist is done...'));
  await prompt('');
  
  await breatheCommand({ cycles: 3 });
  await hypeCommand();
}

// ═══════════════════════════════════════════════════════════════════════════
// CLI SETUP
// ═══════════════════════════════════════════════════════════════════════════

const program = new Command();

program
  .name('rally')
  .description('A TARS-style hype man CLI for when you need to lock in')
  .version('1.0.0');

program
  .command('hype')
  .description('Get hyped with TARS-style motivation')
  .action(hypeCommand);

program
  .command('breathe')
  .description('Guided box breathing (4-4-4)')
  .option('-c, --cycles <n>', 'Number of breathing cycles', parseInt)
  .action(breatheCommand);

program
  .command('checklist')
  .alias('check')
  .description('Pre-interview checklist')
  .action(checklistCommand);

program
  .command('win')
  .description('Log and view your wins')
  .option('-a, --add <text>', 'Add a new win')
  .option('--all', 'Show all wins (default: last 5)')
  .action(winCommand);

program
  .command('debrief')
  .description('Post-interview reflection prompts')
  .action(debriefCommand);

program
  .command('full')
  .description('Full pre-interview ritual (checklist → breathe → hype)')
  .action(fullCommand);

// Default action: show hype
program.action(hypeCommand);

program.parse();
