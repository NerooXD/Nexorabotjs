const {
	EmbedBuilder,
	ActionRowBuilder,
	ButtonStyle,
	ButtonBuilder
} = require('discord.js');

const { clean } = require("../function/utils");
const sampQuery = require("samp-query");

const escapeRegex = str => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

let leaderboardMessage = null;
let leaderboardChannelId = null;
let updateInterval = null;

let leaderboardMoneyMessage = null;
let leaderboardMoneyChannelId = null;
let updateMoneyInterval = null;
let updateAdminInterval = null;

const MODERATION_CONFIG = {
    bypassRoles: [
        // 'ROLE_ID_ADMIN',
        // 'ROLE_ID_MOD',
    ],
    logChannelId: process.env.MOD_LOG_CHANNEL_ID || null,
    timeoutDuration: 10 * 60 * 1000,
};

const PHISHING_DOMAINS = [
    'discordnitro', 'discord-nitro', 'free-nitro', 'steamgift',
    'steam-gift', 'freegift', 'free-gift', 'giftcard', 'gift-card',
    'csgo-skin', 'csgoskin', 'free-skin', 'freeskin',
    'discordapp.com.', 'discord.com.', 'discordgift',
    'nitro-free', 'nitrofree', 'claimnitro', 'claim-nitro',
    'discords.gift', 'discord.gift', 'discocrd', 'discorcl',
    'dlscord', 'discored', 'steamcommunity.com.', 'stearn',
    'qett.net', 'trk.', 'grabify', 'iplogger', 'yip.su',
    '2no.co', 'lovebird.guru', 'blasze.tk', 'ps3cfw.com',
	'discord.gg/cherry',
];

const URL_REGEX = /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/gi;
const DISCORD_INVITE_REGEX = /discord\.(gg|io|me|li)\/[a-zA-Z0-9-]+/gi;

const NSFW_KEYWORDS = [
    'pornhub', 'xvideos', 'xnxx', 'xhamster', 'redtube', 'youporn',
    'onlyfans', 'fansly', 'nsfw', 'hentai', '18+', 'xxx',
    'bokep', 'bugil', 'telanjang', 'colmek', 'ngentot', '# check my bio 😁'
];

const NSFW_DISCORD_SERVERS = [
    'cherry', 'nsfw', 'bokep', '18plus', 'xxx',
    'hentai', 'lewd', 'adult', 'porn', 'sex',
    'onlyfans', 'fansly', 'sugarbaby', 'bugil',
	'cutestgirls', 'honey-girl',
];

function hasBypassRole(member) {
    if (!member) return false;
    return MODERATION_CONFIG.bypassRoles.some(roleId => member.roles.cache.has(roleId));
}

async function sendModLog(client, type, member, reason, messageContent, channelName) {
    if (!MODERATION_CONFIG.logChannelId) return;
    try {
        const logChannel = await client.channels.fetch(MODERATION_CONFIG.logChannelId);
        if (!logChannel) return;

        const typeConfig = {
            PHISHING: { color: 0xE84040, label: 'PHISHING LINK' },
            NSFW:     { color: 0xE84040, label: 'KONTEN NSFW'   },
        };

        const cfg = typeConfig[type] || { color: 0xE84040, label: type };
        const timestamp = `<t:${Math.floor(Date.now() / 1000)}:F>`;

        const embed = new EmbedBuilder()
            .setAuthor({
                name: 'nexora roleplay — AUTO MODERATION',
                iconURL: 'https://media.discordapp.net/attachments/1491068310324908142/1502639704259039453/nexston.png?ex=6a0071c7&is=69ff2047&hm=63e281a5c793e1088e968883b47e1a8d51a956580999f43f08abe677f251b679&=&format=webp&quality=lossless',
            })
            .setTitle(`[ ${cfg.label} ] — USER DITIMEOUT`)
            .setThumbnail(member.user.displayAvatarURL({ dynamic: true, size: 256 }))
            .setColor(cfg.color)
            .addFields([
                { name: 'USER', value: `${member.user.tag}\n\`ID: ${member.user.id}\``, inline: true },
                { name: 'CHANNEL', value: `#${channelName}`, inline: true },
                { name: 'WAKTU', value: timestamp, inline: true },
                { name: 'ALASAN', value: `\`\`\`${reason}\`\`\``, inline: false },
                { name: 'ISI PESAN', value: `\`\`\`${messageContent.slice(0, 900)}\`\`\``, inline: false },
                { name: 'DURASI TIMEOUT',  value: '`10 Menit`', inline: true },
                { name: 'STATUS', value: '`Pesan Dihapus & User Ditimeout`', inline: true },
            ])
            .setFooter({
                text: 'NEXORA ROLEPLAY • Auto Moderation System',
                iconURL: 'https://media.discordapp.net/attachments/1491068310324908142/1502639704259039453/nexston.png?ex=6a0071c7&is=69ff2047&hm=63e281a5c793e1088e968883b47e1a8d51a956580999f43f08abe677f251b679&=&format=webp&quality=lossless',
            })
            .setTimestamp();

        await logChannel.send({ embeds: [embed] });
    } catch (e) {
        console.error('[AutoMod] Gagal kirim log:', e.message);
    }
}

