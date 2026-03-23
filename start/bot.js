require('../setting/config')
const fs = require('fs');
const { execSync, exec } = require('child_process');
const {
    Telegraf,
    Context,
    Markup
} = require('telegraf')
const {
    message,
    editedMessage,
    channelPost,
    editedChannelPost,
    callbackQuery
} = require("telegraf/filters");
const path = require('path');
const os = require('os')
const yts = require('yt-search');
const { ytdl } = require('./lib/scrape/scrape-ytdl');
const startpairing = require('./rentbot');
const { BOT_TOKEN } = require('./token');
    const adminFilePath = './adminID.json';
const bannedPath = './lib2/pairing/banned.json';
// Helper to format runtime duration
const ITEMS_PER_PAGE = 10;
const pagedListPairs = {}; // In-memory cache for each admin
// Track when bot started
const botStartTime = Date.now();

// Check if adminID.json exists, if not, create it with your ID
if (!fs.existsSync(adminFilePath)) {
  const defaultAdmin = [String(process.env.OWNER_ID || '6868076002')]; // fallback if OWNER_ID is not set
  fs.writeFileSync(adminFilePath, JSON.stringify(defaultAdmin, null, 2));
}
// Handle listpair pagination

const userStore = './lib2/pairing/users.json';

function trackUser(id) {
  const users = JSON.parse(fs.readFileSync(userStore));
  if (!users.includes(id)) {
    users.push(id);
    fs.writeFileSync(userStore, JSON.stringify(users, null, 2));
  }
}
const adminIDs = JSON.parse(fs.readFileSync(adminFilePath, 'utf8'));
const bot = new Telegraf(BOT_TOKEN);
const premium_file = './premium.json';
let premiumUsers = [];

