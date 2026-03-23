const chalk = require('chalk')
const fs = require('fs')

const H = '═══════════════════════════════════'
const D = '───────────────────────────────────'

global.groupmenu = (prefix, hituet) => {
return `
╔${H}╗
║  🌐  Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑   ⚡ GROUP MENU  ║
╚${H}╝

┌─⟦ 👥 ADMIN & GROUP TOOLS ⟧─────────────
│
│  🔰  ${prefix}promote         » Promote a member
│  🔰  ${prefix}demote          » Demote a member
│  🔰  ${prefix}kick            » Remove a member
│  🔰  ${prefix}add             » Add a member
│  🔰  ${prefix}mute            » Mute the group
│  🔰  ${prefix}unmute          » Unmute the group
│  🔰  ${prefix}tagall          » Tag everyone
│  🔰  ${prefix}tagadmin        » Tag all admins
│  🔰  ${prefix}hidetag         » Hidden tag all
│  🔰  ${prefix}linkgc          » Get group invite link
│  🔰  ${prefix}groupid         » Get group JID
│  🔰  ${prefix}join            » Join a group via link
│  🔰  ${prefix}left            » Leave a group
│  🔰  ${prefix}poll            » Create a poll
│  🔰  ${prefix}antidemote      » Anti-demote protection
│  🔰  ${prefix}antipromote     » Anti-promote protection
│  🔰  ${prefix}antilink        » Anti-link protection
│
├─⟦ 📥 MEDIA & UTILITIES ⟧────────────────
│
│  💠  ${prefix}sticker / s     » Make a sticker
│  💠  ${prefix}img             » Search images
│  💠  ${prefix}brat            » Brat style image
│  💠  ${prefix}remini          » HD enhance photo
│  💠  ${prefix}vv              » View once saver
│  💠  ${prefix}vv2             » Save view once to DM
│  💠  ${prefix}tourl           » Media to URL
│  💠  ${prefix}animedl         » Download anime
│  💠  ${prefix}delete          » Delete bot message
│  💠  ${prefix}jid             » Get JID
│  💠  ${prefix}device          » Check device type
│  💠  ${prefix}gitclone        » Clone a GitHub repo
│  💠  ${prefix}ytsearch        » Search YouTube
│  💠  ${prefix}play            » Play music
│  💠  ${prefix}tiktok          » Download TikTok
│  💠  ${prefix}ban             » Ban a user
│  💠  ${prefix}unban           » Unban a user
│  💠  ${prefix}block           » Block a user
│  💠  ${prefix}unblock         » Unblock a user
│  💠  ${prefix}broadcasttext   » Broadcast text
│  💠  ${prefix}broadcastimage  » Broadcast image
│  💠  ${prefix}broadcastvid    » Broadcast video
│  💠  ${prefix}imdb            » IMDB movie lookup
│  💠  ${prefix}waifu           » Random waifu
│  💠  ${prefix}animesearch     » Search anime
│  💠  ${prefix}tts / say       » Text to speech
│  💠  ${prefix}translate / tr  » Translate text
│  💠  ${prefix}define          » Get word meaning
│  💠  ${prefix}age / birthdate » Age calculator
│  💠  ${prefix}passchecker     » Check password strength
│  💠  ${prefix}format          » Format text
│  💠  ${prefix}autoreact       » Auto reaction
│  💠  ${prefix}analyze         » Analyze media
│  💠  ${prefix}morse           » Morse code
│  💠  ${prefix}genpass         » Generate password
│  💠  ${prefix}pair            » Pair WhatsApp
│  💠  ${prefix}Night-hijack    » Night hijack
│  💠  ${prefix}Rwaifu          » Random waifu
│  💠  ${prefix}Gpt             » Chat with AI (GPT)
│  💠  ${prefix}autorecording   » Toggle auto recording
│  💠  ${prefix}autotyping      » Toggle auto typing
│
└${D}`
}