async function handleAutoModeration(message) {
    if (!message.guild) return false;
    if (message.author.bot) return false;

    const member = message.member || await message.guild.members.fetch(message.author.id).catch(() => null);
    if (!member) return false;
    if (hasBypassRole(member)) return false;

    const content = message.content.toLowerCase();
    const client = message.client;
    const channelName = message.channel.name || 'unknown';

    // ---- CEK PHISHING LINK ----
    const urls = message.content.match(URL_REGEX) || [];
    for (const url of urls) {
        if (PHISHING_DOMAINS.some(domain => url.toLowerCase().includes(domain))) {
            try {
                await message.delete();
                await member.timeout(MODERATION_CONFIG.timeoutDuration, 'Mengirim link phishing');

                const warn = await message.channel.send({
                    embeds: [new EmbedBuilder()
                        .setAuthor({ name: 'nexora roleplay — AUTO MODERATION', iconURL: 'https://imgur.com/a/NydUsBv' })
                        .setTitle('PHISHING LINK TERDETEKSI')
                        .setDescription(`${message.author} pesan anda telah dihapus dan akun anda ditimeout selama **10 menit**.\n\nMengirim link berbahaya tidak diperbolehkan di server ini.`)
                        .setColor(0xE84040)
                        .setFooter({ text: 'NEXORA ROLEPLAY • Auto Moderation System', iconURL: 'https://imgur.com/a/NydUsBv' })
                        .setTimestamp()
                    ]
                });
                setTimeout(() => warn.delete().catch(() => {}), 12000);
                await sendModLog(client, 'PHISHING', member, 'Mengirim link phishing / berbahaya', message.content, channelName);
                return true;
            } catch (e) {
                console.error('[AutoMod] Gagal handle phishing:', e.message);
            }
        }
    }
	const inviteMatches = message.content.match(DISCORD_INVITE_REGEX) || [];
	for (const invite of inviteMatches) {
		const inviteLower = invite.toLowerCase();
		const isNSFWInvite = NSFW_DISCORD_SERVERS.some(keyword => inviteLower.includes(keyword));

		if (isNSFWInvite) {
			try {
				await message.delete();
				await member.timeout(MODERATION_CONFIG.timeoutDuration, 'Mengirim invite server NSFW');

				const warn = await message.channel.send({
					embeds: [new EmbedBuilder()
						.setAuthor({ name: 'nexora roleplay — AUTO MODERATION', iconURL: 'https://imgur.com/a/NydUsBv' })
						.setTitle('INVITE SERVER NSFW TERDETEKSI')
						.setDescription(`${message.author} pesan anda telah dihapus dan akun anda ditimeout selama **10 menit**.\n\nMengirim invite server NSFW tidak diperbolehkan.`)
						.setColor(0xE84040)
						.setFooter({ text: 'NEXORA ROLEPLAY • Auto Moderation System', iconURL: 'https://imgur.com/a/NydUsBv' })
						.setTimestamp()
					]
				});
				setTimeout(() => warn.delete().catch(() => {}), 12000);
				await sendModLog(client, 'NSFW', member, 'Mengirim invite server NSFW', message.content, channelName);
				return true;
			} catch (e) {
				console.error('[AutoMod] Gagal handle NSFW invite:', e.message);
			}
		}
	}
    // ---- CEK KONTEN NSFW ----
    if (NSFW_KEYWORDS.some(keyword => content.includes(keyword))) {
        try {
            await message.delete();
            await member.timeout(MODERATION_CONFIG.timeoutDuration, 'Mengirim konten NSFW');

            const warn = await message.channel.send({
                embeds: [new EmbedBuilder()
                    .setAuthor({ name: 'nexora roleplay — AUTO MODERATION', iconURL: 'https://imgur.com/a/NydUsBv' })
                    .setTitle('KONTEN NSFW TERDETEKSI')
                    .setDescription(`${message.author} pesan anda telah dihapus dan akun anda ditimeout selama **10 menit**.\n\nKonten NSFW atau 18+ tidak diperbolehkan di server ini.`)
                    .setColor(0xE84040)
                    .setFooter({ text: 'NEXORA ROLEPLAY • Auto Moderation System', iconURL: 'https://imgur.com/a/NydUsBv' })
                    .setTimestamp()
                ]
            });
            setTimeout(() => warn.delete().catch(() => {}), 12000);
            await sendModLog(client, 'NSFW', member, 'Mengirim konten NSFW / 18+', message.content, channelName);
            return true;
        } catch (e) {
            console.error('[AutoMod] Gagal handle NSFW:', e.message);
        }
    }

    return false;
}