try {
  if (fs.existsSync(premium_file)) {
    premiumUsers = JSON.parse(fs.readFileSync(premium_file, 'utf-8'));
  } else {
    fs.writeFileSync(premium_file, JSON.stringify([]));
  }
} catch (error) {
  console.error('Failed to load premium users:', error);
}
const userStates = {};
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
function getPushName(ctx) {
  return ctx.from.first_name || ctx.from.username || "User";
}
function sendListPairPage(ctx, userID, pageIndex) {
  const pairedDevices = pagedListPairs[userID];
  const totalPages = Math.ceil(pairedDevices.length / ITEMS_PER_PAGE);
  const start = pageIndex * ITEMS_PER_PAGE;
  const currentPage = pairedDevices.slice(start, start + ITEMS_PER_PAGE);

  const glowLine = '━━━━━━━━━━━━━━━━━━━━━━━━━━━━';
  const deviceRows = currentPage.map((id, i) => {
    const num = String(start + i + 1).padStart(2, '0');
    const phone = id.replace('@s.whatsapp.net', '').replace(/^.*?_/, '');
    return `│  🟢 <b>#${num}</b>  <code>${phone}</code>`;
  }).join('\n');

  const header = `╔${glowLine}╗\n║  🌐 <b>ACTIVE PAIRED SESSIONS</b>  ║\n╠${glowLine}╣`;
  const footer = `╠${glowLine}╣\n║  📄 Page <b>${pageIndex + 1}</b> of <b>${totalPages}</b>  •  🤖 Total: <b>${pairedDevices.length}</b>  ║\n╚${glowLine}╝`;

  const fullMessage = `${header}\n${deviceRows}\n${footer}`;

  const navButtons = [];
  if (pageIndex > 0) navButtons.push({ text: '⬅️ Prev', callback_data: `listpair_page_${pageIndex - 1}` });
  if (pageIndex < totalPages - 1) navButtons.push({ text: 'Next ➡️', callback_data: `listpair_page_${pageIndex + 1}` });

  const keyboard = [];
  if (navButtons.length) keyboard.push(navButtons);
  keyboard.push([{ text: '🔄 Refresh', callback_data: `listpair_page_${pageIndex}` }]);

  ctx.deleteMessage().catch(() => {});
  ctx.reply(fullMessage, {
    parse_mode: 'HTML',
    reply_markup: { inline_keyboard: keyboard }
  });
}
function sendDelPairPage(ctx, userID, pageIndex) {
  const pairedDevices = pagedListPairs[userID];
  const totalPages = Math.ceil(pairedDevices.length / ITEMS_PER_PAGE);
  const start = pageIndex * ITEMS_PER_PAGE;
  const currentPage = pairedDevices.slice(start, start + ITEMS_PER_PAGE);

  const keyboard = currentPage.map(id => [
    { text: `🗑️ ${id}`, callback_data: `delpair_${id}` }
  ]);

  const navButtons = [];
  if (pageIndex > 0) navButtons.push({ text: '⬅️ Back', callback_data: `delpair_page_${pageIndex - 1}` });
  if (pageIndex < totalPages - 1) navButtons.push({ text: '➡️ Next', callback_data: `delpair_page_${pageIndex + 1}` });

  if (navButtons.length) keyboard.push(navButtons);

  const text = `🧾 *Delete Paired Devices (Page ${pageIndex + 1}/${totalPages}):*\n\nTap a device ID to delete.`;

  ctx.deleteMessage().catch(() => {});
  ctx.reply(text, {
    parse_mode: 'Markdown',
    reply_markup: { inline_keyboard: keyboard }
  });
}
function formatRuntime(seconds) {
  const pad = (s) => (s < 10 ? '0' + s : s);
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  return `${pad(hrs)}h ${pad(mins)}m ${pad(secs)}s`;
}
bot.command('runtime', async (ctx) => {
  const uptime = Math.floor((Date.now() - botStartTime) / 1000);
  ctx.reply(`⚡ Bot has been running for: *${formatRuntime(uptime)}*`, {
    parse_mode: 'Markdown'
  });
});
bot.command('hello', async (ctx) => {
  const pushname = getPushName(ctx);
  ctx.reply(`Hi, ${pushname}!`);
});
bot.start((ctx) => {
  const userId = ctx.from.id;
  trackUser(userId); // Track user for broadcast or stats

  const message = `
🇦🇱══════════════════════════════🇦🇱
║ ☆ 𝐖𝐄𝐋𝐂𝐎𝐌𝐄 𝐓𝐎 Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑 ☆
╟──────────────────────────────╢
║ 🌟 ʙᴏᴛ sᴛᴀᴛᴜs : ᴏɴʟɪɴᴇ & ʀᴇᴀᴅʏ
║ 🛠 ᴍᴏᴅᴇ      : ᴢᴇᴘʜʏʀ ᴘᴏᴡᴇʀ 🌗
║ 🍀 ᴅᴇᴠᴇʟᴏᴘᴇʀ : 𝙂𝙤𝙙'𝙨 𝙕𝙚𝙖𝙡 †
╟──────────────────────────────╢
║ ⚔️ Get Connected Now.
╚══════════════════════════════╝
`;

  ctx.reply(message, {
    reply_markup: {
      inline_keyboard: [
        [
          { text: 'ᑭᗩIᖇ ᗷOT 🇦🇱', callback_data: 'start_bot' }
        ],
        [
          { text: 'ᑕᕼᗩᑎᑎᗴᒪ 🌖', url: 'https://t.me/aitoolshub01' },
          { text: 'ᗷᗩᑕKᑌᑭ ᑕᕼᗩᑎᑎᗴᒪ 💫,', url: 'https://t.me/xtech100' }
        ]
      ]
    }
  });
});

