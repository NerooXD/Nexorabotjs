// File: data/nexstonData.js

const jobs = require('./job');
const sidejobs = require('./sidejob');
const factions = require('./faction');
const commands = require('./command');
const general = require('./general');

// Gabungkan semua data
const allData = {
    jobs,
    sidejobs,
    factions,
    commands,
    general
};

// Fungsi untuk mencari data berdasarkan keyword
function searchData(keyword) {
    const lowerKeyword = keyword.toLowerCase();
    const results = [];
    
    // Search di jobs
    for (const [key, data] of Object.entries(jobs)) {
        if (data.keywords && data.keywords.some(k => lowerKeyword.includes(k))) {
            results.push({ type: 'job', key, name: data.name, data });
        }
    }
    
    // Search di sidejobs
    for (const [key, data] of Object.entries(sidejobs)) {
        if (data.keywords && data.keywords.some(k => lowerKeyword.includes(k))) {
            results.push({ type: 'sidejob', key, name: data.name, data });
        }
    }
    
    // Search di factions
    for (const [key, data] of Object.entries(factions)) {
        if (data.keywords && data.keywords.some(k => lowerKeyword.includes(k))) {
            results.push({ type: 'faction', key, name: data.name, data });
        }
    }
    
    // Search di commands
    for (const [key, data] of Object.entries(commands)) {
        if (data.keywords && data.keywords.some(k => lowerKeyword.includes(k))) {
            results.push({ type: 'commands', key, name: data.name, data });
        }
    }
    
    // Search di general
    for (const [key, data] of Object.entries(general)) {
        if (data.keywords && data.keywords.some(k => lowerKeyword.includes(k))) {
            results.push({ type: 'general', key, name: data.name, data });
        }
    }
    
    return results;
}

// Fungsi untuk generate response
function generateResponse(results, question) {
    if (results.length === 0) return null;
    
    const result = results[0];
    const data = result.data;
    
    switch (result.type) {
        case 'job':
            return generateJobResponse(data);
        case 'sidejob':
            return generateSideJobResponse(data);
        case 'faction':
            return generateFactionResponse(data);
        case 'commands':
            return generateCommandsResponse(data);
        case 'general':
            return generateGeneralResponse(data);
        default:
            return data.description || 'Ada yang bisa saya bantu?';
    }
}

function generateJobResponse(data) {
    let response = `**${data.name}**\n\n`;
    response += `${data.description || ''}\n\n`;
    
    if (data.requirements) {
        response += `📋 **Persyaratan:**\n`;
        data.requirements.forEach(req => { response += `• ${req}\n`; });
        response += `\n`;
    }
    
    if (data.process) {
        response += `🔄 **Proses:**\n`;
        if (Array.isArray(data.process)) {
            data.process.forEach(step => {
                response += `• ${step.name || 'Step'}: ${step.action || ''}\n`;
            });
        } else {
            response += `• ${data.process}\n`;
        }
        response += `\n`;
    }
    
    if (data.salary) {
        response += `💰 **Upah:** ${data.salary}\n\n`;
    }
    
    if (data.note) {
        response += `📝 **Catatan:** ${data.note}\n`;
    }
    
    return response;
}

function generateSideJobResponse(data) {
    let response = `**${data.name}** (Side Job)\n\n`;
    response += `${data.description || ''}\n\n`;
    
    if (data.process) {
        response += `🔄 **Proses:**\n`;
        if (Array.isArray(data.process)) {
            data.process.forEach(step => {
                response += `• ${step.name || 'Step'}: ${step.action || ''}\n`;
            });
        } else {
            response += `• ${data.process}\n`;
        }
        response += `\n`;
    }
    
    if (data.salary) {
        response += `💰 **Upah:** ${data.salary}\n\n`;
    }
    
    if (data.notes) {
        response += `📝 **Catatan:**\n`;
        data.notes.forEach(note => { response += `• ${note}\n`; });
    }
    
    return response;
}

function generateFactionResponse(data) {
    let response = `**${data.name}**\n\n`;
    response += `${data.description || ''}\n\n`;
    
    if (data.ranks) {
        response += `⭐ **Jenjang Kepangkatan:**\n`;
        data.ranks.forEach(rank => {
            response += `• Level ${rank.level}: ${rank.name}\n`;
        });
        response += `\n`;
    }
    
    if (data.commands) {
        response += `⌨️ **Command:**\n`;
        data.commands.forEach(cmd => { response += `• ${cmd}\n`; });
        response += `\n`;
    }
    
    if (data.benefits) {
        response += `🎁 **Benefit:**\n`;
        data.benefits.forEach(benefit => { response += `• ${benefit}\n`; });
    }
    
    return response;
}

function generateCommandsResponse(data) {
    let response = `**${data.name}**\n\n`;
    response += `${data.description || ''}\n\n`;
    
    if (data.commands) {
        response += `⌨️ **Daftar Command:**\n`;
        const limitedCommands = data.commands.slice(0, 15);
        limitedCommands.forEach(cmd => {
            response += `• ${cmd.cmd} - ${cmd.desc}\n`;
        });
        if (data.commands.length > 15) {
            response += `\n*...dan ${data.commands.length - 15} command lainnya. Ketik /help untuk lengkapnya.*\n`;
        }
    }
    
    return response;
}

function generateGeneralResponse(data) {
    let response = `**${data.name}**\n\n`;
    
    if (data.details) {
        response += `📌 **Informasi Server:**\n`;
        response += `• Nama: ${data.details.name}\n`;
        response += `• Owner: ${data.details.owner}\n`;
        response += `• Developer: ${data.details.developer}\n`;
        response += `\n👥 **Tim Administrator:**\n`;
        data.details.administrators.forEach(admin => {
            response += `• ${admin.name} - ${admin.role}\n`;
        });
    } else if (data.rules) {
        response += `📜 **Aturan:**\n`;
        if (typeof data.rules === 'string') {
            response += `${data.rules}\n`;
        } else if (Array.isArray(data.rules)) {
            data.rules.forEach(rule => { response += `• ${rule}\n`; });
        } else if (data.categories) {
            data.categories.forEach(cat => {
                response += `\n**${cat.name}:**\n`;
                cat.rules.forEach(rule => { response += `• ${rule}\n`; });
            });
        } else if (data.terms) {
            data.terms.forEach(term => {
                response += `\n**${term.term}:** ${term.definition}\n`;
            });
        } else if (data.greenZones) {
            response += `📍 **Green Zone (Zona Aman):**\n`;
            data.greenZones.forEach(zone => { response += `• ${zone}\n`; });
            response += `\n🚫 Dilarang: DM / VDM / Crime di Green Zone\n`;
        }
    } else if (data.terms) {
        response += `📖 **Istilah Roleplay:**\n`;
        data.terms.forEach(term => {
            response += `\n**${term.term}:** ${term.definition}\n`;
        });
    } else if (data.greenZones) {
        response += `📍 **Green Zone (Zona Aman):**\n`;
        data.greenZones.forEach(zone => { response += `• ${zone}\n`; });
    }
    
    return response;
}

module.exports = { 
    searchData, 
    generateResponse,
    jobs,
    sidejobs,
    factions,
    commands,
    general
};