global.animemenu = (prefix) => {
return `
╔${H}╗
║  🌸  Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑   🎌 ANIME MENU  ║
╚${H}╝

┌─⟦ 🎌 ANIME COMMANDS ⟧───────────────────
│
│  🌸  ${prefix}animeglomp      » Glomp animation
│  🌸  ${prefix}animesearch     » Search anime info
│  🌸  ${prefix}animehappy      » Happy anime gif
│  🌸  ${prefix}animecringe     » Cringe anime gif
│  🌸  ${prefix}animedance      » Dancing anime gif
│  🌸  ${prefix}nwaifu          » New waifu image
│  🌸  ${prefix}animesmug       » Smug anime gif
│  🌸  ${prefix}animehighfive   » High five gif
│  🌸  ${prefix}animekill       » Kill animation
│  🌸  ${prefix}animewink       » Wink animation
│  🌸  ${prefix}animesmile      » Smile animation
│  🌸  ${prefix}animebite       » Bite animation
│  🌸  ${prefix}nsfw            » NSFW content
│  🌸  ${prefix}animepoke       » Poke animation
│  🌸  ${prefix}animelick       » Lick animation
│  🌸  ${prefix}waifu           » Random waifu
│  🌸  ${prefix}animeavatar     » Anime avatar
│  🌸  ${prefix}Rwaifu          » Random waifu
│
└${D}`
}

global.gfxmenu = (prefix) => {
return `
╔${H}╗
║  🎨  Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑   🖌️ GFX MENU   ║
╚${H}╝

┌─⟦ 🖌️ GFX / LOGO MODULES ⟧──────────────
│
│  🎨  ${prefix}gfx1            » Alert Logo
│  🎨  ${prefix}gfx2            » Biden Tweet
│  🎨  ${prefix}gfx3            » Drake Meme
│  🎨  ${prefix}gfx4            » Jail Effect
│  🎨  ${prefix}gfx5            » Wanted Poster
│  🎨  ${prefix}gfx6            » Uncover Effect
│  🎨  ${prefix}gfx7            » Colorify
│  🎨  ${prefix}gfx8            » Rainbow
│
│  💡 Usage: ${prefix}gfx1 Your Text
│  🔓 Access: All Users
│
└${D}`
}

global.ownermenu = (prefix) => {
return `
╔${H}╗
║  👑  Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑   🔐 OWNER MENU  ║
╚${H}╝

┌─⟦ 👑 OWNER ONLY COMMANDS ⟧─────────────
│
│  🔑  ${prefix}addprem         » Add premium user
│  🔑  ${prefix}delprem         » Remove premium user
│  🔑  ${prefix}addowner        » Add a new owner
│  🔑  ${prefix}delowner        » Remove an owner
│  🔑  ${prefix}setbio          » Set bot status/bio
│  🔑  ${prefix}setname         » Set bot display name
│  🔑  ${prefix}setpp           » Set bot profile photo
│  🔑  ${prefix}public          » Enable public mode
│  🔑  ${prefix}private         » Enable private mode
│  🔑  ${prefix}self            » Enable self mode
│  🔑  ${prefix}owner           » Owner card/info
│  🔑  ${prefix}buyscript       » Get bot script info
│  🔑  ${prefix}block           » Block a user
│  🔑  ${prefix}unblock         » Unblock a user
│  🔑  ${prefix}del / delete    » Delete messages
│  🔑  ${prefix}autorecording   » Toggle auto recording
│  🔑  ${prefix}autotyping      » Toggle auto typing
│  🔑  ${prefix}antidemote      » Anti-demote protection
│  🔑  ${prefix}antipromote     » Anti-promote protection
│
└${D}`
}