bot.action('start_bot', async (ctx) => {
  const pushname = ctx.from.first_name || "Operator";
  const BOT_NAME = "Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑";
  const photoUrl = 'https://jkgzqdubijffqnwcdqvp.supabase.co/storage/v1/object/public/uploads/Godszeal47.png';

  const captionText = `
🇦🇱 <b>${BOT_NAME} SYSTEM ONLINE</b> 🇦🇱

╔══════════════════════════════════╗
║ 🎭 <b>ACCESS GRANTED</b>  
╟──────────────────────────────────╢
║ 👤 <b>User</b> : ${pushname}
║ 🤖 <b>Bot</b>  : ${BOT_NAME}
║ ⚡ <b>Status</b>: Operational
╚══════════════════════════════════╝

┌──⟪ ⚙️ PAIRING CONSOLE ⚙️ ⟫────────┐
│ 🧩 /connect Initiate bot pairing  
│ 💣 /delpair  Terminate current session  
│ 📜 /listpair List active link sessions  
└──────────────────────────────────┘

🌑 <i>Connection established. You are now inside the network...</i>
`;

  const buttons = {
    reply_markup: {
      inline_keyboard: [
        [
          { text: '⚔️ PAIR NOW', callback_data: 'pair_now' }
        ],
        [
          { text: 'MAIN CHANNEL 🌖', url: 'https://t.me/aitoolshub01' },
          { text: 'BACKUP CHANNEL 💫', url: 'https://t.me/gzcine' }
        ],
        [
          { text: '📊 INFO PANEL', callback_data: 'info_bot' }
        ]
      ]
    }
  };

  try {
    await ctx.sendChatAction('upload_photo');
    await ctx.replyWithPhoto(photoUrl, {
      caption: captionText,
      parse_mode: 'HTML',
      ...buttons
    });
  } catch (err) {
    console.error('⚠️ Failed to send image:', err);
    await ctx.reply(captionText, {
      parse_mode: 'HTML',
      ...buttons
    });
  }
});
// Info button
bot.action('info_bot', (ctx) => {
  ctx.reply('This bot was made by 𝙂𝙤𝙙𝙨 𝙕𝙚𝙖𝙡 † \n follow my channel and group, to support t.me/aitoolshub01 \n https://t.me/gzcine');
});
bot.action('song', (ctx) => {
    userStates[ctx.from.id] = 'waiting_for_song';
    ctx.reply('Please type the name of the song you want to search for..');
});
bot.command('connect', async (ctx) => {
  try {
    const userId = ctx.from.id;

    const channelUsernames = ['@aitoolshub01', '@gzcinemind','@gzcine']; // Your required channels
    let joinedAllChannels = true;
    for (const channel of channelUsernames) {
      try {
        const member = await ctx.telegram.getChatMember(channel, userId);
        if (['left', 'kicked'].includes(member.status)) {
          joinedAllChannels = false;
          break;
        }
      } catch (e) {
        joinedAllChannels = false;
        break;
      }
    }

    if (!joinedAllChannels) {
      return ctx.reply(
        `🕸️ Hi user, you must join *both* of our official channels to access the pairing bot.\n\nPlease join using the buttons below.`,
        {
          parse_mode: 'Markdown',
          reply_markup: {
            inline_keyboard: [
              [{ text: '📢 Join Channel 1', url: 'https://t.me/aitoolshub01' }],
              [{ text: '📢 Join Channel 2', url: 'https://t.me/gzcinemind' }],
              [{ text: '📢 Join Channel 3', url: 'https://t.me/gzcine' }],
              [{ text: '✅ I’ve Joined', callback_data: 'check_join' }]
            ]
          }
        }
      );
    }

    const text = ctx.message.text.split(' ')[1];
    if (!text) {
      return ctx.reply('💔 Please provide a number for requesting the pair code.\n *Usage:* `/connect 234901234xxx` ', { parse_mode: 'Markdown' });
    }

    if (/[a-z]/i.test(text)) {
      return ctx.reply('❌ Letters are not allowed. Please enter a valid phone number using digits only.');
    }

    if (!/^\d{7,15}(\|\d{1,10})?$/.test(text)) {
      return ctx.reply('❌ Invalid input. Use format: `234xxxxxxx` or `234808282xx7|1234`\nNo symbols or special characters allowed.', { parse_mode: 'Markdown' });
    }

    if (text.startsWith('0')) {
      return ctx.reply('Numbers starting with 0 cannot be used to pair this bot. Please use a different number format. or start with +');
    }

    const target = text.split("|")[0];
    const Xreturn = ctx.message.reply_to_message
      ? ctx.message.reply_to_message.from.id
      : target.replace(/[^0-9]/g, '') + "@s.whatsapp.net";

    if (!Xreturn) {
      return ctx.reply("The number is not registered on WhatsApp");
    }

    const countryCode = text.slice(0, 3);
    const prefixxx = text.slice(0, 1);
    if (["252", "201", ".", "0"].includes(countryCode) || prefixxx === "0") {
      return ctx.reply("Sorry, numbers with this country code or prefix are not supported.");
    }
    
const pairingFolder = './lib2/pairing';
const pairedUsersFromJson = fs.readdirSync(pairingFolder).filter(file => file.endsWith('@s.whatsapp.net')).length;
if (pairedUsersFromJson >= 100) {
  return ctx.reply("⚠️ Pairing limit reached. Try again later. ");
}
    const startpairing = require('./rentbot.js');
    await startpairing(Xreturn);
    await sleep(4000);

    const cu = fs.readFileSync('./lib2/pairing/pairing.json', 'utf-8');
    const cuObj = JSON.parse(cu);

    ctx.reply(
      `🔗 *Pairing Code for WhatsApp*:\n[ TAP HERE TO COPY CODE ${target}](https://www.whatsapp.com/otp/code/?otp_type=COPY_CODE&code=otp${cuObj.code})\n\n➡️ Open WhatsApp ➔ Linked Devices ➔ Link Device ➔ Enter the code.\n\nWhen done, follow`,
      {
        parse_mode: 'Markdown',
        disable_web_page_preview: true,
        reply_markup: {
          inline_keyboard: [
            [{ text: 'MY WA CHANNEL 🌴', url: 'https://whatsapp.com/channel/0029VaXKAEoKmCPS6Jz7sw0N' }]
          ]
        }
      }
    );
  } catch (error) {
    console.error('Error in pair command:', error);
    ctx.reply('An error occurred while processing your request.');
  }
});
bot.action('check_join', async (ctx) => {
  const channelUsernames = ['@aitoolshub01','@gzcinemind','@gzcine'];
  const userId = ctx.from.id;

  try {
    let allJoined = true;
    for (const channel of channelUsernames) {
      const member = await ctx.telegram.getChatMember(channel, userId);
      if (!['member', 'administrator', 'creator'].includes(member.status)) {
        allJoined = false;
        break;
      }
    }

    if (allJoined) {
      await ctx.reply('✅ You’ve joined all channels. Please use the /connect command again.');
    } else {
      await ctx.answerCbQuery('❌ You haven’t joined all required channels.', { show_alert: true });
    }
  } catch (error) {
    console.error(error);
    await ctx.answerCbQuery('Error checking membership.', { show_alert: true });
  }
});
bot.command('listpair', async (ctx) => {
  const userID = ctx.from.id.toString();

  if (!adminIDs.includes(userID)) {
    return ctx.reply(`❌ You are not authorized to use this command.\nOnly ${OWNER_NAME} can access this.`);
  }

  const pairingPath = './lib2/pairing';
  if (!fs.existsSync(pairingPath)) return ctx.reply('⚠️ No paired devices found.');

  const entries = fs.readdirSync(pairingPath, { withFileTypes: true });
  const pairedDevices = entries.filter(entry => entry.isDirectory()).map(entry => entry.name);

  if (pairedDevices.length === 0) return ctx.reply('⚠️ No paired devices found.');

  pagedListPairs[userID] = pairedDevices;
  sendListPairPage(ctx, userID, 0);
});
bot.command('deluser', async (ctx) => {
  const userID = ctx.from.id.toString();

  if (!adminIDs.includes(userID)) {
    return ctx.reply(`❌ You are not authorized to use this command.\nOnly ${OWNER_NAME} can access this.`);
  }

  const pairingPath = './lib2/pairing';
  if (!fs.existsSync(pairingPath)) return ctx.reply('⚠️ No paired devices found.');

  const entries = fs.readdirSync(pairingPath, { withFileTypes: true });
  const pairedDevices = entries.filter(entry => entry.isDirectory()).map(entry => entry.name);

  if (pairedDevices.length === 0) return ctx.reply('⚠️ No paired devices found.');

  pagedListPairs[userID] = pairedDevices;
  sendDelPairPage(ctx, userID, 0);
});
bot.on('callback_query', async (ctx) => {
  const userID = ctx.from.id.toString();
  const data = ctx.callbackQuery.data;

  if (!adminIDs.includes(userID)) return ctx.answerCbQuery('⛔ You are not authorized.');

  // Listpair navigation
  if (data.startsWith('listpair_page_')) {
    const page = parseInt(data.split('_')[2]);
    await ctx.answerCbQuery();
    return sendListPairPage(ctx, userID, page);
  }

  // Delpair navigation
  if (data.startsWith('delpair_page_')) {
    const page = parseInt(data.split('_')[2]);
    await ctx.answerCbQuery();
    return sendDelPairPage(ctx, userID, page);
  }

  // Delete ID
  if (data.startsWith('delpair_')) {
    const idToDelete = data.replace('delpair_', '');
    const targetPath = `./lib2/pairing/${idToDelete}`;

    if (!fs.existsSync(targetPath)) {
      return ctx.answerCbQuery('❌ ID not found or already deleted.', { show_alert: true });
    }

    fs.rmSync(targetPath, { recursive: true, force: true });

    const list = pagedListPairs[userID] || [];
    pagedListPairs[userID] = list.filter(id => id !== idToDelete);

    await ctx.answerCbQuery('✅ Deleted successfully.');
    sendDelPairPage(ctx, userID, 0);
  }
});
bot.command('broadcast', async (ctx) => {
  const senderId = ctx.from.id;
  const message = ctx.message.text.split(' ').slice(1).join(' ');

  if (!adminIDs.includes(senderId.toString())) {
    return ctx.reply('❌ You are not authorized to use this command.');
  }

  if (!message) {
    return ctx.reply('⚠️ Please provide a message to broadcast.\nUsage: /broadcast Hi Nigerians');
  }

  const users = JSON.parse(fs.readFileSync('./lib2/pairing/users.json'));

  let success = 0;
  let failed = 0;

  for (const userId of users) {
    try {
      await ctx.telegram.sendMessage(userId, `📢 *Broadcast Message:*\n\n${message}`, {
        parse_mode: 'Markdown'
      });
      success++;
    } catch {
      failed++;
    }
  }

  ctx.reply(`✅ Broadcast complete.\n\nSuccess: ${success}\nFailed: ${failed}`);
});
bot.command('addprem', async (ctx) => {
  const isOwner = global.DEVELOPER.includes(ctx.from.id.toString());
  if (!isOwner) {
    return ctx.reply(`❌ You are not authorized to use this command.\nContact ${OWNER_NAME} for premium access.`);
  }

  const args = ctx.message.text.split(' ');
  if (args.length < 2) {
    return ctx.reply("⚠️ Please provide the user ID to add as a premium user.\n\nUsage: `/addprem <user_id>`", {
      parse_mode: "Markdown"
    });
  }

  const userID = args[1];
  if (premiumUsers.includes(userID)) {
    return ctx.reply("⚠️ This user is already a premium user.");
  }

  try {
    premiumUsers.push(userID);
    fs.writeFileSync(premium_file, JSON.stringify(premiumUsers, null, 2));
    ctx.reply(`✅ User *${userID}* has been added as a premium user.`, { parse_mode: "Markdown" });
  } catch (error) {
    console.error('Error adding premium user:', error);
    ctx.reply('❌ Error adding user as premium.');
  }
});
bot.command('delpair', async (ctx) => {
  const text = ctx.message.text.trim();
  const args = text.split(' ').slice(1);

  if (args.length === 0) {
    return ctx.reply('❌ Please provide a number. Example:\n`/delpair 2348574645xx`', { parse_mode: 'Markdown' });
  }

  const inputNumber = args[0].replace(/\D/g, ''); // Remove non-numeric characters
  const jidSuffix = `${inputNumber}@s.whatsapp.net`;

  const pairingPath = './lib2/pairing';
  if (!fs.existsSync(pairingPath)) {
    return ctx.reply('⚠️ No paired devices found.');
  }

  const entries = fs.readdirSync(pairingPath, { withFileTypes: true });
  const matched = entries.find(entry => entry.isDirectory() && entry.name.endsWith(jidSuffix));

  if (!matched) {
    return ctx.reply(`❌ No paired device found for number *${inputNumber}*`, { parse_mode: 'Markdown' });
  }

  const targetPath = `${pairingPath}/${matched.name}`;
  fs.rmSync(targetPath, { recursive: true, force: true });

  ctx.reply(
    `✅ Paired user deleted successfully.\n\n*Phone:* \`${inputNumber}\`\n*ID:* \`${matched.name}\``,
    { parse_mode: 'Markdown' }
  );
});
bot.command('listdel', async (ctx) => {
  const userID = ctx.from.id.toString();

  if (!adminIDs.includes(userID)) {
    return ctx.reply(`❌ You are not authorized to use this command.\nOnly ${OWNER_NAME} can access this.`);
  }

  const pairingPath = './lib2/pairing';

  if (!fs.existsSync(pairingPath)) {
    return ctx.reply('⚠️ No paired devices found.');
  }

  const entries = fs.readdirSync(pairingPath, { withFileTypes: true });
  const pairedDevices = entries.filter(entry => entry.isDirectory()).map(entry => entry.name);

  if (pairedDevices.length === 0) {
    return ctx.reply('⚠️ No paired devices found.');
  }

  const deviceList = pairedDevices.map((device, index) =>
    `*${index + 1}.* \`${device}\``).join('\n');

  ctx.reply(`*Paired Device IDs:*\n\n${deviceList}`, {
    parse_mode: 'Markdown'
  });
});
bot.on('callback_query', async (ctx) => {
  const userID = ctx.from.id.toString();
  const data = ctx.callbackQuery.data;

  // Handle pagination for listpair
  if (data.startsWith('listpair_page_')) {
    const page = parseInt(data.split('_')[2]);
    await ctx.answerCbQuery(); // Answer the callback query (to remove the "loading" state)
    return sendListPairPage(ctx, userID, page); // Send the next/previous page
  }

  // Add your other callback query handling logic here (like delete or other interactions)
});
bot.command('delprem', async (ctx) => {
  const isOwner = global.DEVELOPER.includes(ctx.from.id.toString());
  if (!isOwner) {
    return ctx.reply(`❌ You are not authorized to use this command.\nContact ${OWNER_NAME} for support.`);
  }

  const args = ctx.message.text.split(' ');
  if (args.length < 2) {
    return ctx.reply("⚠️ Please provide the user ID to remove.\n\nUsage: `/delprem <user_id>`", {
      parse_mode: "Markdown"
    });
  }

  const userID = args[1];
  if (!premiumUsers.includes(userID)) {
    return ctx.reply("⚠️ This user is not in the premium list.");
  }

  try {
    premiumUsers = premiumUsers.filter((id) => id !== userID);
    fs.writeFileSync(premium_file, JSON.stringify(premiumUsers, null, 2));
    ctx.reply(`✅ User *${userID}* has been removed from premium users.`, { parse_mode: "Markdown" });
  } catch (error) {
    console.error('Error removing premium user:', error);
    ctx.reply('❌ Error removing user from premium list.');
  }
});
bot.command('ban', async (ctx) => {  
  const senderId = ctx.from.id;  
  const reply = ctx.message.reply_to_message;  
  const args = ctx.message.text.split(' ');  
  const targetId = reply?.from?.id || args[1];  

  if (senderId !== 7698128301) {  
    return ctx.reply('❌ You are not authorized to use this command.');  
  }  

  if (!targetId || isNaN(targetId)) {  
    return ctx.reply('⚠️ Please reply to a user or provide a valid user ID.');  
  }  

  const banned = JSON.parse(fs.readFileSync(bannedPath, 'utf-8'));  

  if (banned.includes(Number(targetId))) {  
    return ctx.reply('⚠️ User is already banned.');  
  }  

  banned.push(Number(targetId));  
  fs.writeFileSync(bannedPath, JSON.stringify(banned, null, 2));  

  return ctx.reply(`✅ User ${targetId} has been banned successfully.`);  
});
bot.command('unban', async (ctx) => {
  const senderId = ctx.from.id;
  const targetId = ctx.message.reply_to_message?.from?.id || ctx.message.text.split(' ')[1];

  if (senderId !== 7698128301) return ctx.reply('❌ You are not authorized to use this command.');

  if (!targetId) return ctx.reply('⚠️ Please reply to a user or provide their ID to unban.');

  let banned = JSON.parse(fs.readFileSync(bannedPath));
  if (!banned.includes(Number(targetId))) return ctx.reply('User is not banned.');

  banned = banned.filter(id => id !== Number(targetId));
  fs.writeFileSync(bannedPath, JSON.stringify(banned, null, 2));
  ctx.reply(`✅ User ${targetId} has been unbanned.`);
});
bot.command('playrrr', async (ctx) => {
    const text = ctx.message.text.split(' ').slice(1).join(' ');
    if (!text) return ctx.reply('What song do you want? Example: /play photograph');

    try {
        ctx.reply('🔒 Looking for...');
        const search = await yts(text);
        const telaso = search.all[0].url;
        const response = await ytdl(telaso);
        const puki = response.data.mp3;

        await ctx.replyWithAudio({ url: puki }, {
            caption: `Title: ${search.all[0].title}\n Duration: ${search.all[0].timestamp}`,
        });
        ctx.reply('🔓 Selesai!');
    } catch (error) {
        console.error(error);
        ctx.reply('An error occurred while downloading the song, please try again later.');
    }
});

