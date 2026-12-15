const fs = require('fs');
const path = require('path');
const Discord = require('discord.js');

function loadEnv() {
  const file = path.join(__dirname, '.env');
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (!match) continue;
    let value = (match[2] || '').trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(match[1] in process.env)) process.env[match[1]] = value;
  }
}

function getToken() {
  if (process.env.DISCORD_TOKEN) return process.env.DISCORD_TOKEN.trim();
  const configPath = path.join(__dirname, 'config.json');
  if (fs.existsSync(configPath)) {
    try {
      const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      if (config.token) return String(config.token).trim();
    } catch (err) {
      console.error('Could not parse config.json:', err.message);
    }
  }
  return null;
}

loadEnv();
const token = getToken();
if (!token) {
  console.error(
    'No token found. Put DISCORD_TOKEN in .env (copy .env.example) or add "token" to config.json (copy config.example.json).'
  );
  process.exit(1);
}

const client = new Discord.Client();

client.once('ready', () => {
  console.log(`Logged in as ${client.user.username}#${client.user.discriminator}`);
  client.user
    .setPresence({ activity: { name: 'your status here' }, status: 'invisible' })
    .then(console.log)
    .catch(console.error);
});

client.on('message', (message) => {
  if (message.author.id !== client.user.id) return;
  if (message.content === '!ping') {
    message.channel.send('pong');
  }
});

client.login(token).catch((err) => {
  console.error('Login failed:', err.message);
  process.exit(1);
});
