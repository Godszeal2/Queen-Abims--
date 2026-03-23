const fs = require('fs')

global.owner = "2349074488015" //owner number
global.footer = " Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑" //footer section
global.status = false //"self/public" section of the bot
global.prefa = ['','!','.',',','🌹','💦']
global.owner = ['234']
global.xprefix = '.'
global.gambar = "https://jkgzqdubijffqnwcdqvp.supabase.co/storage/v1/object/public/uploads/Godszeal87.png"
global.OWNER_NAME = "@AiOfLautech" //
global.DEVELOPER = ["6868076002"] //
global.BOT_NAME = " Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑"
global.bankowner = "𝙂𝙤𝙙'𝙨 𝙕𝙚𝙖𝙡 †"
global.creatorName = "𝙂𝙤𝙙'𝙨 𝙕𝙚𝙖𝙡 †"
global.ownernumber = '2349074488018'  //creator number
global.location = "Nigeria, Lagos, GRA"
global.prefa = ['','!','.','#','&']
//================DO NOT CHANGE OR YOU'LL GET AN ERROR=============\
global.footer = " Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑" //footer section
global.link = "https://whatsapp.com/channel/0029VaXKAEoKmCPS6Jz7sw0N"
global.autobio = true//auto update bio
global.botName = " Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑"
global.version = "𝙑𝟭"
global.botname = "Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑"
global.author = "𝙂𝙤𝙙'𝙨 𝙕𝙚𝙖𝙡 †"
global.themeemoji = '🍆'
global.wagc = 'https://chat.whatsapp.com/Djbakx80pHU5BmzvUuQUhY'
global.thumbnail = 'https://jkgzqdubijffqnwcdqvp.supabase.co/storage/v1/object/public/uploads/Godszeal47.png'
global.packname = "𝙂𝙤𝙙'𝙨 𝙕𝙚𝙖𝙡 † collections"
global.author = "\n\n\n\n\nCreated by 𝙂𝙤𝙙'𝙨 𝙕𝙚𝙖𝙡 †\ntelegram : @AiOfLautech"
global.creator = "2349074488015@s.whatsapp.net"
global.ownername = `𝙂𝙤𝙙'𝙨 𝙕𝙚𝙖𝙡 †` 
global.onlyowner = `HEY NIGGA wassup 🤗😺, owner, only contact 𝙂𝙤𝙙'𝙨 𝙕𝙚𝙖𝙡 † to be an owner`
  // reply 
global.database = `To be part of  Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑 Data  𝘤𝘰𝘯𝘵𝘢𝘤𝘵 𝙂𝙤𝙙'𝙨 𝙕𝙚𝙖𝙡 †*`
  global.mess = {
wait: "```Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑 in progress 🍆```",
   success: " Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑",
   on: "BOT IS ACTIVE BRO", 
   prem: "FOR PREMIUM USERS ONLY meet ᗴᗰᑭᗴᖇOᖇ, to add, your number to  Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑 database to access premium functions", 
   off: " Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑 is asleep",
   query: {
       text: "Fuck off Dickhead, where is the text",
       link: "I need Link ",
   },
   error: {
       fitur: "Sorry, for the error ,Please chat with the 𝙂𝙤𝙙'𝙨 𝙕𝙚𝙖𝙡 †, so it can be fixed immediately. 😎",
   },
   only: {
       group: "This Feature Can Only Be Used In Groups only",
private: "This Feature Can Only Be Used In Private Chats , stop stressing me",
       owner: "This Feature Can Only Be Used by 𝙂𝙤𝙙'𝙨 𝙕𝙚𝙖𝙡 †, my soothsayer",
       admin: " Sorry, this feature can only be used by Bot Admins",
       badmin: " You Can't Use This Feature Because I am Not yet Group Admin",
       premium: "Premium users only, meet 𝙂𝙤𝙙'𝙨 𝙕𝙚𝙖𝙡 †, he would help",
   }
}

global.hituet = 0
//false=disable and true=enable
global.autoRecording = false //auto recording
global.autoTyping = false //auto typing
global.autorecordtype = false //auto typing + recording
global.autoread = false //auto read messages
global.autobio = true //auto update bio
global.anti92 = true //auto block +92 
global.autoswview = true //auto view status/story


let file = require.resolve(__filename)
require('fs').watchFile(file, () => {
  require('fs').unwatchFile(file)
  console.log('\x1b[0;32m'+__filename+' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})
