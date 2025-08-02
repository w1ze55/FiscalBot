const Discord = require("discord.js")

module.exports = {
    name: "ausente", //Nome do comando
    description: "Faça o registro da sua ausência aqui.", //Descrição do comando
    type: Discord.ApplicationCommandType.ChatInput,
    options: [
        {
            name: "motivo",
            description: "Descreva o motivo da ausência.",
            type: Discord.ApplicationCommandOptionType.String,
            required: true,
        },
        {
            name: "tempo",
            description: "Coloque quanto tempo estará fora.",
            type: Discord.ApplicationCommandOptionType.String,
            required: true,
        },
        {
            name: "online",
            description: "Informe quando poderá entrar durante a ausência. (Se possível)",
            type: Discord.ApplicationCommandOptionType.String,
            required: false,
        }

],

    run: async (client, interaction) => {

    const mot = interaction.options.getString('motivo');
    const timerr = interaction.options.getString('tempo');
    let canal = interaction.channel
    const onli = interaction.options.getString('online');
    const embed = new Discord.EmbedBuilder()

    .setTitle("Informações do ausência.", )
    .setAuthor({name: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dynamic: true })})
	.setDescription(' ')
    .setFooter({ text: interaction.guild.name, iconURL: interaction.guild.iconURL({ dynamic: true })})
    .setColor(0x0099FF)
    .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
    .addFields(
        {
            name: `> Motivo`,
            value: `${mot}`,
            inline: false
        },
        {
            name: `> Tempo`,
            value: `${timerr}`,
            inline: false
        },
        {
            name: `> Online`,
            value: `${onli}`,
            inline: false
        }
    )
    interaction.channel.send({ embeds: [embed] }).then( () => {
        interaction.reply({ content: `Olá ${interaction.user}, seu registro foi computado com sucesso.`, ephemeral: true})
    });
    }


  }