// Konfigurasi server GTA
const SERVER_OPTIONS = {
	host: '104.234.180.208',
    port: 7004,
	timeout: 1000
};

// Fungsi untuk mendapatkan embed server stats
async function getServerStatsEmbed() {
    return new Promise((resolve) => {
        const SERVER_OPTIONS = {
            host: '104.234.180.208',
            port: 7004,
            timeout: 5000
        };
        
        sampQuery(SERVER_OPTIONS, (error, response) => {
            // Jika error atau tidak ada response, server offline
            if (error || !response) {
                const embed = new EmbedBuilder()
                    .setAuthor({ name: 'NEXORA ROLEPLAY', iconURL: 'https://imgur.com/a/NydUsBv' })
                    .setTitle('📡 SERVER STATUS')
                    .setDescription('```\nSERVER INFO\n- Status : 🔴 OFFLINE\n\nServer is currently offline or unreachable\n```')
                    .setColor(0xFF6B00)
                    .setThumbnail('https://imgur.com/a/NydUsBv')
                    .setFooter({ text: 'NEXORA ROLEPLAY • Auto update every 1 minute', iconURL: 'https://imgur.com/a/NydUsBv' })
                    .setTimestamp();
                return resolve(embed);
            }
            
            const playerCount = response.players.length;
            const maxPlayers = response.maxplayers;
            const hostname = response.hostname || 'NEXORA ROLEPLAY';
            const gamemode = response.gamemode || 'N:RP V0.1.5';
            const mapname = response.mapname || 'Indonesia';
            const players = response.players.slice(0, 5);
            
            // Status berdasarkan koneksi dan jumlah player
            const status = playerCount > 0 ? '🟢 ONLINE' : '🟡 ONLINE (Empty)';
            
            let playerList = '';
            if (players.length === 0) {
                playerList = '- No players online';
            } else {
                for (let i = 0; i < players.length; i++) {
                    const p = players[i];
                    const score = p.score || 0;
                    playerList += `- ${p.name} (Score: ${score})\n`;
                }
            }
            
            const statsText = 
`SERVER INFO
- Name     : ${hostname}
- Gamemode : ${gamemode}
- Map      : ${mapname}
- IP       : 104.234.180.208:7004

PLAYER INFO
- Status   : ${status}
- Players  : ${playerCount}/${maxPlayers} online

ONLINE PLAYERS (Top 5)
${playerList}`;
            
            const embed = new EmbedBuilder()
                .setAuthor({ name: 'NEXORA ROLEPLAY', iconURL: 'https://imgur.com/a/NydUsBv' })
                .setTitle('📡 SERVER STATUS')
                .setDescription(`\`\`\`\n${statsText}\n\`\`\``)
                .setColor(0xFF6B00)
                .setThumbnail('https://imgur.com/a/NydUsBv')
                .setFooter({ text: 'NEXORA ROLEPLAY • Auto update every 1 minute', iconURL: 'https://imgur.com/a/NydUsBv' })
                .setTimestamp();
            
            resolve(embed);
        });
    });
}

