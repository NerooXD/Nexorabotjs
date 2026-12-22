const { EmbedBuilder } = require('discord.js');
const sampQuery = require('samp-query');

module.exports = {
    data: {
        name: 'serverstats',
        description: 'Menampilkan status server GTA SA-MP'
    },
    async execute(interaction) {
        await interaction.deferReply();
        
        const embed = await getServerStatsEmbed();
        const sentMsg = await interaction.editReply({ embeds: [embed] });
        
        // Auto update setiap 1 menit
        let interval = setInterval(async () => {
            try {
                const updatedEmbed = await getServerStatsEmbed();
                await sentMsg.edit({ embeds: [updatedEmbed] });
                console.log(`[ServerStats] Updated at ${new Date().toLocaleTimeString()}`);
            } catch (error) {
                console.error(`[ServerStats] Update error:`, error.message);
                clearInterval(interval);
            }
        }, 60 * 1000); // 1 menit
        
        // Stop interval setelah 30 menit (opsional)
        setTimeout(() => {
            clearInterval(interval);
            console.log(`[ServerStats] Auto update stopped after 30 minutes`);
        }, 30 * 60 * 1000);
    }
};

async function getServerStatsEmbed() {
    return new Promise((resolve) => {
        const SERVER_OPTIONS = {
            host: '104.234.180.208',
            port: 7004,
            timeout: 5000
        };
        
        sampQuery(SERVER_OPTIONS, (error, response) => {
            if (error) {
                const embed = new EmbedBuilder()
                    .setAuthor({ name: 'NEXORA ROLEPLAY', iconURL: 'https://imgur.com/a/NydUsBv' })
                    .setTitle('📡 SERVER STATUS')
                    .setDescription('```\n⚠️ Server is currently offline or unreachable\n```')
                    .setColor(0xFF6B00)
                    .setThumbnail('https://imgur.com/a/NydUsBv')
                    .setFooter({ text: 'NEXORA ROLEPLAY • Auto update every 1 minute', iconURL: 'https://imgur.com/a/NydUsBv' })
                    .setTimestamp();
                return resolve(embed);
            }
            
            const playerCount = response.players.length;
            const maxPlayers = response.maxplayers;
            const hostname = response.hostname || 'NEXORA ROLEPLAY';
            const gamemode = response.gamemode || 'Roleplay';
            const mapname = response.mapname || 'San Andreas';
            const players = response.players.slice(0, 5); // Ambil 5 player pertama
            
            // Status server
            const status = playerCount > 0 ? '🟢 ONLINE' : '🟡 ONLINE (Empty)';
            
            // List players
            let playerList = '';
            if (players.length === 0) {
                playerList = '  No players online';
            } else {
                for (let i = 0; i < players.length; i++) {
                    const p = players[i];
                    const score = p.score || 0;
                    playerList += `  ${(i+1).toString().padStart(2)}. ${p.name.padEnd(24)} [${score}]\n`;
                }
            }
            
            // Format stats
            const statsText = `┌─────────────────────────────────────────┐
                               │              SERVER INFO                │
                               ├─────────────────────────────────────────┤
                               │  Name    : ${hostname.substring(0, 35).padEnd(35)}
                               │  Gamemode: ${gamemode.substring(0, 35).padEnd(35)}
                               │  Map     : ${mapname.substring(0, 35).padEnd(35)}
                               │  IP      : 104.234.180.208:7004
                               ├─────────────────────────────────────────┤
                               │              PLAYER INFO                │
                               ├─────────────────────────────────────────┤
                               │  Status  : ${status.padEnd(35)}
                               │  Players : ${playerCount}/${maxPlayers} online
                               ├─────────────────────────────────────────┤
                               │           ONLINE PLAYERS (Top 5)        │
                               ├─────────────────────────────────────────┤
                                ${playerList}
                               └─────────────────────────────────────────┘`;
            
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