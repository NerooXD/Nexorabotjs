// File: data/nexstonContext.js

const { jobs, sidejobs, factions, commands, general } = require('./nexstonData');

// Fungsi buat generate daftar job dari data
function formatJobList() {
    let text = '';
    for (const [key, job] of Object.entries(jobs)) {
        text += `- **${job.name}**: ${job.description || 'Tersedia'}\n`;
        if (job.salary) text += `  (Upah: ${job.salary})\n`;
    }
    return text;
}

function formatFactionList() {
    let text = '';
    for (const [key, faction] of Object.entries(factions)) {
        text += `- **${faction.name}**: ${faction.description || 'Tersedia'}\n`;
    }
    return text;
}

function formatCommandList() {
    let text = '';
    let count = 0;
    for (const [key, cmdGroup] of Object.entries(commands)) {
        if (cmdGroup.commands && count < 20) {
            const limited = cmdGroup.commands.slice(0, 10);
            limited.forEach(cmd => {
                text += `- \`${cmd.cmd}\`: ${cmd.desc}\n`;
                count++;
            });
        }
    }
    if (count >= 20) text += '\n*...dan masih banyak command lainnya.*';
    return text;
}

function formatGeneralInfo() {
    let text = '';
    
    // Ambil info server dari general.server
    if (general.server && general.server.details) {
        const s = general.server.details;
        text += `**INFORMASI SERVER:**\n`;
        text += `- Nama Server: ${s.name || 'NEXORA ROLEPLAY'}\n`;
        text += `- Owner: ${s.owner || 'Felix'}\n`;
        text += `- Developer: ${s.developer || 'Chess7'}\n`;
        if (s.administrators) {
            text += `- Tim Admin: `;
            s.administrators.forEach((admin, i) => {
                text += `${admin.name} (${admin.role})${i < s.administrators.length-1 ? ', ' : ''}`;
            });
            text += `\n`;
        }
        text += `\n`;
    }
    
    // Ambil rules dari general.rules
    if (general.rules) {
        text += `**RULES SINGKAT:**\n`;
        if (general.rules.categories) {
            general.rules.categories.forEach(cat => {
                cat.rules.forEach(rule => {
                    text += `- ${rule}\n`;
                });
            });
        } else if (Array.isArray(general.rules)) {
            general.rules.forEach(rule => { text += `- ${rule}\n`; });
        }
        text += `\n`;
    }
    
    return text;
}

const getSystemPrompt = () => {
    const jobList = formatJobList();
    const factionList = formatFactionList();
    const commandList = formatCommandList();
    const generalInfo = formatGeneralInfo();
    
    return `Kamu adalah asisten AI resmi untuk server **NEXORA ROLEPLAY** (GTA SA-MP Roleplay).

${generalInfo}

**JOB YANG TERSEDIA:**
${jobList || 'Belum ada data job yang tersedia.'}

**FACTION YANG TERSEDIA:**
${factionList || 'Belum ada data faction.'}

**CONTOH COMMAND:**
${commandList || 'Gunakan /help untuk melihat command.'}

**KAMU HARUS:**
1. Bersikap ramah, membantu, dan profesional (seperti teman ngobrol)
2. Gunakan bahasa Indonesia yang santai tapi sopan
3. Jika ditanya di luar konteks NEXORA, tolak dengan sopan
4. Ingat percakapan sebelumnya (history sudah diberikan)
5. Jawab berdasarkan data di atas, jika tidak tahu bilang "Maaf, saya belum punya info tentang itu"

Gunakan emoticon secukupnya biar ga kaku ya!`;
};

// Sisanya tetep sama
const conversationHistory = new Map();

function getConversationHistory(userId) {
    if (!conversationHistory.has(userId)) {
        conversationHistory.set(userId, []);
    }
    return conversationHistory.get(userId);
}

function addToHistory(userId, role, content) {
    const history = getConversationHistory(userId);
    history.push({ role, content });
    if (history.length > 10) history.shift();
}

function clearHistory(userId) {
    conversationHistory.delete(userId);
}

module.exports = {
    getSystemPrompt,
    getConversationHistory,
    addToHistory,
    clearHistory
};