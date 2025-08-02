const Discord = require("discord.js")

module.exports = {
    name: "registro", //Nome do comando
    description: "Faça o registro de um usuário", //Descrição do comando
    type: Discord.ApplicationCommandType.ChatInput,
    options: [
        {
            name: "username",
            description: "Coloque o nome do usuário",
            type: Discord.ApplicationCommandOptionType.String,
            required: true,
        },
        {
            name: "descrição",
            description: "Coloque uma descrição do usuário",
            type: Discord.ApplicationCommandOptionType.String,
            required: true,
        },
        {
            name: "número",
            description: "Coloque um número",
            type: Discord.ApplicationCommandOptionType.Number,
            required: false,
        }

],

    run: async (client, interaction) => {

    const usern = interaction.options.getString('username');
    const motivo = interaction.options.getString('descrição');
    let canal = interaction.channel
    const tempo = interaction.options.getNumber('número');
    const embed = new Discord.EmbedBuilder()

    .setTitle("Informações do registro.")
    .setAuthor({ name: interaction.guild.name, iconURL: interaction.guild.iconURL({ dynamic: true }) })
	.setDescription(' ')
    .setColor(0x0099FF)
    .setThumbnail(interaction.user.displayAvatarURL({ dynamic: true }))
    .addFields(
        {
            name: `> Username`,
            value: `${usern}`,
            inline: false
        },
        {
            name: `> Descrição`,
            value: `${motivo}`,
            inline: false
        },
        {
            name: `> Número`,
            value: `${tempo}`,
            inline: false
        }
    )
    interaction.channel.send({ embeds: [embed] }).then( () => {
        interaction.reply({ content: `Olá ${interaction.user}, seu registro foi computado com sucesso.`, ephemeral: true})
    });
    }


  }