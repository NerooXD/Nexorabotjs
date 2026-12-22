const {
    SlashCommandBuilder,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    PermissionFlagsBits,
    ChannelType
} = require('discord.js');

const fs   = require('fs');
const path = require('path');

const ROLE_ADMIN   = '1454077878705852564';
const ROLE_FOUNDER = '1454077878714106061';

const CONFIG_PATH = path.join(__dirname, '../data/ticketConfig.json');

function loadConfig() {
    if (!fs.existsSync(CONFIG_PATH)) return {};
    return JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
}

function saveConfig(data) {
    fs.mkdirSync(path.dirname(CONFIG_PATH), { recursive: true });
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(data, null, 2));
}

module.exports = {
    data: new SlashCommandBuilder()
        .setName('setup-ticket')
        .setDescription('Setup panel ticket order di channel ini')
        .addChannelOption(option =>
            option.setName('channel')
                .setDescription('Channel tempat panel ticket akan dikirim')
                .addChannelTypes(ChannelType.GuildText)
                .setRequired(true)
        )
        .addChannelOption(option =>
            option.setName('category')
                .setDescription('Category tempat ticket channel dibuat')
                .addChannelTypes(ChannelType.GuildCategory)
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

    async execute(interaction) {
        if (interaction.replied || interaction.deferred) return;
        await interaction.deferReply({ flags: 64 });

        const targetChannel = interaction.options.getChannel('channel');
        const category      = interaction.options.getChannel('category');

        // Simpan config ke file biar ga hilang pas bot restart
        const config = loadConfig();
        config[interaction.guild.id] = {
            categoryId  : category.id,
            roleOwnerId : ROLE_FOUNDER,
            roleAdminId : ROLE_ADMIN,
        };
        saveConfig(config);

        // Sync ke memory juga biar langsung kepake tanpa restart
        if (!interaction.client.ticketConfig) interaction.client.ticketConfig = {};
        interaction.client.ticketConfig[interaction.guild.id] = config[interaction.guild.id];

        const THUMB = 'https://media.discordapp.net/attachments/1491068310324908142/1502639704259039453/nexston.png?ex=6a0071c7&is=69ff2047&hm=63e281a5c793e1088e968883b47e1a8d51a956580999f43f08abe677f251b679&=&format=webp&quality=lossless';

        const embed = new EmbedBuilder()
            .setTitle('Ticket Order — NEXORA ROLEPLAY')
            .setDescription(
                '**Butuh bantuan atau ingin melakukan order?**\n' +
                'Buka ticket dan tim kami akan segera merespon.\n\n' +
                '**— Ketentuan —**\n' +
                '` 01 `  Gunakan ticket hanya untuk keperluan serius\n' +
                '` 02 `  Satu akun hanya dapat memiliki 1 ticket aktif\n' +
                '` 03 `  Dilarang spam atau penyalahgunaan ticket\n\n' +
                '**— Layanan Tersedia —**\n' +
                '` + `  Order item atau jasa in-game\n' +
                '` + `  Laporan bug atau masalah akun\n' +
                '` + `  Konsultasi dengan staff\n' +
                '` + `  Pembelian paket donasi\n\n' +
                '─────────────────────────────\n' +
                'Tekan tombol di bawah untuk membuka ticket.'
            )
            .setColor(0xFF8C00)
            .setThumbnail(THUMB)
            .setImage(THUMB)
            .setFooter({ text: 'NEXORA ROLEPLAY  ·  Ticket System', iconURL: THUMB })
            .setTimestamp();

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId('ticket_open')
                .setLabel('Buka Ticket')
                .setEmoji('🎟️')
                .setStyle(ButtonStyle.Primary)
        );

        await targetChannel.send({ embeds: [embed], components: [row] });

        await interaction.editReply({
            content:
                `Panel ticket berhasil dikirim ke ${targetChannel}!\n` +
                `Category : **${category.name}**`,
        });

        console.log(`[Ticket] Setup by ${interaction.user.tag} | Guild: ${interaction.guild.name}`);
    }
};
