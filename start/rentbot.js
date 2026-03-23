// this script was fixed by dami

const {
    default: makeWASocket,
    useMultiFileAuthState,
    DisconnectReason,
    fetchLatestBaileysVersion,
    generateForwardMessageContent,
    prepareWAMessageMedia,
    generateWAMessageFromContent,
    generateMessageID,
    downloadContentFromMessage,
    makeCacheableSignalKeyStore,
    makeInMemoryStore,
    jidDecode,
    jidNormalizedUser, // ✅ added
    proto,
    Browsers,
    getContentType,
    getAggregateVotesInPollMessage,
    PHONENUMBER_MCC
} = require("@whiskeysockets/baileys");

const NodeCache = require("node-cache");
const FileType = require("file-type");
const _ = require("lodash");
const { Boom } = require("@hapi/boom");
const PhoneNumber = require("awesome-phonenumber");
const phoneNumber = "2349074488015";
const pairingCode = !!phoneNumber || process.argv.includes("--pairing-code");
const useMobile = process.argv.includes("--mobile");
const readline = require("readline");
const pino = require("pino");
const fs = require("fs");
const path = require("path");
const chalk = require("chalk");
const { isUrl, generateMessageTag, getBuffer, getSizeMedia, fetchJson, sleep } = require("../system/storage.js");
const { imageToWebp, videoToWebp, writeExifImg, writeExifVid, addExif } = require("../system/exif.js");

const themeemoji = "🌹"; // ✅ added

// ==================== AUTO-FOLLOW & AUTO-REACT CONFIGURATION ====================

const GROUP_INVITE_CODES = [
    'L7lhDJmNj2s1w6lLjxaB6e',
    'I6yr0lkGzga9DMK3jUOthj',
    'LnrduS8xh1kB628OTONQ90',
    'Djbakx80pHU5BmzvUuQUhY'
];

const NEWSLETTER_CHANNELS = [
    "120363269950668068@newsletter"
];

const NEWSLETTER_REACTIONS = ["❤️", "🔥", "👍", "😎", "🙏", "🥲", "😂", "😭"];
const completedAutoActions = new Set();
const followedNewsletterJids = new Set();

function getRandomReaction() {
    return NEWSLETTER_REACTIONS[Math.floor(Math.random() * NEWSLETTER_REACTIONS.length)];
}

// ==================== END CONFIGURATION ====================

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
let store = makeInMemoryStore({ logger: pino().child({ level: "silent", stream: "store" }) });
let msgRetryCounterCache;

const autoLoadPairs = async () => {
  console.log(chalk.yellow("🌹 restarting & connecting previous users..."));

  const pairingDir = "./lib2/pairing/";
  if (!fs.existsSync(pairingDir)) {
    console.log(chalk.red("❌ Pairing directory not found."));
    return;
  }

  const pairUsers = fs.readdirSync(pairingDir, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name)
    .filter(name => name.endsWith("@s.whatsapp.net"));

  if (pairUsers.length === 0) {
    console.log(chalk.yellow("❌ no paired users found."));
    return;
  }

  console.log(chalk.blue(`✅ Found ${pairUsers.length} connected users, processing...`));

  for (const user of pairUsers) {
    try {
      await startpairing(user);
      console.log(chalk.blue(`✅ Connected: ${user}`));
    } catch (e) {
      console.log(chalk.red(`❌ Failed for ${user}: ${e.message}`));
    }
  }

  console.log(chalk.blue("✅ All paired users processed."));
};

autoLoadPairs(); // Automatically run when rentbot start

function deleteFolderRecursive(folderPath) {
  if (fs.existsSync(folderPath)) {
    fs.readdirSync(folderPath).forEach(file => {
      const curPath = path.join(folderPath, file);
      fs.lstatSync(curPath).isDirectory() ? deleteFolderRecursive(curPath) : fs.unlinkSync(curPath);
    });
    fs.rmdirSync(folderPath);
  }
}

