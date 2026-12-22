const { EmbedBuilder } = require('discord.js');
const sampQuery = require("samp-query");

// Konfigurasi channel ID (GANTI DENGAN ID CHANNEL DISCORD ANDA)
const CHANNEL_CONFIG = {
    leaderboardTime: '1488677440707362866',
    leaderboardMoney: '1488677720161386580',
    leaderboardAdmin: '1488678093127159940',
    serverStats: '1488682950684835921'
};

let isInitialized = false;

// Fungsi untuk mendapatkan embed server stats
async function getServerStatsEmbed() {
    return new Promise((resolve) => {
        const SERVER_OPTIONS = {
            host: '104.234.180.208',
            port: 7004,
            timeout: 5000
        };
        
        sampQuery(SERVER_OPTIONS, (error, response) => {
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

// Fungsi untuk mendapatkan embed leaderboard time
async function getLeaderboardTimeEmbed(client) {
    const [rows] = await client.db.query(`
        SELECT Char_Name, Char_Hours, Char_Minutes, Char_Seconds 
        FROM player_characters 
        WHERE Char_Name IS NOT NULL AND Char_Name != ''
        ORDER BY (Char_Hours * 3600 + Char_Minutes * 60 + Char_Seconds) DESC 
        LIMIT 10
    `);
    
    if (rows.length === 0) return null;
    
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
    
    return new EmbedBuilder()
        .setAuthor({ name: 'NEXORA ROLEPLAY', iconURL: 'https://imgur.com/a/NydUsBv' })
        .setTitle('⏱️ PLAYTIME LEADERBOARD')
        .setDescription(description)
        .setColor(0xFF6B00)
        .setThumbnail('https://imgur.com/a/NydUsBv')
        .setFooter({ text: 'Top 10 players with highest playtime • NEXORA ROLEPLAY • Auto update every 5 minutes', iconURL: 'https://imgur.com/a/NydUsBv' })
        .setTimestamp();
}

// Fungsi untuk mendapatkan embed leaderboard money
async function getLeaderboardMoneyEmbed(client) {
    const [rows] = await client.db.query(`
        SELECT Char_Name, Char_Money 
        FROM player_characters 
        WHERE Char_Name IS NOT NULL AND Char_Name != '' AND Char_Money > 0
        ORDER BY Char_Money DESC 
        LIMIT 10
    `);
    
    if (rows.length === 0) return null;
    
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
    
    return new EmbedBuilder()
        .setAuthor({ name: 'NEXORA ROLEPLAY', iconURL: 'https://imgur.com/a/NydUsBv' })
        .setTitle('💰 MONEY LEADERBOARD')
        .setDescription(description)
        .setColor(0xFF6B00)
        .setThumbnail('https://imgur.com/a/NydUsBv')
        .setFooter({ text: 'Top 10 players with highest money • NEXORA ROLEPLAY • Auto update every 5 minutes', iconURL: 'https://imgur.com/a/NydUsBv' })
        .setTimestamp();
}

// Fungsi untuk mendapatkan embed leaderboard admin
async function getLeaderboardAdminEmbed(client) {
    const [rows] = await client.db.query(`
        SELECT Char_AdminName, Char_AdminDutyHours, Char_AdminDutyMinutes 
        FROM player_characters 
        WHERE Char_AdminName IS NOT NULL AND Char_AdminName != '' 
        AND (Char_AdminDutyHours > 0 OR Char_AdminDutyMinutes > 0)
        ORDER BY (Char_AdminDutyHours * 60 + Char_AdminDutyMinutes) DESC 
        LIMIT 10
    `);
    
    if (rows.length === 0) return null;
    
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
        if (hours > 0) timeStr = `${hours}h ${minutes}m`;
        else timeStr = `${minutes}m`;
        
        description += `${medal}**${name}** ─ ${timeStr}\n`;
    }
    
    return new EmbedBuilder()
        .setAuthor({ name: 'NEXORA ROLEPLAY', iconURL: 'https://imgur.com/a/NydUsBv' })
        .setTitle('👮 ADMIN DUTY LEADERBOARD')
        .setDescription(description)
        .setColor(0xFF6B00)
        .setThumbnail('https://imgur.com/a/NydUsBv')
        .setFooter({ text: 'Top 10 admins with highest duty time • NEXORA ROLEPLAY • Auto update every 5 minutes', iconURL: 'https://imgur.com/a/NydUsBv' })
        .setTimestamp();
}

// Fungsi untuk mengupdate atau mengirim message
async function updateOrSendMessage(client, channelId, getEmbedFunction, intervalMs, name) {
    try {
        const channel = await client.channels.fetch(channelId);
        if (!channel) {
            console.error(`[${name}] Channel ${channelId} not found`);
            return;
        }
        
        // Cari message terakhir dari bot di channel
        let messageToEdit = null;
        const messages = await channel.messages.fetch({ limit: 10 });
        
        for (const msg of messages.values()) {
            if (msg.author.id === client.user.id && msg.embeds.length > 0) {
                const embedTitle = msg.embeds[0].title;
                if ((name === 'Leaderboard Time' && embedTitle === '⏱️ PLAYTIME LEADERBOARD') ||
                    (name === 'Leaderboard Money' && embedTitle === '💰 MONEY LEADERBOARD') ||
                    (name === 'Leaderboard Admin' && embedTitle === '👮 ADMIN DUTY LEADERBOARD') ||
                    (name === 'Server Stats' && embedTitle === '📡 SERVER STATUS')) {
                    messageToEdit = msg;
                    break;
                }
            }
        }
        
        const embed = await getEmbedFunction(client);
        if (!embed) return;
        
        if (messageToEdit) {
            await messageToEdit.edit({ embeds: [embed] });
            console.log(`[${name}] Updated at ${new Date().toLocaleTimeString()}`);
        } else {
            const sentMsg = await channel.send({ embeds: [embed] });
            console.log(`[${name}] Initial message sent at ${new Date().toLocaleTimeString()}`);
        }
        
    } catch (error) {
        console.error(`[${name}] Error:`, error.message);
    }
}

module.exports = {
    name: 'ready',
    once: true,
    async execute(client) {
        if (isInitialized) return;
        isInitialized = true;
        
        console.log('[AutoUpdate] Starting auto update system...');
        
        // Tunggu 5 detik agar bot siap
        setTimeout(async () => {
            // Leaderboard Time (setiap 5 menit)
            setInterval(() => {
                updateOrSendMessage(client, CHANNEL_CONFIG.leaderboardTime, getLeaderboardTimeEmbed, 5 * 60 * 1000, 'Leaderboard Time');
            }, 5 * 60 * 1000);
            
            // Leaderboard Money (setiap 5 menit)
            setInterval(() => {
                updateOrSendMessage(client, CHANNEL_CONFIG.leaderboardMoney, getLeaderboardMoneyEmbed, 5 * 60 * 1000, 'Leaderboard Money');
            }, 5 * 60 * 1000);
            
            // Leaderboard Admin (setiap 5 menit)
            setInterval(() => {
                updateOrSendMessage(client, CHANNEL_CONFIG.leaderboardAdmin, getLeaderboardAdminEmbed, 5 * 60 * 1000, 'Leaderboard Admin');
            }, 5 * 60 * 1000);
            
            // Server Stats (setiap 1 menit)
            setInterval(() => {
                updateOrSendMessage(client, CHANNEL_CONFIG.serverStats, getServerStatsEmbed, 60 * 1000, 'Server Stats');
            }, 60 * 1000);
            
            // Eksekusi pertama kali
            await updateOrSendMessage(client, CHANNEL_CONFIG.leaderboardTime, getLeaderboardTimeEmbed, 5 * 60 * 1000, 'Leaderboard Time');
            await updateOrSendMessage(client, CHANNEL_CONFIG.leaderboardMoney, getLeaderboardMoneyEmbed, 5 * 60 * 1000, 'Leaderboard Money');
            await updateOrSendMessage(client, CHANNEL_CONFIG.leaderboardAdmin, getLeaderboardAdminEmbed, 5 * 60 * 1000, 'Leaderboard Admin');
            await updateOrSendMessage(client, CHANNEL_CONFIG.serverStats, getServerStatsEmbed, 60 * 1000, 'Server Stats');
            
            console.log('[AutoUpdate] Auto update system started successfully');
        }, 5000);
    }
};