function startAutoUpdate(client) {
    if (updateInterval) return;
    
    console.log('[Leaderboard Time] Auto update started (every 5 minutes)');
    
    updateInterval = setInterval(async () => {
        try {
            if (!leaderboardMessage) {
                clearInterval(updateInterval);
                updateInterval = null;
                return;
            }
            
            const channel = await client.channels.fetch(leaderboardChannelId);
            if (!channel) {
                clearInterval(updateInterval);
                updateInterval = null;
                leaderboardMessage = null;
                return;
            }
            
            const msg = await channel.messages.fetch(leaderboardMessage.id).catch(() => null);
            if (!msg) {
                clearInterval(updateInterval);
                updateInterval = null;
                leaderboardMessage = null;
                return;
            }
            
            const [rows] = await client.db.query(`
                SELECT Char_Name, Char_Hours, Char_Minutes, Char_Seconds 
                FROM player_characters 
                WHERE Char_Name IS NOT NULL AND Char_Name != ''
                ORDER BY (Char_Hours * 3600 + Char_Minutes * 60 + Char_Seconds) DESC 
                LIMIT 10
            `);
            
            if (rows.length === 0) return;
            
            let description = '';
            for (let i = 0; i < rows.length; i++) {
                const player = rows[i];
                const rank = i + 1;
                
                let medal = '';
                if (rank === 1) medal = '🥇 ';
                else if (rank === 2) medal = '🥈 ';
                else if (rank === 3) medal = '🥉 ';
                else medal = `${rank}. `;
                
                let name = player.Char_Name || 'Unknown';
                if (name.length > 20) name = name.substring(0, 18) + '...';
                
                const totalHours = player.Char_Hours;
                const totalMinutes = player.Char_Minutes;
                const totalDays = Math.floor(totalHours / 24);
                const remainingHours = totalHours % 24;
                
                let timeStr = '';
                if (totalDays > 0) {
                    timeStr = `${totalDays}d ${remainingHours}h ${totalMinutes}m`;
                } else if (totalHours > 0) {
                    timeStr = `${totalHours}h ${totalMinutes}m`;
                } else {
                    timeStr = `${totalMinutes}m`;
                }
                
                description += `${medal}**${name}** ─ ${timeStr}\n`;
            }
            
            const embed = new EmbedBuilder()
                .setAuthor({ name: 'NEXORA ROLEPLAY', iconURL: 'https://imgur.com/a/NydUsBv' })
                .setTitle('⏱️ PLAYTIME LEADERBOARD')
                .setDescription(description)
                .setColor(0xFF6B00)
                .setThumbnail('https://imgur.com/a/NydUsBv')
                .setFooter({ text: 'Top 10 players with highest playtime • NEXORA ROLEPLAY • Auto update every 5 minutes', iconURL: 'https://imgur.com/a/NydUsBv' })
                .setTimestamp();
            
            await msg.edit({ embeds: [embed] });
            console.log(`[Leaderboard Time] Updated at ${new Date().toLocaleTimeString()}`);
            
        } catch (error) {
            console.error('[Leaderboard Time] Update error:', error.message);
        }
    }, 5 * 60 * 1000);
}

function startAutoUpdateMoney(client) {
    if (updateMoneyInterval) return;
    
    console.log('[Leaderboard Money] Auto update started (every 5 minutes)');
    
    updateMoneyInterval = setInterval(async () => {
        try {
            if (!leaderboardMoneyMessage) {
                clearInterval(updateMoneyInterval);
                updateMoneyInterval = null;
                return;
            }
            
            const channel = await client.channels.fetch(leaderboardMoneyChannelId);
            if (!channel) {
                clearInterval(updateMoneyInterval);
                updateMoneyInterval = null;
                leaderboardMoneyMessage = null;
                return;
            }
            
            const msg = await channel.messages.fetch(leaderboardMoneyMessage.id).catch(() => null);
            if (!msg) {
                clearInterval(updateMoneyInterval);
                updateMoneyInterval = null;
                leaderboardMoneyMessage = null;
                return;
            }
            
            const [rows] = await client.db.query(`
                SELECT Char_Name, Char_Money 
                FROM player_characters 
                WHERE Char_Name IS NOT NULL AND Char_Name != '' AND Char_Money > 0
                ORDER BY Char_Money DESC 
                LIMIT 10
            `);
            
            if (rows.length === 0) return;
            
            let description = '';
            for (let i = 0; i < rows.length; i++) {
                const player = rows[i];
                const rank = i + 1;
                
                let medal = '';
                if (rank === 1) medal = '🥇 ';
                else if (rank === 2) medal = '🥈 ';
                else if (rank === 3) medal = '🥉 ';
                else medal = `${rank}. `;
                
                let name = player.Char_Name || 'Unknown';
                if (name.length > 20) name = name.substring(0, 18) + '...';
                
                const money = parseInt(player.Char_Money).toLocaleString('id-ID');
                
                description += `${medal}**${name}** ─ Rp ${money}\n`;
            }
            
            const embed = new EmbedBuilder()
                .setAuthor({ name: 'NEXORA ROLEPLAY', iconURL: 'https://imgur.com/a/NydUsBv' })
                .setTitle('💰 MONEY LEADERBOARD')
                .setDescription(description)
                .setColor(0xFF6B00)
                .setThumbnail('https://imgur.com/a/NydUsBv')
                .setFooter({ text: 'Top 10 players with highest money • NEXORA ROLEPLAY • Auto update every 5 minutes', iconURL: 'https://imgur.com/a/NydUsBv' })
                .setTimestamp();
            
            await msg.edit({ embeds: [embed] });
            console.log(`[Leaderboard Money] Updated at ${new Date().toLocaleTimeString()}`);
            
        } catch (error) {
            console.error('[Leaderboard Money] Update error:', error.message);
        }
    }, 5 * 60 * 1000);
}

