import fs from 'fs';
import path from 'path';
import readline from 'readline';

const STORE_DIR = path.resolve(process.cwd(), 'store');
const TOKEN_FILE = path.join(STORE_DIR, 'telegram-token.txt');

async function main() {
  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║              Telegram Bot Authentication                   ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');

  console.log('To create a Telegram bot:\n');
  console.log('1. Open Telegram and search for @BotFather');
  console.log('2. Send /newbot and follow the instructions');
  console.log('3. Choose a name (e.g., "Cloud Assistant")');
  console.log('4. Choose a username (must end in "bot", e.g., "cloud_assistant_bot")');
  console.log('5. BotFather will give you a token like: 123456789:ABCdefGHIjklMNOpqrsTUVwxyz\n');

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const token = await new Promise<string>((resolve) => {
    rl.question('Paste your bot token here: ', (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });

  if (!token || !token.includes(':')) {
    console.error('\n❌ Invalid token format. Token should look like: 123456789:ABCdefGHIjklMNOpqrsTUVwxyz\n');
    process.exit(1);
  }

  // Create store directory if it doesn't exist
  fs.mkdirSync(STORE_DIR, { recursive: true });

  // Save token
  fs.writeFileSync(TOKEN_FILE, token, 'utf-8');

  console.log('\n✅ Token saved successfully!\n');
  console.log('Next steps:');
  console.log('1. Start NanoClaw: npm run dev');
  console.log('2. Send a message to your bot on Telegram');
  console.log('3. The bot will respond when you use the trigger word (@Cloud)\n');

  process.exit(0);
}

main().catch((err) => {
  console.error('Error:', err);
  process.exit(1);
});