global.othermenu = (prefix) => {
return `
╔${H}╗
║  🔧  Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑   🌍 OTHER MENU  ║
╚${H}╝

┌─⟦ 🔧 UTILITY COMMANDS ⟧────────────────
│
│  ⚙️   ${prefix}reportbug      » Report a bug
│  ⚙️   ${prefix}device         » Check device info
│  ⚙️   ${prefix}fact           » Random fun fact
│  ⚙️   ${prefix}createlogo     » Create a logo
│  ⚙️   ${prefix}translate / tr » Translate text
│  ⚙️   ${prefix}weather        » Get weather info
│  ⚙️   ${prefix}jid            » Get JID info
│  ⚙️   ${prefix}shorturl       » Shorten a URL
│  ⚙️   ${prefix}vv             » View once saver
│  ⚙️   ${prefix}ban            » Ban a user
│  ⚙️   ${prefix}unban          » Unban a user
│  ⚙️   ${prefix}autoreact      » Auto emoji reaction
│  ⚙️   ${prefix}broadcasttext  » Broadcast a message
│  ⚙️   ${prefix}broadcastimage » Broadcast an image
│  ⚙️   ${prefix}broadcastvid   » Broadcast a video
│
└${D}`
}

global.downloadmenu = (prefix) => {
return `
╔${H}╗
║  📥  Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑  ⬇️ DOWNLOAD MENU ║
╚${H}╝

┌─⟦ 📥 DOWNLOAD COMMANDS ⟧───────────────
│
│  🟣  ${prefix}play            » Play & download music
│  🟣  ${prefix}song            » Download a song
│  🟣  ${prefix}tiktok / tt     » Download TikTok video
│  🟣  ${prefix}twitter         » Download Twitter media
│  🟣  ${prefix}ytmp4           » YouTube video download
│  🟣  ${prefix}ytsearch        » Search YouTube
│  🟣  ${prefix}gitclone        » Clone GitHub repository
│  🟣  ${prefix}hd / remini     » Enhance image to HD
│  🟣  ${prefix}img / Pinterest » Search & save images
│  🟣  ${prefix}animedl         » Download anime content
│  🟣  ${prefix}animeavatar     » Download anime avatar
│  🟣  ${prefix}apk             » Download APK file
│  🟣  ${prefix}imdb            » IMDB movie info
│  🟣  ${prefix}toimg           » Convert to image
│  🟣  ${prefix}tourl           » Upload media to URL
│  🟣  ${prefix}tomh            » Convert to MP3/audio
│  🟣  ${prefix}translate       » Translate any language
│
└${D}`
}

global.stickermenu = (prefix) => {
return `
╔${H}╗
║  🎭  Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑  💞 STICKER MENU  ║
╚${H}╝

┌─⟦ 💞 STICKER / GIF COMMANDS ⟧──────────
│
│  🎀  ${prefix}kill            » Kill sticker
│  🎀  ${prefix}cry             » Cry sticker
│  🎀  ${prefix}hug             » Hug sticker
│  🎀  ${prefix}dance           » Dance sticker
│  🎀  ${prefix}pat             » Pat sticker
│  🎀  ${prefix}bite            » Bite sticker
│  🎀  ${prefix}brat            » Brat image
│  🎀  ${prefix}happy           » Happy sticker
│  🎀  ${prefix}nom             » Nom sticker
│  🎀  ${prefix}slap            » Slap sticker
│  🎀  ${prefix}kiss            » Kiss sticker
│  🎀  ${prefix}blush           » Blush sticker
│  🎀  ${prefix}cuddle          » Cuddle sticker
│  🎀  ${prefix}handhold        » Hand-hold sticker
│  🎀  ${prefix}take / steal    » Take sticker
│  🎀  ${prefix}poke            » Poke sticker
│  🎀  ${prefix}bonk            » Bonk sticker
│  🎀  ${prefix}furbrat         » Furbrat sticker
│  🎀  ${prefix}shiinobu        » Shinobu sticker
│  🎀  ${prefix}highfive        » High five sticker
│
└${D}`
}

