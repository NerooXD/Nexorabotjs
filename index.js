require("dotenv").config();
const fs = require('fs');
const mysql = require('mysql2/promise');
const sampQuery = require('samp-query');
const { Client, Collection, GatewayIntentBits, ActivityType } = require('discord.js');

// const NexoraAI = require('./npc-ai-backend/npc-ai');

const client = new Client({
    presence: {
        status: 'online',
        afk: false
    },
    intents: [
        GatewayIntentBits.Guilds, 
        GatewayIntentBits.GuildMembers, 
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMessageReactions,
        GatewayIntentBits.GuildMessageTyping,
        GatewayIntentBits.GuildPresences,
    ]
});

client.commands = new Collection();

// ========== DATABASE CONNECTION ==========
const db = mysql.createPool({
    host: process.env.mysqlhost,
    user: process.env.mysqluser,
    password: process.env.mysqlpass,
    database: process.env.mysqldatabase,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0
});

// Attach db ke client
client.db = db;

// Test database connection
db.getConnection()
    .then(connection => {
        console.log('[MySQL] Connected to database successfully');
        connection.release();
    })
    .catch(err => {
        console.error('[MySQL] Connection failed:', err);
    });
// ========================================

// Inisialisasi AI
// const npcAI = new NexoraAI(7010);
// npcAI.start();

// Load Command
const commandFiles = fs.readdirSync('./commands').filter(file => file.endsWith('.js'));
for (const file of commandFiles) {
    console.log("[Command] : Load Command", file);
    const command = require(`./commands/${file}`);
    client.commands.set(command.data.name, command);
}

// Load Event
const eventFiles = fs.readdirSync('./events').filter(file => file.endsWith('.js'));
for (const file of eventFiles) {
    console.log("[Event] : Load Event", file);
    const event = require(`./events/${file}`);
    if (event.once) {
        client.once(event.name, (...args) => event.execute(...args, client));
    } else {
        client.on(event.name, (...args) => event.execute(...args, client));
    }
}

// Query SA-MP server
const SERVER_OPTIONS = {
    host: '104.234.180.208',
    port: 7004,
    timeout: 1000
};

async function getPlayerCount() {
    return new Promise((resolve, reject) => {
        sampQuery(SERVER_OPTIONS, (error, response) => {
            if (error) {
                console.error('Gagal query server:', error.message);
                return resolve(null);
            }
            resolve(response.players.length);
        });
    });
}

async function updateStatus() {
    const playerCount = await getPlayerCount();

    if (playerCount !== null) {
        client.user.setActivity(`${playerCount} players in NEXORA`, {
            type: ActivityType.Playing
        });
    } else {
        client.user.setActivity(`Server Maintenance`, {
            type: ActivityType.Watching
        });
    }
}

// Saat bot siap
client.once('ready', () => {
    console.log(`[READY] Logged in as ${client.user.tag}`);
    updateStatus();
    setInterval(updateStatus, 30000);
});

// Error handling
process.on('uncaughtException', function(err) {
    console.log('Caught exception: \n' + err);
    console.log("\nSAYA MENYARANKAN UNTUK KELUAR DARI PROCESS DIKARENAKAN PROCESS INI TELAH MASUK KEDALAM MODE UNSTABLE");
});

// Login bot
client.login(process.env.TOKEN);