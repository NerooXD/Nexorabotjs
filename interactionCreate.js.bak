const wait = require('node:timers/promises').setTimeout;
const { 
    ModalBuilder, 
    TextInputBuilder,
    EmbedBuilder, 
    ActionRowBuilder,
    TextInputStyle,
    ButtonBuilder,
    ButtonStyle,
    ComponentType
} = require("discord.js");

const con = require("../function/mysql");

module.exports = {
    name: 'interactionCreate',
    description: 'Untuk mendeteksi jika ada interaksi yang dilakukan oleh user',
	async execute(interaction) {
        if(interaction.isCommand())
        {
            const command = interaction.client.commands.get(interaction.commandName);

            if (!command) return;

            try {
                console.error(`'${interaction.user.tag}' Menggunakan Command '${command.data.name}'`);
                await command.execute(interaction); 
            } catch (error) {
                console.error(error);
                return interaction.reply({ content: 'Command masih dalam pengembangan', ephemeral: true });
            }
        }
        else if (interaction.isButton())
        {
            switch(interaction.customId)
            {
                case 'ticket_open':
                {
                    await interaction.deferReply({ ephemeral: true });

                    const guild  = interaction.guild;
                    const member = interaction.member;

                    const ROLE_FOUNDER = '1454077878714106061';
                    const ROLE_ADMIN   = '1454077878705852564';
                    const THUMB        = 'https://media.discordapp.net/attachments/1491068310324908142/1502639704259039453/nexston.png?ex=6a0071c7&is=69ff2047&hm=63e281a5c793e1088e968883b47e1a8d51a956580999f43f08abe677f251b679&=&format=webp&quality=lossless';

                    const config     = interaction.client.ticketConfig?.[guild.id];
                    const categoryId = config?.categoryId;

                    if (!categoryId) {
                        return interaction.editReply({ content: 'Konfigurasi ticket belum disetup! Jalankan /setup-ticket dulu.' });
                    }

                    const existing = guild.channels.cache.find(c => c.topic === `ticket:${member.id}`);
                    if (existing) {
                        return interaction.editReply({
                            content: `Kamu sudah punya ticket aktif! Silakan ke ${existing} untuk melanjutkan.`
                        });
                    }

                    const ticketChannel = await guild.channels.create({
                        name    : `ticket-${member.user.username.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
                        type    : 0,
                        parent  : categoryId,
                        topic   : `ticket:${member.id}`,
                        permissionOverwrites: [
                            {
                                id   : guild.roles.everyone,
                                deny : ['ViewChannel'],
                            },
                            {
                                id   : member.id,
                                allow: ['ViewChannel', 'SendMessages', 'ReadMessageHistory'],
                            },
                            {
                                id   : ROLE_FOUNDER,
                                allow: ['ViewChannel', 'SendMessages', 'ReadMessageHistory', 'ManageMessages'],
                            },
                            {
                                id   : ROLE_ADMIN,
                                allow: ['ViewChannel', 'SendMessages', 'ReadMessageHistory', 'ManageMessages'],
                            },
                        ],
                    });

                    const welcomeEmbed = new EmbedBuilder()
                        .setTitle('Ticket Dibuka — NEXORA ROLEPLAY')
                        .setDescription(
                            `Selamat datang, ${member}.\n\n` +
                            '**Ticket kamu telah berhasil dibuat.**\n' +
                            'Tim kami akan segera merespon, mohon bersabar.\n\n' +
                            '**— Informasi Ticket —**\n' +
                            `\` Dibuat oleh \`  ${member.user.tag}\n` +
                            `\` Waktu       \`  <t:${Math.floor(Date.now() / 1000)}:F>\n` +
                            `\` User ID     \`  ${member.id}\n\n` +
                            '**— Panduan —**\n' +
                            '` 1 `  Jelaskan keperluanmu secara detail\n' +
                            '` 2 `  Sertakan bukti screenshot jika diperlukan\n' +
                            '` 3 `  Tunggu respon dari staff\n\n' +
                            '─────────────────────────────\n' +
                            'Tekan **Tutup Ticket** apabila urusan telah selesai.'
                        )
                        .setColor(0xFF8C00)
                        .setThumbnail(THUMB)
                        .setFooter({ text: 'NEXORA ROLEPLAY  ·  Ticket System', iconURL: THUMB })
                        .setTimestamp();

                    const closeRow = new ActionRowBuilder().addComponents(
                        new ButtonBuilder()
                            .setCustomId('ticket_close')
                            .setLabel('Tutup Ticket')
                            .setEmoji('🔒')
                            .setStyle(ButtonStyle.Danger)
                    );

                    await ticketChannel.send({
                        content   : `${member}`,
                        embeds    : [welcomeEmbed],
                        components: [closeRow],
                    });

                    await interaction.editReply({
                        content: `Ticket berhasil dibuat! Silakan ke ${ticketChannel}`
                    });

                    console.log(`[Ticket] Opened by ${member.user.tag} | Channel: ${ticketChannel.name}`);
                    return;
                }

                case 'ticket_close':
                {
                    await interaction.deferReply({ ephemeral: false });

                    const channel = interaction.channel;
                    const member  = interaction.member;

                    const ROLE_FOUNDER = '1454077878714106061';
                    const ROLE_ADMIN   = '1454077878705852564';
                    const THUMB        = 'https://media.discordapp.net/attachments/1491068310324908142/1502639704259039453/nexston.png?ex=6a0071c7&is=69ff2047&hm=63e281a5c793e1088e968883b47e1a8d51a956580999f43f08abe677f251b679&=&format=webp&quality=lossless';

                    if (!channel.topic?.startsWith('ticket:')) {
                        return interaction.editReply({ content: 'Command ini hanya bisa digunakan di dalam ticket channel!' });
                    }

                    const ticketOwnerId   = channel.topic.replace('ticket:', '');
                    const isStaff         = member.roles.cache.has(ROLE_FOUNDER) || member.roles.cache.has(ROLE_ADMIN);
                    const isTicketCreator = member.id === ticketOwnerId;

                    if (!isStaff && !isTicketCreator) {
                        return interaction.editReply({ content: 'Kamu tidak memiliki izin untuk menutup ticket ini!' });
                    }

                    const closeEmbed = new EmbedBuilder()
                        .setTitle('Ticket Ditutup — NEXORA ROLEPLAY')
                        .setDescription(
                            '**Ticket ini telah ditutup.**\n' +
                            'Channel akan dihapus dalam 5 detik.\n\n' +
                            '**— Detail Penutupan —**\n' +
                            `\` Ditutup oleh \`  ${member.user.tag}\n` +
                            `\` Waktu        \`  <t:${Math.floor(Date.now() / 1000)}:F>\n\n` +
                            'Terima kasih telah menggunakan layanan ticket kami.'
                        )
                        .setColor(0xFF4500)
                        .setThumbnail(THUMB)
                        .setFooter({ text: 'NEXORA ROLEPLAY  ·  Ticket System', iconURL: THUMB })
                        .setTimestamp();

                    await interaction.editReply({ embeds: [closeEmbed] });

                    console.log(`[Ticket] Closed by ${member.user.tag} | Channel: ${channel.name}`);

                    setTimeout(async () => {
                        await channel.delete(`Ticket closed by ${member.user.tag}`).catch(console.error);
                    }, 5000);

                    return;
                }
                // Account Category
                case "RegisterBTN":
                {
                    const modal = new ModalBuilder()
                        .setCustomId('AccRegisterModal')
                        .setTitle('Pendaftaran');
                    // Add components to modal
                    // Create the text input components
                    const Username = new TextInputBuilder()
                        .setCustomId('Username')
                        .setLabel('Nama UCP')
                        .setStyle(TextInputStyle.Short)
                        .setPlaceholder('Masukkan nama UCP anda')
                        .setRequired(true);
                    const firstActionRow = new ActionRowBuilder().addComponents(Username);
                    // Add inputs to the modal
                    modal.addComponents(firstActionRow);
                    // Show the modal to the user
                    await interaction.showModal(modal);
                    console.log(`'${interaction.user.tag}' Registering Account`);
                    return;
                }
                case "ReverifBTN":
                {
                    await interaction.reply({ content: `:ok: Permintaan sedang diproses, mohon tunggu!`, ephemeral : true});
                    mysqlConnection.getConnection(async function (err, con) {
                        try {
                            let [row, field] = await con.promise().query(`SELECT ucp, verify FROM \`whitelists\` WHERE discordid = ?;`, [interaction.member.user.id]);
                            if(row.length < 1)
                            {
                                await wait(4000);

                                const embedda = new EmbedBuilder()
                                .setTitle("Cek Karcis | NEXORA ROLEPLAY")
                                .setDescription(`**:x: Error!**
                                > Sepertinya anda belum pernah mengBuat UCP!`)
                                .setColor("#1bff00")
                                .setTimestamp()
                                
                                await interaction.editReply({ content: ``, embeds: [embedda], ephemeral : true});
                                con.release();
                                return;
                            }

                            let InfoEmbed;

                            if(row[0].verify == -1)
                            {
                                InfoEmbed = new EmbedBuilder()
                                .setTitle("Cek Karcis | NEXORA ROLEPLAY")
                                .setDescription(`**:white_check_mark: Berhasil!**
                                Berikut adalah detail dari akun UCP anda:`)
                                .addFields({ name: "Nama UCP", value: row[0].ucp })
                                .addFields({ name: "Status", value: "Terverifikasi" })
                                .addFields({ name: "Note", value: "Jangan beritahu informasi ini kepada orang lain!" })
                                .setColor("#1bff00")
                                .setTimestamp()
                            }
                            else if(row[0].verify != -1)
                            {
                                InfoEmbed = new EmbedBuilder()
                                .setTitle("Cek Karcis | NEXORA ROLEPLAY")
                                .setDescription(`**:white_check_mark: Berhasil!**
                                Berikut adalah detail dari akun UCP anda:`)
                                .addFields({ name: "Nama UCP", value: row[0].ucp })
                                .addFields({ name: "Status", value: "Tidak Terverifikasi" })
                                .addFields({ name: "Code", value: row[0].verify.toString() })
                                .addFields({ name: "Note", value: "Jangan beritahu informasi ini kepada orang lain!" })
                                .setColor("#1bff00")
                                .setTimestamp()
                            }

                            let DontSent = false;

                            await interaction.user.send({ content : ``, embeds: [InfoEmbed] }).catch(() => {
                                const embeddb = new EmbedBuilder()
                                    .setTitle("Cek Karcis | NEXORA ROLEPLAY")
                                    .setDescription(`**:x: Error!**
                                    > Sepertinya anda tidak bisa menerima DM dari bot ini!
                                    > Pergi ke pengaturan akun Discord kamu -> Privacy & Settings -> Allow DM from Server Members (centang)`)
                                    .setColor("#1bff00")
                                    .setTimestamp()
                                interaction.editReply({ content: ``, embeds: [embeddb], ephemeral: true});
                                DontSent = true;
                            });
                            if(DontSent == false)
                            {
                                const embeddc = new EmbedBuilder()
                                .setTitle("Cek Karcis | NEXORA ROLEPLAY")
                                .setDescription(`**:white_check_mark: Berhasil!**
                                    > Kami telah mengirimkan DM kepada anda, silahkan dibuka!`)
                                .setColor("#1bff00")
                                .setTimestamp()
                                await interaction.editReply({content : ``, embeds: [embeddc], ephemeral : true});
                            }

                            con.release();
                        } catch(e) {
                            if(err) console.log(err);
                            console.log(e);
                            con.release();
                            return;
                        }

                    })
                    console.log(`'${interaction.user.tag}' Cek UCP Called`);
                    return;
                }
                /*
                case "ReverifBTN":
                {
                    //interaction.deferReply({ephemeral: true});
                    await interaction.reply({ content: `:ok: Permintaan sedang diproses, mohon tunggu!`, ephemeral : true});
                    mysqlConnection.getConnection(async function (err, con) {
                        try {
                            let [row, field] = await con.promise().query(`SELECT ucp, verify FROM \`whitelists\` WHERE discordid = ?;`, [interaction.member.user.id]);
                            if(row.length < 1)
                            {
                                await wait(4000);

                                const embedda = new EmbedBuilder()
                                .setTitle("Cek Karcis | NEXORA ROLEPLAY")
                                .setDescription(`**:x: Error!**
                                > Sepertinya anda belum mengambil UCP!`)
                                .setColor("#1bff00")
                                .setTimestamp()
                                .addFields({ name: '#N:RP', value: '~ *Server kebanggaan kita semuanya* ~' })
                                
                                await interaction.editReply({ content: ``, embeds: [embedda], ephemeral : true});
                                con.release();
                                return;
                            }

                            let InfoEmbed;

                            if(row[0].verify == -1)
                            {
                                InfoEmbed = new EmbedBuilder()
                                .setTitle("Cek Karcis | NEXORA ROLEPLAY")
                                .setDescription(`**:white_check_mark: Berhasil!**
                                Berikut adalah detail dari akun UCP anda:`)
                                .addFields({ name: "Nama UCP", value: row[0].ucp })
                                .addFields({ name: "Status", value: "Terverifikasi" })
                                .addFields({ name: "Note", value: "Jangan beritahu informasi ini kepada orang lain!" })
                                .setColor("#1bff00")
                                .setTimestamp()
                            }
                            else if(row[0].verify != -1)
                            {
                                InfoEmbed = new EmbedBuilder()
                                .setTitle("Cek Karcis | NEXORA ROLEPLAY")
                                .setDescription(`**:white_check_mark: Berhasil!**
                                Berikut adalah detail dari akun UCP anda:`)
                                .addFields({ name: "Nama UCP", value: row[0].ucp })
                                .addFields({ name: "Status", value: "Tidak Terverifikasi" })
                                .addFields({ name: "Code", value: row[0].verify.toString() })
                                .addFields({ name: "Note", value: "Jangan beritahu informasi ini kepada orang lain!" })
                                .setColor("#1bff00")
                                .setTimestamp()
                            }

                            await interaction.user.send({ content : ``, embeds: [InfoEmbed] }).catch(() => {
                                const embeddb = new EmbedBuilder()
                                    .setTitle("Cek Karcis | NEXORA ROLEPLAY")
                                    .setDescription(`**:x: Error!**
                                    > Sepertinya anda tidak bisa menerima DM dari bot ini!
                                    > Pergi ke pengaturan akun Discord kamu -> Privacy & Settings -> Allow DM from Server Members (centang)`)
                                    .setColor("#1bff00")
                                    .addFields({ name: '#N:RP', value: '~ *Server kebanggaan kita semuanya* ~' })
                                    .setTimestamp()
                                interaction.editReply({ content: ``, embeds: [embeddb], ephemeral: true});
                                return;
                            });
                            const embeddc = new EmbedBuilder()
                            .setTitle("Cek Karcis | NEXORA ROLEPLAY")
                            .setDescription(`**:white_check_mark: Berhasil!**
                                > Kami telah mengirimkan DM kepada anda, silahkan dibuka!`)
                            .setColor("#1bff00")
                            .addFields({ name: '#N:RP', value: '~ *Server kebanggaan kita semua* ~' })
                            .setTimestamp()
                            await interaction.editReply({content : ``, embeds: [embeddc], ephemeral : true});

                            con.release();
                        } catch(e) {
                            if(err) console.log(err);
                            console.log(e);
                            con.release();
                            return;
                        }

                    })
                    return;
                }*/

                case "ChangePWBTN":
                {
                    const row = new ActionRowBuilder()
                    .setComponents(
                    new ButtonBuilder()
						.setCustomId("cancel")
						.setLabel("Batal")
						.setStyle(ButtonStyle.Primary),
                    new ButtonBuilder()
                        .setLabel('Ya')
                        .setCustomId('confirm')
                        .setStyle(ButtonStyle.Danger)
                    );
                    const confirmMsg = await interaction.reply({
                        content : "Apakah anda yakin ingin melanjutkan?",
                        components : [row],
                        fetchReply : true,
                        ephemeral : true
                    })
                    confirmMsg.createMessageComponentCollector({
                        filter : i => i.user.id === interaction.user.id,
                        componentType: ComponentType.Button,
                        time: 15000
                    }).on('collect', async i => {
                        if(i.customId === 'cancel')
                        {
                            await interaction.followUp({ content : ":ok: Berhasil dibatalkan!", ephemeral : true});
                            return;
                        }
                        else if(i.customId === 'confirm')
                        {
                            i.reply({ content : ":ok: Mohon tunggu kami sedang memprosesnya...", ephemeral : true});
                            mysqlConnection.getConnection(async (err, connection) => {
                                if(err) throw err;
                                
                                let [rows, fields] = await connection.promise().query("SELECT * FROM `whitelists` WHERE `discordid`=? LIMIT 1", [interaction.user.id]);
                                if(rows.length == 0)
                                {
                                    const embedbagong = new EmbedBuilder()
                                        .setTitle("Reset Password | NEXORA ROLEPLAY")
                                        .setDescription(`**:x: Error!**
                                        > Sepertinya anda belum pernah mengBuat UCP!`)
                                        .setColor("#1bff00")
                                        .setTimestamp()

                                    interaction.followUp({content: ``, embeds: [embedbagong], ephemeral: true});
                                    return;
                                }
                    
                                let code = Math.floor(Math.random() * 99999) + 10000;
                                
                                await connection.promise().query("UPDATE `whitelists` SET `recovery` = ? WHERE `discordid` = ?", [code, interaction.user.id]);
                    
                                let embedrol = new EmbedBuilder()
                                    .setTitle("Reset Password | NEXORA ROLEPLAY")
                                    .setDescription(`**:warning: Peringatan!**
                                    Anda telah meminta layanan lupa password.
                                    Jika ini bukan permintaan anda, maka abaikan saja pesan ini!`)
                                    .addFields([
                                        { name: "Kode Pemulihan:", value: '```'+code+'```Masuklah ke server dan masukkan Kode Pemulihan untuk membuat ulang kata sandi!'}
                                    ])
                                    .setColor("#1bff00")
                                
                                interaction.user.send({ content : ``, embeds: [embedrol] }).catch(() => {
                                    const embedtot = new EmbedBuilder()
                                        .setTitle("Reset Password | NEXORA ROLEPLAY")
                                        .setDescription(`**:x: Error!**
                                        > Sepertinya anda tidak bisa menerima DM dari bot ini!
                                        > Pergi ke pengaturan akun discord kamu -> Privacy & Settings -> Allow DM from Server Members (centang)`)
                                        .setColor("#1bff00")
                                        .setTimestamp()
                                    interaction.followUp({ content: ``, embeds: [embedtot], ephemeral: true});
                                });
                                const embedol = new EmbedBuilder()
                                    .setTitle("Reset Password | NEXORA ROLEPLAY")
                                    .setDescription(`**:white_check_mark: Berhasil!**
                                    > Kami telah mengirimkan DM kepada anda, silahkan dibuka!`)
                                    .setColor("#1bff00")
                                    .setTimestamp()
                                interaction.followUp({ content: ``, embeds: [embedol], ephemeral: true });
                            })
                            return;
                        }
                    })
                    console.log(`'${interaction.user.tag}' Forget Pass Called`);
                    return;
                }
                case "ReAssignBTN":
                {
                    await interaction.reply({ content: `:ok: Permintaan sedang diproses, mohon tunggu!`, ephemeral : true});
                    mysqlConnection.getConnection(async function (err, con) {
                        try {
                            let [row, field] = await con.promise().query(`SELECT ucp, verify FROM \`whitelists\` WHERE discordid = ?;`, [interaction.member.user.id]);
                            if(row.length < 1)
                            {
                                await wait(4000);

                                const embedda = new EmbedBuilder()
                                .setTitle("Cek Karcis | NEXORA ROLEPLAY")
                                .setDescription(`**:x: Error!**
                                > Sepertinya anda belum pernah mengBuat UCP!`)
                                .setColor("#1bff00")
                                .setTimestamp()
                                
                                await interaction.editReply({ content: ``, embeds: [embedda], ephemeral : true});
                                con.release();
                                return;
                            }

                            interaction.member.roles.add("1084737322685313024").catch(() => {
                                console.log(`Cannot Add Role`);
                            });

                            interaction.member.setNickname(`Rakyat | ${row[0].ucp.toString()}`).catch(() => {
                                console.log(`Cannot change nickname to ${row[0].ucp}`);
                            });

                            await interaction.editReply({ content: `:white_check_mark: UCP anda adalah **${row[0].ucp}** dan proses refund role telah berhasil!`, ephemeral : true});
                            con.release();
                        } catch(e) {
                            if(err) console.log(err);
                            console.log(e);
                            con.release();
                            return;
                        }

                    })
                    console.log(`'${interaction.user.tag}' Refund Role Called`);
                    return;
                }
                // Report Category
            }
        }
        else if (interaction.isModalSubmit())
        {
            switch(interaction.customId)
            {
                case "AccRegisterModal":
                {
                    //await interaction.deferReply({ ephemeral: true });
                    await interaction.reply({ content: `:ok: Pendaftaran sedang diproses, mohon tunggu!`, ephemeral : true});
                    console.error(`'${interaction.user.tag}' Register Modal Called`);

                    // // Menghitung umur akun dalam hari
                    // const user = interaction.user;
                    // const accountCreated = user.createdAt;
                    // const ageInDays = (Date.now() - accountCreated) / (1000 * 60 * 60 * 24); // Hitung dalam hari

                    // // Batasi interaksi jika umur akun kurang dari 120 hari
                    // if (ageInDays < 30) {
                    //     await interaction.editReply('> :x: Maaf, Anda tidak dapat menggunakan tombol ini karena usia akun Anda kurang dari **30 hari**, kenapa bisa begini? Karena anda baru saja mendaftar akun discord kurang dari 30 hari sejak tanggal pendaftaran akun. Anda bisa kembali mencoba jika sudah memenuhi persyaratan usia akun tersebut!');
                    //     return;
                    // }

                    let username = interaction.fields.getTextInputValue('Username');
                    if(username.length < 4 || username.length > 24) 
                    {
                        await wait(4000);
                        const embedmek = new EmbedBuilder()
                            .setTitle("Buat UCP | NEXORA ROLEPLAY")
                            .setDescription(`**:x: Error!**
                            > Nama UCP anda harus 2 s/d 24 karakter!`)
                            .setColor("#1bff00")
                            .setTimestamp()
                        await interaction.editReply({ content: ``, embeds: [embedmek], ephemeral : true});
                        return;
                    }

                    if(!/^[a-zA-Z0-9]*$/gi.test(username) || username.includes(" "))
                    {
                        await wait(4000);
                        const embemem = new EmbedBuilder()
                            .setTitle("Buat UCP | NEXORA ROLEPLAY")
                            .setDescription(`**:x: Error!**
                            > Nama UCP anda hanya dapat huruf dan angka tidak boleh simbol atau spasi!`)
                            .setColor("#1bff00")
                            .setTimestamp()
                        await interaction.editReply({ content: ``, embeds: [embemem], ephemeral : true});
                        return;
                    }

                    mysqlConnection.getConnection(async function (err, con) {

                        if (err) throw err;

                        let Blocker = false;
                        
                        try {
                            let [row, field] = await con.promise().query(`SELECT * FROM \`whitelists\` WHERE discordid = ?;` , [ interaction.member.user.id ]);
            
                            if(row.length > 0)
                            {
                                Blocker = true;
                                await wait(4000);
                                const embedito = new EmbedBuilder()
                                    .setTitle("Buat UCP | NEXORA ROLEPLAY")
                                    .setDescription(`**:x: Error!**
                                    > Anda sudah mendaftarkan UCP dan tidak dapat melakukannya lagi!`)
                                    .setColor("#1bff00")
                                    .setTimestamp()
                                await interaction.editReply({ content: ``, embeds: [embedito], ephemeral : true});
                                con.release();
                                return;
                            }
            
                        } catch(e) {
                            Blocker = true;
                            console.log(e);
                            con.release();
                            return;
                        }
            
                        if(Blocker == true)
                            return;
            
                        try {
                            let [row, field] = await con.promise().query(`SELECT * FROM \`whitelists\` WHERE ucp = ?;` , [ username ]);
            
                            if(row.length > 0)
                            {
                                Blocker = true;
                                await wait(4000);
                                const embedoj = new EmbedBuilder()
                                    .setTitle("Buat UCP | NEXORA ROLEPLAY")
                                    .setDescription(`**:x: Error!**
                                    > Nama UCP ${username} tersebut sudah terdaftar di database kami, mohon gunakan nama yang lain!`)
                                    .setColor("#1bff00")
                                    .setTimestamp()
                                await interaction.editReply({ content: ``, embeds: [embedoj], ephemeral : true});
                                con.release();
                                return;
                            }
                        } catch(e) {
                            Blocker = true;
                            console.log(e);
                            con.release();
                            return;
                        }
            
                        if(Blocker == true)
                            return;
            
                        try {
                            let randomCode = Math.floor(Math.random() * 99999) + 10000;
            
                            let [row, field] = await con.promise().query(`INSERT INTO \`whitelists\` (\`ucp\`, \`nickadmin\`, \`adutyname\`, \`verify\`, \`date\`, \`discordid\`) VALUES (?, 'Bot', 'Bot', ?, CURRENT_TIMESTAMP(), ?);` , [ username, randomCode, interaction.member.user.id ]);
            
                            if(row.affectedRows > 0)
                            {
                                await wait(4000);
                                await interaction.editReply({ content: `:white_check_mark: UCP ${username} telah berhasil didaftarkan!`, ephemeral : true});
                                const embeol = new EmbedBuilder()
                                    .setTitle("NEXORA ROLEPLAY")
                                    .setDescription(`Yang terhormat, **${interaction.user.tag}**.\n\nSelamat, pengBuat UCP berhasil dilakukan!\nGunakan UCP untuk memasuki Gerbang Kota.\n\nMasukkan kode verifikasi di bawah ini ketika login!`)
                                    .setColor(0x000000)
                                    .addFields(
                                        {name : "**UCP:**", value : '```'+username+'```'},
                                        {name : "**Verification Code:**", value : '```'+(randomCode).toString()+'```'},
                                        {name : "**IP Address:**", value : "```165.101.18.130```", inline : true},
                                        {name : "**Port:**", value : "```7005```", inline : true}
                                    )            
                                interaction.member.send({ content: ``, embeds: [embeol] }).catch(() => {
                                    const embebek = new EmbedBuilder()
                                    .setTitle("Cek Karcis | NEXORA ROLEPLAY")
                                    .setDescription(`**:x: Error!**
                                    > Sepertinya anda tidak bisa menerima DM dari bot ini!
                                    > Pergi ke pengaturan akun Discord kamu -> Privacy & Settings -> Allow DM from Server Members (centang)`)
                                    .setColor("#1bff00")
                                    .setTimestamp()

                                    interaction.editReply({ content: ``, embeds: [embebek], ephemeral: true});
                                });
        
                                interaction.member.roles.add("1084737322685313024").catch(() => {
                                    console.log(`Cannot Add Role`);
                                });

                                interaction.member.setNickname(`Warga | ${username}`).catch(() => {
                                    console.log(`Cannot change nickname to ${username}`);
                                });
                                con.release();
                                const embediots = new EmbedBuilder()
                                    .setTitle("Buat UCP | NEXORA ROLEPLAY")
                                    .setDescription(`**:white_check_mark: Berhasil!**
                                    > Kami telah mengirimkan DM kepada anda, silahkan dibuka!`)
                                    .setColor("#1bff00")
                                    .setTimestamp()
                                interaction.editReply({ content: ``, embeds: [embediots], ephemeral: true});
                                return;
                            }
                        } catch(e) {
                            console.log(e);
                            con.release();
                            return;
                        }
                    });
                    break;
                }
            }
        }
	}
};