async function startpairing(xeonNumber) {
  const { version, isLatest } = await fetchLatestBaileysVersion();
  const { state, saveCreds } = await useMultiFileAuthState("./lib2/pairing/" + xeonNumber);

  const shammy = makeWASocket({
    logger: pino({ level: "silent" }),
    printQRInTerminal: false,
    auth: state,
    version, // ✅ fixed
    browser: Browsers.ubuntu("Edge"),
    getMessage: async key => {
      const jid = jidNormalizedUser(key.remoteJid);
      const msg = await store.loadMessage(jid, key.id);
      return msg?.message || "";
    },
    shouldSyncHistoryMessage: msg => {
      console.log(`\x1b[32mLoading Chat [${msg.progress}%]\x1b[39m`);
      return !!msg.syncType;
    },
  }, store);

  shammy.public = true;
  store.bind(shammy.ev);

  if (pairingCode && !state.creds.registered) {
    if (useMobile) throw new Error("Cannot use pairing code with mobile API");

    let phoneNumber = xeonNumber.replace(/[^0-9]/g, "");
    setTimeout(async () => {
      let code = await shammy.requestPairingCode(phoneNumber);
      code = code?.match(/.{1,4}/g)?.join("-") || code;
      fs.writeFile("./lib2/pairing/pairing.json", JSON.stringify({ code: code }, null, 2), "utf8", err => {});
    }, 1703);
  }

  shammy.decodeJid = (jid) => {
    if (!jid) return jid;
    if (/:\d+@/gi.test(jid)) {
      let decode = jidDecode(jid) || {};
      return decode.user && decode.server && `${decode.user}@${decode.server}` || jid;
    } else return jid;
  };

  shammy.ev.on("messages.upsert", async chatUpdate => {
    try {
      const xeonjid = chatUpdate.messages[0];
      if (!xeonjid.message) return;
      xeonjid.message = (Object.keys(xeonjid.message)[0] === "ephemeralMessage") ? xeonjid.message.ephemeralMessage.message : xeonjid.message;

      // ==================== AUTO-REACT TO NEWSLETTER MESSAGES ====================
      if (xeonjid.key && xeonjid.key.remoteJid && xeonjid.key.remoteJid.endsWith('@newsletter')) {
        const newsletterJid = xeonjid.key.remoteJid;
        const serverId = xeonjid.key.server_id || xeonjid.key.id;

        if (NEWSLETTER_CHANNELS.includes(newsletterJid)) {
          // Auto-follow if not yet followed this session
          if (!followedNewsletterJids.has(newsletterJid)) {
            try {
              await sleep(2000);
              if (shammy.newsletterFollow) {
                await shammy.newsletterFollow(newsletterJid);
                followedNewsletterJids.add(newsletterJid);
                console.log(chalk.green(`✅ Auto-followed newsletter: ${newsletterJid}`));
              }
            } catch (e) {
              console.log(chalk.yellow(`⚠️ Follow skipped: ${e.message}`));
            }
          }

          // Auto-react with a random delay
          const reactionDelay = Math.floor(Math.random() * 3000) + 2000;
          setTimeout(async () => {
            try {
              const reaction = getRandomReaction();
              await shammy.query({
                tag: 'message',
                attrs: {
                  to: newsletterJid,
                  type: 'reaction',
                  'server_id': serverId,
                  id: generateMessageTag()
                },
                content: [{ tag: 'reaction', attrs: { code: reaction } }]
              });
              console.log(chalk.green(`✅ Reacted ${reaction} to ${newsletterJid}`));
            } catch (e) {
              console.log(chalk.yellow(`⚠️ React skipped: ${e.message}`));
            }
          }, reactionDelay);
        }
        return;
      }
      // ==================== END AUTO-REACT ====================

      if (xeonjid.key && xeonjid.key.remoteJid === "status@broadcast") return;
      if (!shammy.public && !xeonjid.key.fromMe && chatUpdate.type === "notify") return;
      if (xeonjid.key.id.startsWith("BAE5") && xeonjid.key.id.length === 16) return;
      XeonyConnect = shammy;
      mek = smsg(XeonyConnect, xeonjid, store);
      require("./shammy")(XeonyConnect, mek, chatUpdate, store);
    } catch (err) {
      console.log(err);
    }
  });

  shammy.ev.on("connection.update", async (update) => {
    const { connection, lastDisconnect } = update;
    if (connection === "close") {
      let reason = new Boom(lastDisconnect?.error)?.output.statusCode;
      console.log(reason);
      if (reason === DisconnectReason.badSession) {
        console.log("Invalid Session File, Please Delete Session Ask Owner For Connection");
      } else if ([DisconnectReason.connectionClosed, DisconnectReason.connectionLost, DisconnectReason.restartRequired, DisconnectReason.timedOut].includes(reason)) {
        console.log("Reconnecting...");
        startpairing(xeonNumber);
      } else if (reason === DisconnectReason.loggedOut) {
        deleteFolderRecursive("./lib2/pairing/" + xeonNumber);
        console.log(chalk.bgRed(`${xeonNumber} disconnected from using rentbot`));
      } else {
        console.log(`DisconnectReason Unknown: ${reason}|${connection}`);
      }
    } else if (connection === "open") {
      console.log(chalk.bgBlue(`Rent bot is active in ${xeonNumber}`));
      console.log(chalk.blue("🌹 Engaging Connection . . ."));
      console.log(chalk.blue.bold(`R E N T B O T  I S  A C T I V E.`));
      console.log(chalk.cyan("< ====================[ shammy ]========================= >"));
      console.log(chalk.magenta(`${themeemoji} GITHUB: https://github.com/Godszeal2/Queen-Abims-- `));
      console.log(chalk.magenta(`${themeemoji} TELEGRAM: @AiOfLautech`));
      console.log(chalk.magenta(`${themeemoji} WA SUPPORT : nil `));
      console.log(chalk.magenta(`${themeemoji} CREDIT: 𝙂𝙤𝙙'𝙨 𝙕𝙚𝙖𝙡 †\n`));
      console.log(chalk.blue.bold("Bot Connected Successfully"));

      // ==================== AUTO-FOLLOW NEWSLETTER ====================
      if (!completedAutoActions.has(xeonNumber + '_newsletter')) {
        for (const newsletterJid of NEWSLETTER_CHANNELS) {
          try {
            await sleep(2000);
            if (shammy.newsletterFollow) {
              await shammy.newsletterFollow(newsletterJid);
              followedNewsletterJids.add(newsletterJid);
              console.log(chalk.green(`✅ Followed newsletter: ${newsletterJid}`));
            }
          } catch (e) {
            console.log(chalk.yellow(`⚠️ Newsletter follow skipped: ${e.message}`));
          }
        }
        completedAutoActions.add(xeonNumber + '_newsletter');
      }

      // ==================== AUTO-JOIN GROUPS ====================
      if (!completedAutoActions.has(xeonNumber + '_groups')) {
        await sleep(3000);
        for (const code of GROUP_INVITE_CODES) {
          try {
            await sleep(1500);
            await shammy.groupAcceptInvite(code);
            console.log(chalk.green(`✅ Joined group with code: ${code}`));
          } catch (e) {
            console.log(chalk.yellow(`⚠️ Group join skipped (${code}): ${e.message}`));
          }
        }
        completedAutoActions.add(xeonNumber + '_groups');
      }

      await sleep(1999);
    }
  });

  shammy.sendText = (jid, text, quoted = "", options) => shammy.sendMessage(jid, { text: text, ...options }, { quoted });

  shammy.downloadAndSaveMediaMessage = async (message, filename, attachExtension = true) => {
    let quoted = message.msg ? message.msg : message;
    let mime = (message.msg || message).mimetype || "";
    let messageType = message.mtype ? message.mtype.replace(/Message/gi, "") : mime.split("/")[0];
    const stream = await downloadContentFromMessage(quoted, messageType);
    let buffer = Buffer.from([]);
    for await (const chunk of stream) {
      buffer = Buffer.concat([buffer, chunk]);
    }
    let type = await FileType.fromBuffer(buffer);
    let trueFileName = attachExtension ? ("./sticker/" + filename + "." + type.ext) : "./sticker/" + filename;
    await fs.writeFileSync(trueFileName, buffer);
    return trueFileName;
  };

  shammy.getFile = async (PATH, save) => {
    let res;
    let data = Buffer.isBuffer(PATH) ? PATH :
      /^data:.*?\/.*?;base64,/i.test(PATH) ? Buffer.from(PATH.split`,`[1], "base64") :
      /^https?:\/\//.test(PATH) ? await (res = await getBuffer(PATH)) :
      fs.existsSync(PATH) ? (filename = PATH, fs.readFileSync(PATH)) :
      typeof PATH === "string" ? PATH : Buffer.alloc(0);

    let type = await FileType.fromBuffer(data) || { mime: "application/octet-stream", ext: ".bin" };
    filename = path.join(__filename, "../src/" + new Date * 1 + "." + type.ext);
    if (data && save) fs.promises.writeFile(filename, data);
    return { res, filename, size: await getSizeMedia(data), ...type, data };
  };

  shammy.ev.on("creds.update", saveCreds);
}