function startAutoUpdateAdmin(client) {
    if (updateAdminInterval) return;
    
    console.log('[Leaderboard Admin] Auto update started (every 5 minutes)');
    
    updateAdminInterval = setInterval(async () => {
        try {
            if (!leaderboardAdminMessage) {
                clearInterval(updateAdminInterval);
                updateAdminInterval = null;
                return;
            }
            
            const channel = await client.channels.fetch(leaderboardAdminChannelId);
            if (!channel) {
                clearInterval(updateAdminInterval);
                updateAdminInterval = null;
                leaderboardAdminMessage = null;
                return;
            }
            
            const msg = await channel.messages.fetch(leaderboardAdminMessage.id).catch(() => null);
            if (!msg) {
                clearInterval(updateAdminInterval);
                updateAdminInterval = null;
                leaderboardAdminMessage = null;
                return;
            }
            
            const [rows] = await client.db.query(`
                SELECT Char_AdminName, Char_AdminDutyHours, Char_AdminDutyMinutes 
                FROM player_characters 
                WHERE Char_AdminName IS NOT NULL AND Char_AdminName != '' 
                AND (Char_AdminDutyHours > 0 OR Char_AdminDutyMinutes > 0)
                ORDER BY (Char_AdminDutyHours * 60 + Char_AdminDutyMinutes) DESC 
                LIMIT 10
            `);
            
            if (rows.length === 0) return;
            
            let description = '';
            for (let i = 0; i < rows.length; i++) {
                const player = rows[i];
                const rank = i + 1;
                
                let medal = '';
                if (rank === 1) medal = '🥇 ';
                else if (rank === 2) medal = '🥈 ';
                else if (rank === 3) medal = '🥉 ';
                else medal = `${rank}. `;
                
                let name = player.Char_AdminName || 'Unknown';
                if (name.length > 20) name = name.substring(0, 18) + '...';
                
                const hours = player.Char_AdminDutyHours || 0;
                const minutes = player.Char_AdminDutyMinutes || 0;
                
                let timeStr = '';
                if (hours > 0) {
                    timeStr = `${hours}h ${minutes}m`;
                } else {
                    timeStr = `${minutes}m`;
                }
                
                description += `${medal}**${name}** ─ ${timeStr}\n`;
            }
            
            const embed = new EmbedBuilder()
                .setAuthor({ name: 'NEXORA ROLEPLAY', iconURL: 'https://imgur.com/a/NydUsBv' })
                .setTitle('👮 ADMIN DUTY LEADERBOARD')
                .setDescription(description)
                .setColor(0xFF6B00)
                .setThumbnail('https://imgur.com/a/NydUsBv')
                .setFooter({ text: 'Top 10 admins with highest duty time • NEXORA ROLEPLAY • Auto update every 5 minutes', iconURL: 'https://imgur.com/a/NydUsBv' })
                .setTimestamp();
            
            await msg.edit({ embeds: [embed] });
            console.log(`[Leaderboard Admin] Updated at ${new Date().toLocaleTimeString()}`);
            
        } catch (error) {
            console.error('[Leaderboard Admin] Update error:', error.message);
        }
    }, 5 * 60 * 1000);
}

