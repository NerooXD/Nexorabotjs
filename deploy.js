require('dotenv').config();
const fs = require('fs');
const { REST } = require('@discordjs/rest');
const { Routes } = require('discord-api-types/v9');

const commands = [];
const commandFiles = fs.readdirSync('./commands').filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    const command = require(`./commands/${file}`);
    if (command.data) {
        // Support both SlashCommandBuilder dan plain object
        const cmdData = typeof command.data.toJSON === 'function'
            ? command.data.toJSON()
            : command.data;
        commands.push(cmdData);
        console.log(`[Deploy] Loaded command: ${command.data.name}`);
    } else {
        console.log(`[Deploy] Skipping ${file}: no data property`);
    }
}

const rest = new REST({ version: '9' }).setToken(process.env.TOKEN);

(async () => {
    try {
        console.log(`[Deploy] Registering ${commands.length} commands...`);

        await rest.put(
            Routes.applicationCommands(process.env.CLIENT_ID),
            { body: commands },
        );

        console.log(`[Deploy] Successfully registered commands globally!`);
        commands.forEach(cmd => console.log(`  - /${cmd.name}`));
    } catch (error) {
        console.error('[Deploy] Error:', error);
    }
})();