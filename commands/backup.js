const { EmbedBuilder } = require('discord.js');
const mysqldump = require('mysqldump');
const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

module.exports = {
    data: {
        name: 'backup',
        description: 'Backup database MySQL'
    },
    async execute(interaction) {
        await interaction.deferReply({ ephemeral: true });
        
        if (interaction.user.id !== process.env.OWNER) {
            return interaction.editReply({ content: '❌ Not authorized.', ephemeral: true });
        }
        
        const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
        const sqlFile = `backup_${timestamp}.sql`;
        const zipFile = `backup_${timestamp}.zip`;
        const tempDir = path.join(__dirname, '../temp');
        
        if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir, { recursive: true });
        
        const sqlPath = path.join(tempDir, sqlFile);
        const zipPath = path.join(tempDir, zipFile);
        
        await interaction.editReply({ content: '🔄 Creating backup...', ephemeral: true });
        
        try {
            // Dump database
            await mysqldump({
                connection: {
                    host: process.env.mysqlhost,
                    user: process.env.mysqluser,
                    password: process.env.mysqlpass,
                    database: process.env.mysqldatabase,
                },
                dumpToFile: sqlPath,
            });
            
            // Compress ke zip
            await new Promise((resolve, reject) => {
                const output = fs.createWriteStream(zipPath);
                const archive = archiver('zip', { zlib: { level: 9 } });
                
                output.on('close', resolve);
                archive.on('error', reject);
                
                archive.pipe(output);
                archive.file(sqlPath, { name: sqlFile });
                archive.finalize();
            });
            
            const stats = fs.statSync(zipPath);
            const fileSizeMB = (stats.size / (1024 * 1024)).toFixed(2);
            
            const embed = new EmbedBuilder()
                .setTitle('✅ Database Backup')
                .setColor(0x00FF00)
                .addFields(
                    { name: '📁 File', value: zipFile, inline: true },
                    { name: '📦 Size', value: `${fileSizeMB} MB`, inline: true }
                )
                .setTimestamp();
            
            await interaction.channel.send({ embeds: [embed], files: [zipPath] });
            
            // Cleanup
            fs.unlinkSync(sqlPath);
            fs.unlinkSync(zipPath);
            
            await interaction.editReply({ content: '✅ Backup sent!', ephemeral: true });
            
        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: `❌ Failed: ${error.message}`, ephemeral: true });
        }
    }
};