global.ephotomenu = (prefix) => {
return `
╔${H}╗
║  🎨  Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑  🖼️ EPHOTO MENU  ║
╚${H}╝

┌─⟦ 🖼️ EPHOTO / DESIGN EFFECTS ⟧─────────
│
│  🌈  ${prefix}pixelglitch     » Pixel glitch effect
│  🌈  ${prefix}lighteffects    » Light effects
│  🌈  ${prefix}deletingtext    » Deleting text effect
│  🌈  ${prefix}neonglitch      » Neon glitch effect
│  🌈  ${prefix}freecreate      » Free creation effect
│  🌈  ${prefix}summerbeach     » Summer beach style
│  🌈  ${prefix}hydrowall       » Hydro wall effect
│  🌈  ${prefix}mluxurygold     » Luxury gold style
│  🌈  ${prefix}papercutstyle   » Paper cut style
│  🌈  ${prefix}galaxystyle     » Galaxy style
│  🌈  ${prefix}cartoonstyle    » Cartoon style
│  🌈  ${prefix}royaltext       » Royal text effect
│  🌈  ${prefix}advancedglow    » Advanced glow effect
│  🌈  ${prefix}typographytext  » Typography text
│  🌈  ${prefix}flag3dtext      » 3D flag text
│  🌈  ${prefix}glowingtext     » Glowing text
│  🌈  ${prefix}blackpinklogo   » BlackPink logo
│  🌈  ${prefix}watercolortext  » Watercolor text
│  🌈  ${prefix}blackpinkstyle  » BlackPink style
│  🌈  ${prefix}effectclouds    » Cloud effect
│  🌈  ${prefix}gradienttext    » Gradient text
│  🌈  ${prefix}flagtext        » Flag text effect
│  🌈  ${prefix}logomakerl      » Logo maker
│  🌈  ${prefix}sandsummer      » Sand summer style
│  🌈  ${prefix}logoneko        » Neko logo
│  🌈  ${prefix}1917style       » 1917 movie style
│  🌈  ${prefix}glitchtext      » Glitch text effect
│  🌈  ${prefix}underwatertext  » Underwater text
│  🌈  ${prefix}animewallpaper  » Anime wallpaper
│  🌈  ${prefix}galaxywallpaper » Galaxy wallpaper
│
└${D}`
}