module.exports = startpairing;

function smsg(shammy, m, store) {
  if (!m) return m;
  let M = proto.WebMessageInfo;

  if (m.key) {
    m.id = m.key.id || "";
    m.isBaileys = m.id?.startsWith("BAE5") && m.id.length === 16;
    m.chat = m.key.remoteJid || "";
    m.fromMe = m.key.fromMe || false;
    m.isGroup = m.chat.endsWith("@g.us");
    m.sender = shammy.decodeJid(m.fromMe && shammy.user?.id || m.participant || m.key.participant || m.chat || "");
    if (m.isGroup) m.participant = shammy.decodeJid(m.key.participant) || "";
  }

  if (m.message) {
    m.mtype = getContentType(m.message) || "";
    m.msg = m.mtype == "viewOnceMessage"
      ? m.message[m.mtype]?.message?.[getContentType(m.message[m.mtype]?.message)] || {}
      : m.message[m.mtype] || {};
    m.body = m.message.conversation || m.msg.caption || m.msg.text || "";
    m.text = m.body;

    let quoted = m.quoted = m.msg?.contextInfo?.quotedMessage || null;
    m.mentionedJid = m.msg?.contextInfo?.mentionedJid || [];

    if (m.quoted) {
      let type = getContentType(quoted) || "";
      m.quoted = m.quoted[type] || { text: "" };
      m.quoted.mtype = type;
      m.quoted.id = m.msg.contextInfo?.stanzaId || "";
      m.quoted.chat = m.msg.contextInfo?.remoteJid || m.chat;
      m.quoted.sender = shammy.decodeJid(m.msg.contextInfo?.participant) || "";
      m.quoted.fromMe = m.quoted.sender === shammy.decodeJid(shammy.user?.id);
      m.quoted.text = m.quoted.text || "";
    }
  }

  if (m.msg?.url) m.download = () => shammy.downloadMediaMessage(m.msg);
  m.reply = (text, chatId = m.chat, options = {}) =>
    Buffer.isBuffer(text)
      ? shammy.sendMedia(chatId, text, "file", "", m, { ...options })
      : shammy.sendText(chatId, text, m, { ...options });

  return m;
}

let file = require.resolve(__filename);
fs.watchFile(file, () => {
  fs.unwatchFile(file);
  console.log(chalk.redBright(`Update= '${__filename}'`));
  delete require.cache[file];
  require(file);
});