bot.on('textffft', async (ctx) => {
    const userId = ctx.from.id;

    if (userStates[userId] === 'waiting_for_song') {
        const text = ctx.message.text;

        try {
            ctx.reply('🔒 looking for...');
            const search = await yts(text);
            const telaso = search.all[0].url;
            const response = await ytdl(telaso);
            const puki = response.data.mp3;

            await ctx.replyWithAudio({ url: puki }, {
                caption: `Title: ${search.all[0].title}\nDuration: ${search.all[0].timestamp}`,
            });
            ctx.reply('🔓 Selesai!');
        } catch (error) {
            console.error(error);
            ctx.reply('An error occurred while downloading the song, please try again later.');
        }

        delete userStates[userId];
    }
});

bot.command('scritttp', (ctx) => {
    ctx.reply("Do you want to have the script?", {
        reply_markup: {
            inline_keyboard: [
                [
                    { text: 'GitHub', url: "https://github.com/Godszeal" }
                ]
            ]
        }
    });
});

bot.command('update', async (ctx) => {
  const userID = ctx.from.id.toString();
  if (!adminIDs.includes(userID)) {
    return ctx.reply('⛔ <b>Access Denied.</b>\nOnly admins can run updates.', { parse_mode: 'HTML' });
  }

  const line = '━━━━━━━━━━━━━━━━━━━━━━━━━━━━';
  await ctx.reply(`╔${line}╗\n║  🔄 <b>UPDATE INITIATED</b>  ║\n╠${line}╣\n│  📡 Fetching latest from GitHub...\n╚${line}╝`, { parse_mode: 'HTML' });

  try {
    const beforeHash = execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim();
    execSync('git fetch origin', { encoding: 'utf8' });
    const pullOutput = execSync('git pull origin HEAD', { encoding: 'utf8' }).trim();

    const afterHash = execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim();

    if (beforeHash === afterHash) {
      return ctx.reply(
        `╔${line}╗\n║  ✅ <b>ALREADY UP TO DATE</b>  ║\n╠${line}╣\n│  No new commits found.\n│  Bot is running the latest version.\n╚${line}╝`,
        { parse_mode: 'HTML' }
      );
    }

    const logOutput = execSync(`git log ${beforeHash}..HEAD --oneline --no-decorate`, { encoding: 'utf8' }).trim();
    const commitLines = logOutput.split('\n').map(l => `│  📝 ${l}`).join('\n');
    const commitCount = logOutput.split('\n').length;

    await ctx.reply(
      `╔${line}╗\n║  🚀 <b>UPDATE SUCCESSFUL</b>  ║\n╠${line}╣\n│  📦 <b>${commitCount} new commit(s) pulled:</b>\n${commitLines}\n╠${line}╣\n│  ♻️ Restarting bot now...\n╚${line}╝`,
      { parse_mode: 'HTML' }
    );

    setTimeout(() => process.exit(0), 2000);
  } catch (err) {
    console.error('Update error:', err);
    ctx.reply(
      `╔${line}╗\n║  ❌ <b>UPDATE FAILED</b>  ║\n╠${line}╣\n│  <code>${String(err.message).slice(0, 200)}</code>\n╚${line}╝`,
      { parse_mode: 'HTML' }
    );
  }
});

bot.launch()
    .then(() => console.log('The bot is running successfully'))
    .catch(err => console.error('Error while running bot:', err));

module.exports = bot;