global.allmenu = (prefix) => {
return `
╔${H}╗
║  ⚡  Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑   📜 ALL MENUS   ║
╚${H}╝

┌─⟦ 🎌 ANIME ⟧────────────────────────────
│  🌸  ${prefix}animeglomp  • ${prefix}animesearch  • ${prefix}animehappy
│  🌸  ${prefix}animecringe • ${prefix}animedance   • ${prefix}nwaifu
│  🌸  ${prefix}animesmug   • ${prefix}animekill    • ${prefix}animewink
│  🌸  ${prefix}animesmile  • ${prefix}animebite    • ${prefix}nsfw
│  🌸  ${prefix}animepoke   • ${prefix}animelick    • ${prefix}waifu
│  🌸  ${prefix}animeavatar • ${prefix}Rwaifu
│
├─⟦ 🎨 GFX LOGOS ⟧───────────────────────
│  🎨  ${prefix}gfx1  » Alert Logo
│  🎨  ${prefix}gfx2  » Biden Tweet
│  🎨  ${prefix}gfx3  » Drake Meme
│  🎨  ${prefix}gfx4  » Jail Effect
│  🎨  ${prefix}gfx5  » Wanted Poster
│  🎨  ${prefix}gfx6  » Uncover
│  🎨  ${prefix}gfx7  » Colorify
│  🎨  ${prefix}gfx8  » Rainbow
│
├─⟦ 👑 OWNER ⟧───────────────────────────
│  🔑  ${prefix}addprem   • ${prefix}delprem  • ${prefix}addowner
│  🔑  ${prefix}setbio    • ${prefix}setname  • ${prefix}setpp
│  🔑  ${prefix}public    • ${prefix}private  • ${prefix}self
│  🔑  ${prefix}block     • ${prefix}unblock  • ${prefix}del
│  🔑  ${prefix}antidemote • ${prefix}antipromote
│
├─⟦ 🔧 OTHER ⟧───────────────────────────
│  ⚙️   ${prefix}reportbug • ${prefix}device   • ${prefix}fact
│  ⚙️   ${prefix}weather   • ${prefix}shorturl • ${prefix}translate
│  ⚙️   ${prefix}ban       • ${prefix}unban    • ${prefix}autoreact
│  ⚙️   ${prefix}broadcasttext • ${prefix}broadcastimage
│
├─⟦ 📥 DOWNLOADS ⟧───────────────────────
│  🟣  ${prefix}play      • ${prefix}song     • ${prefix}tiktok
│  🟣  ${prefix}ytmp4     • ${prefix}ytsearch • ${prefix}gitclone
│  🟣  ${prefix}remini    • ${prefix}img      • ${prefix}animedl
│  🟣  ${prefix}apk       • ${prefix}imdb     • ${prefix}toimg
│  🟣  ${prefix}tourl     • ${prefix}tomh     • ${prefix}twitter
│
├─⟦ 🎭 STICKERS ⟧───────────────────────
│  🎀  ${prefix}kill  • ${prefix}cry   • ${prefix}hug   • ${prefix}dance
│  🎀  ${prefix}pat   • ${prefix}bite  • ${prefix}brat  • ${prefix}happy
│  🎀  ${prefix}nom   • ${prefix}slap  • ${prefix}kiss  • ${prefix}blush
│  🎀  ${prefix}poke  • ${prefix}bonk  • ${prefix}cuddle • ${prefix}highfive
│
├─⟦ 👥 GROUP TOOLS ⟧─────────────────────
│  🔰  ${prefix}promote   • ${prefix}demote   • ${prefix}kick
│  🔰  ${prefix}add       • ${prefix}mute     • ${prefix}unmute
│  🔰  ${prefix}tagall    • ${prefix}tagadmin • ${prefix}hidetag
│  🔰  ${prefix}linkgc    • ${prefix}groupid  • ${prefix}join
│  🔰  ${prefix}poll      • ${prefix}antidemote • ${prefix}left
│
├─⟦ 🖼️ EPHOTO EFFECTS ⟧───────────────────
│  🌈  ${prefix}pixelglitch  • ${prefix}neonglitch  • ${prefix}glowingtext
│  🌈  ${prefix}galaxystyle  • ${prefix}cartoonstyle • ${prefix}royaltext
│  🌈  ${prefix}gradienttext • ${prefix}glitchtext  • ${prefix}flagtext
│  🌈  ${prefix}summerbeach  • ${prefix}hydrowall    • ${prefix}logomakerl
│  🌈  ${prefix}animewallpaper • ${prefix}galaxywallpaper
│
└${D}`
}

global.bugmenu = (prefix) => {
return `
╔${H}╗
║  💢  Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑   🐛 BUG MENU    ║
╚${H}╝

┌─⟦ 🐛 BUG COMMANDS ⟧────────────────────
│
│  🔴  Coming Soon...
│  🔴  Crash tools are in development.
│  🔴  Stay tuned for updates.
│
│  💡 Report bugs via: ${prefix}reportbug
│
└${D}`
}

global.funmenu = (prefix) => {
return `
╔${H}╗
║  🎉  Qᴜᴇᴇɴ ᴀʙɪᴍꜱ 👑   🎮 FUN MENU    ║
╚${H}╝

┌─⟦ 🎮 FUN & GAME COMMANDS ⟧─────────────
│
│  🕹️   ${prefix}tictactoe      » Play Tic Tac Toe
│  🕹️   ${prefix}truth          » Truth or Dare (truth)
│  🕹️   ${prefix}dare           » Truth or Dare (dare)
│
└${D}`
}

global.menuall = (prefix, hituet) => {
return global.allmenu(prefix)
}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
        fs.unwatchFile(file)
        console.log(chalk.redBright(`Update ${__filename}`))
        delete require.cache[file]
        require(file)
})
