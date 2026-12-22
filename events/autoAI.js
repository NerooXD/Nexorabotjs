// File: events/autoAI.js

const { EmbedBuilder } = require('discord.js');
const { Groq } = require('groq-sdk');
const { getSystemPrompt, getConversationHistory, addToHistory, clearHistory } = require('../data/nexstonContext');

// Konfigurasi AI
const AI_CONFIG = {
    CHANNEL_ID: '1488645169455829122', // Ganti dengan ID channel tempat AI aktif
    COOLDOWN_SECONDS: 10,
    GROQ_MODEL: 'llama-3.1-8b-instant', // Bisa ganti ke 'mixtral-8x7b-32768' atau 'llama3-8b-8192'
    MAX_TOKENS: 500
};

// Inisialisasi GROQ
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

// Cooldown storage
const userCooldown = new Map();

function isOnCooldown(userId) {
    if (!userCooldown.has(userId)) return false;
    const lastUsed = userCooldown.get(userId);
    const now = Date.now();
    if ((now - lastUsed) / 1000 < AI_CONFIG.COOLDOWN_SECONDS) {
        return true;
    }
    userCooldown.delete(userId);
    return false;
}

function setCooldown(userId) {
    userCooldown.set(userId, Date.now());
}

function isMentionedBot(message, client) {
    return message.mentions.has(client.user.id);
}

function hasTriggerKeyword(content) {
    const lowerContent = content.toLowerCase();
    const triggers = ['ai', 'nexora', 'bot', 'ask', 'tanya', 'help', '?', 'tolong', '@ai'];
    return triggers.some(trigger => lowerContent.includes(trigger));
}

// Fungsi untuk membersihkan pesan dari mention
function cleanMessage(message, client) {
    return message.content
        .replace(new RegExp(`<@!?${client.user.id}>`, 'g'), '')
        .replace(/ai/gi, '')
        .replace(/nexora/gi, '')
        .trim();
}

// Fungsi untuk generate response dengan GROQ
async function getAIResponse(userId, userMessage, userName) {
    try {
        // Cek API key
        if (!process.env.GROQ_API_KEY) {
            console.error('[ERROR] GROQ_API_KEY tidak ditemukan di .env');
            return 'Maaf kak, API key belum disetting. Hubungi owner ya! 🙏';
        }
        
        // Ambil history percakapan
        const history = getConversationHistory(userId);
        
        // Buat messages array untuk GROQ
        const messages = [
            { role: 'system', content: getSystemPrompt() },
            ...history,
            { role: 'user', content: userMessage }
        ];
        
        // Panggil GROQ API
        const completion = await groq.chat.completions.create({
            model: AI_CONFIG.GROQ_MODEL,
            messages: messages,
            max_tokens: AI_CONFIG.MAX_TOKENS,
            temperature: 0.7,
        });
        
        const response = completion.choices[0].message.content;
        
        // Simpan ke history
        addToHistory(userId, 'user', userMessage);
        addToHistory(userId, 'assistant', response);
        
        return response;
        
    } catch (error) {
        console.error('[GROQ Error]', error);
        return 'Maaf kak, saya sedang mengalami gangguan teknis. Coba lagi nanti ya! 🙏';
    }
}

// Fungsi untuk generate greeting random
function getRandomGreeting() {
    const greetings = [
        'Halo kak! 👋 Ada yang bisa saya bantu tentang NEXORA ROLEPLAY?',
        'Hai! 😊 Siap membantu pertanyaan seputar NEXORA!',
        'Ya kak? 🤗 Ada yang ingin ditanyakan tentang server?',
        'Halo! 🚀 Saya asisten AI NEXORA, ada yang bisa saya bantu?',
        'Siap membantu! 💪 Mau tanya apa tentang NEXORA?'
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
}

module.exports = {
    name: 'messageCreate',
    async execute(message, client) {
        // Jangan respon bot sendiri
        if (message.author.bot) return;
        
        // Cek apakah di channel yang ditentukan
        if (message.channel.id !== AI_CONFIG.CHANNEL_ID) return;
        
        // Cek apakah pesan mention bot atau mengandung keyword trigger
        const isMentioned = isMentionedBot(message, client);
        const hasTrigger = hasTriggerKeyword(message.content);
        
        if (!isMentioned && !hasTrigger) return;
        
        // Cek cooldown
        if (isOnCooldown(message.author.id)) {
            // Optional: kirim pesan cooldown (uncomment kalo mau aktif)
            // message.reply(`⏰ Tunggu ${AI_CONFIG.COOLDOWN_SECONDS} detik ya kak, jangan spam 😊`).then(msg => {
            //     setTimeout(() => msg.delete(), 3000);
            // });
            return;
        }
        
        setCooldown(message.author.id);
        
        // Bersihkan pesan dari mention
        const cleanMsg = cleanMessage(message, client);
        
        // Jika pesan kosong, kirim greeting
        if (!cleanMsg || cleanMsg.length < 2) {
            const embed = new EmbedBuilder()
                .setAuthor({ name: 'NEXORA AI Assistant', iconURL: 'https://imgur.com/a/NydUsBv' })
                .setTitle('🤖 NEXORA AI Assistant')
                .setDescription(getRandomGreeting())
                .setColor(0xFF6B00)
                .setFooter({ text: `Ketik /clearai untuk reset percakapan • ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
                .setTimestamp();
            
            message.reply({ embeds: [embed] });
            return;
        }
        
        // Kirim typing indicator biar keliatan proses
        message.channel.sendTyping();
        
        // Dapatkan response dari AI
        const aiResponse = await getAIResponse(message.author.id, cleanMsg, message.author.username);
        
        // Buat embed untuk response
        const embed = new EmbedBuilder()
            .setAuthor({ name: 'NEXORA AI Assistant', iconURL: 'https://imgur.com/a/NydUsBv' })
            .setTitle('🤖 NEXORA AI Assistant')
            .setDescription(aiResponse)
            .setColor(0xFF6B00)
            .setFooter({ text: `Ditanyakan oleh ${message.author.tag} • Gunakan /clearai untuk reset percakapan`, iconURL: message.author.displayAvatarURL() })
            .setTimestamp();
        
        message.reply({ embeds: [embed] });
        console.log(`[AI] ${message.author.tag}: ${cleanMsg.substring(0, 50)}...`);
    }
};