module.exports = {
	name: 'messageCreate',
	description: 'Untuk mendeteksi text yang ditulis',
	async execute(message) {
		const cmdxe = message.content.toLowerCase();

		if (message.author.bot) return;

		const blocked = await handleAutoModeration(message);
		if (blocked) return;

		// --- Cek IP ---
		if (cmdxe.includes(' ip ') || cmdxe.includes('ipnya') || cmdxe.includes('address') || cmdxe === 'ip') {
			message.channel.send('nih IP nya 104.234.180.208:7004');
		}

		// --- Fitur player tanpa prefix ---
		if (cmdxe === "player") {
			sampQuery(SERVER_OPTIONS, (error, response) => {
				if (error) {
					console.error(error);
					return message.reply('⚠️ Gagal mengambil data dari server.');
				}
				message.reply(`Saat ini ada **${response.players.length}/250.** players online`);
			});
		}

		// --- Eval khusus Owner ---
		if (message.content.startsWith(">") && message.author.id == process.env.OWNER) {
			const args = message.content.slice(1).trim().split(/ +/);
			const code = args.join(" ");
			try {
				const evaled = eval(code);
				const cleaned = await clean(message.client, evaled);
				message.channel.send(`\`\`\`js\n${cleaned}\n\`\`\``);
			} catch (err) {
				message.channel.send(`\`ERROR\` \`\`\`xl\n${err}\n${code}\`\`\``);
			}
		}

		// --- Prefix command untuk Owner ---
		const prefix = "a!";
		const prefixRegex = new RegExp(`^(<@!?${message.client.user.id}>|${escapeRegex(prefix)})\\s*`);
		if (!prefixRegex.test(message.content)) return;

		const [, matchedPrefix] = message.content.match(prefixRegex);
		const args = message.content.slice(matchedPrefix.length).trim().split(/ +/);
		const command = args.shift().toLowerCase();

		if (message.author.id != process.env.OWNER) return;

		// --- initucp embed ---
		if (command === 'initucp') {
			const embed = new EmbedBuilder()
				.setTitle("NEXORA ROLEPLAY | Pembuatan Account")
				.setDescription("Channel ini merupakan tempat dimana anda dapat mengatur akun UCP anda sendiri. Terdapat beberapa hal yang harus anda ketahui, diantaranya:")
				.setColor("#1bff00")
				.addFields([
					{ "name": '\u2006', "value": '\u2006' },
					{ "name": `__🧾Buat UCP__`, "value": `> Jika anda belum pernah mengbuat UCP, silakan ambil dan buat UCP anda.` },
					{ "name": '\u2006', "value": '\u2006' },
					{ "name": `__📍Cek UCP__`, "value": `> Kamu dapat melihat status karcismu apakah sudah terverifikasi ataukah belum, anda juga dapat melihat informasi kode verifikasi melalui ini jikalau anda belum menerima DM dari BOT sebelumnya.` },
					{ "name": '\u2006', "value": '\u2006' },
					{ "name": `__❓Reset Password__`, "value": `> Sesuai dengan namanya, tombol ini merupakan tempat apabila anda lupa kata sandi atau ingin mengganti kata sandi.` },
					{ "name": '\u2006', "value": '\u2006' },
					{ "name": `__♻️Refund Role__`, "value": `> Apabila anda sudah pernah mendaftarkan UCP sebelumnya lalu anda keluar dari discord kami maka anda dapat mengambil kembali role dengan tombol ini.` }
				])
				.setTimestamp();

			const row = new ActionRowBuilder()
				.addComponents([
					new ButtonBuilder().setLabel("Buat UCP").setCustomId("RegisterBTN").setStyle(ButtonStyle.Success).setEmoji("🧾"),
					new ButtonBuilder().setCustomId("ReverifBTN").setLabel("Cek UCP").setStyle(ButtonStyle.Primary).setEmoji("📍"),
					new ButtonBuilder().setCustomId("ChangePWBTN").setLabel("Reset Password").setStyle(ButtonStyle.Danger).setEmoji("❓"),
					new ButtonBuilder().setCustomId("ReAssignBTN").setLabel("Refund Role").setStyle(ButtonStyle.Secondary).setEmoji("♻️")
				]);

			message.channel.send({ embeds: [embed], components: [row] });
		}

		// --- Eval dengan prefix ---
		else if (command === "eval") {
			const code = args.join(" ");
			try {
				const evaled = eval(code);
				const cleaned = await clean(evaled);
				message.channel.send(`\`\`\`js\n${cleaned}\n\`\`\``);
			} catch (err) {
				message.channel.send(`\`ERROR\` \`\`\`xl\n${err}\n${code}\`\`\``);
			}
		}

		// --- Leaderboard Time ---
		else if (command === 'leaderboardtime') {
			if (!message.client.db) {
				return message.reply('Database connection is not available.');
			}
			
			try {
				const [rows] = await message.client.db.query(`
					SELECT Char_Name, Char_Hours, Char_Minutes, Char_Seconds 
					FROM player_characters 
					WHERE Char_Name IS NOT NULL AND Char_Name != ''
					ORDER BY (Char_Hours * 3600 + Char_Minutes * 60 + Char_Seconds) DESC 
					LIMIT 10
				`);

				if (rows.length === 0) {
					return message.reply('No player data found.');
				}

				let description = '';
				for (let i = 0; i < rows.length; i++) {
					const player = rows[i];
					const rank = i + 1;
					
					let medal = '';
					if (rank === 1) medal = '🥇 ';
					else if (rank === 2) medal = '🥈 ';
					else if (rank === 3) medal = '🥉 ';
					else medal = `${rank}. `;
					
					let name = player.Char_Name || 'Unknown';
					if (name.length > 20) name = name.substring(0, 18) + '...';
					
					const totalHours = player.Char_Hours;
					const totalMinutes = player.Char_Minutes;
					const totalDays = Math.floor(totalHours / 24);
					const remainingHours = totalHours % 24;
					
					let timeStr = '';
					if (totalDays > 0) timeStr = `${totalDays}d ${remainingHours}h ${totalMinutes}m`;
					else if (totalHours > 0) timeStr = `${totalHours}h ${totalMinutes}m`;
					else timeStr = `${totalMinutes}m`;
					
					description += `${medal}**${name}** ─ ${timeStr}\n`;
				}
				
				const embed = new EmbedBuilder()
					.setAuthor({ name: 'NEXORA ROLEPLAY', iconURL: 'https://imgur.com/a/NydUsBv' })
					.setTitle('⏱️ PLAYTIME LEADERBOARD')
					.setDescription(description)
					.setColor(0xFF6B00)
					.setThumbnail('https://imgur.com/a/NydUsBv')
					.setFooter({ text: 'Top 10 players with highest playtime • NEXORA ROLEPLAY • Auto update every 5 minutes', iconURL: 'https://imgur.com/a/NydUsBv' })
					.setTimestamp();
				
				const sentMsg = await message.channel.send({ embeds: [embed] });
				
				leaderboardMessage = sentMsg;
				leaderboardChannelId = message.channel.id;
				
				startAutoUpdate(message.client);
				console.log('[Leaderboard Time] Started');
				
			} catch (error) {
				console.error('[Leaderboard Time] Error:', error.message);
				message.reply('An error occurred while fetching leaderboard data.');
			}
		}

		// --- Leaderboard Money ---
		else if (command === 'leaderboardmoney') {
			if (!message.client.db) {
				return message.reply('Database connection is not available.');
			}
			
			try {
				const [rows] = await message.client.db.query(`
					SELECT Char_Name, Char_Money 
					FROM player_characters 
					WHERE Char_Name IS NOT NULL AND Char_Name != '' AND Char_Money > 0
					ORDER BY Char_Money DESC 
					LIMIT 10
				`);

				if (rows.length === 0) {
					return message.reply('No player data found.');
				}

				let description = '';
				for (let i = 0; i < rows.length; i++) {
					const player = rows[i];
					const rank = i + 1;
					
					let medal = '';
					if (rank === 1) medal = '🥇 ';
					else if (rank === 2) medal = '🥈 ';
					else if (rank === 3) medal = '🥉 ';
					else medal = `${rank}. `;
					
					let name = player.Char_Name || 'Unknown';
					if (name.length > 20) name = name.substring(0, 18) + '...';
					
					const money = parseInt(player.Char_Money).toLocaleString('id-ID');
					
					description += `${medal}**${name}** ─ Rp ${money}\n`;
				}
				
				const embed = new EmbedBuilder()
					.setAuthor({ name: 'NEXORA ROLEPLAY', iconURL: 'https://imgur.com/a/NydUsBv' })
					.setTitle('💰 MONEY LEADERBOARD')
					.setDescription(description)
					.setColor(0xFF6B00)
					.setThumbnail('https://imgur.com/a/NydUsBv')
					.setFooter({ text: 'Top 10 players with highest money • NEXORA ROLEPLAY • Auto update every 5 minutes', iconURL: 'https://imgur.com/a/NydUsBv' })
					.setTimestamp();
				
				const sentMsg = await message.channel.send({ embeds: [embed] });
				
				leaderboardMoneyMessage = sentMsg;
				leaderboardMoneyChannelId = message.channel.id;
				
				startAutoUpdateMoney(message.client);
				console.log('[Leaderboard Money] Started');
				
			} catch (error) {
				console.error('[Leaderboard Money] Error:', error.message);
				message.reply('An error occurred while fetching leaderboard data.');
			}
		}
		// --- Leaderboard Admin Duty ---
		else if (command === 'leaderboardadmin') {
			if (!message.client.db) {
				return message.reply('Database connection is not available.');
			}
			
			try {
				const [rows] = await message.client.db.query(`
					SELECT Char_AdminName, Char_AdminDutyHours, Char_AdminDutyMinutes 
					FROM player_characters 
					WHERE Char_AdminName IS NOT NULL AND Char_AdminName != '' 
					AND (Char_AdminDutyHours > 0 OR Char_AdminDutyMinutes > 0)
					ORDER BY (Char_AdminDutyHours * 60 + Char_AdminDutyMinutes) DESC 
					LIMIT 10
				`);

				if (rows.length === 0) {
					return message.reply('No admin duty data found.');
				}

				let description = '';
				for (let i = 0; i < rows.length; i++) {
					const player = rows[i];
					const rank = i + 1;
					
					let medal = '';
					if (rank === 1) medal = '🥇 ';
					else if (rank === 2) medal = '🥈 ';
					else if (rank === 3) medal = '🥉 ';
					else medal = `${rank}. `;
					
					let name = player.Char_AdminName || 'Unknown';
					if (name.length > 20) name = name.substring(0, 18) + '...';
					
					const hours = player.Char_AdminDutyHours || 0;
					const minutes = player.Char_AdminDutyMinutes || 0;
					
					let timeStr = '';
					if (hours > 0) {
						timeStr = `${hours}h ${minutes}m`;
					} else {
						timeStr = `${minutes}m`;
					}
					
					description += `${medal}**${name}** ─ ${timeStr}\n`;
				}
				
				const embed = new EmbedBuilder()
					.setAuthor({ name: 'NEXORA ROLEPLAY', iconURL: 'https://imgur.com/a/NydUsBv' })
					.setTitle('👮 ADMIN DUTY LEADERBOARD')
					.setDescription(description)
					.setColor(0xFF6B00)
					.setThumbnail('https://imgur.com/a/NydUsBv')
					.setFooter({ text: 'Top 10 admins with highest duty time • NEXORA ROLEPLAY • Auto update every 5 minutes', iconURL: 'https://imgur.com/a/NydUsBv' })
					.setTimestamp();
				
				const sentMsg = await message.channel.send({ embeds: [embed] });
				
				leaderboardAdminMessage = sentMsg;
				leaderboardAdminChannelId = message.channel.id;
				
				startAutoUpdateAdmin(message.client);
				console.log('[Leaderboard Admin] Started');
				
			} catch (error) {
				console.error('[Leaderboard Admin] Error:', error.message);
				message.reply('An error occurred while fetching leaderboard data.');
			}
		}
		// --- Server Stats ---
		else if (command === 'serverstats') {
			console.log(`[ServerStats] Command executed by ${message.author.tag}`);
			
			const embed = await getServerStatsEmbed();
			const sentMsg = await message.channel.send({ embeds: [embed] });
			
			// Auto update setiap 1 menit
			let updateCount = 0;
			const interval = setInterval(async () => {
				try {
					updateCount++;
					const updatedEmbed = await getServerStatsEmbed();
					await sentMsg.edit({ embeds: [updatedEmbed] });
					console.log(`[ServerStats] Updated #${updateCount} at ${new Date().toLocaleTimeString()}`);
				} catch (error) {
					console.error(`[ServerStats] Update error:`, error.message);
					clearInterval(interval);
				}
			}, 60 * 1000);
			
			// Stop auto update setelah 30 menit (30 kali update)
			setTimeout(() => {
				clearInterval(interval);
				console.log(`[ServerStats] Auto update stopped after 30 minutes (${updateCount} updates)`);
			}, 30 * 60 * 1000);
		}
	}
};