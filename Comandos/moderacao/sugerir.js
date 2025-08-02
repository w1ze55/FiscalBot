const Discord = require("discord.js")

module.exports = {
  name: "sugerir", // Coloque o nome do comando
  description: "Faça sua sugestão.", // Coloque a descrição do comando
  type: Discord.ApplicationCommandType.ChatInput,
  options: [
    {
        name: "sugestão",
        description: "Digite aqui:",
        type: Discord.ApplicationCommandOptionType.String,
        required: true,
    }
],

  run: async (client, interaction) => {

    let canal = interaction.guild.channels.cache.get("759657331977093143") // Canal de sugestões do servidor
    if (!canal) {
        interaction.reply(`Olá ${interaction.user}, o canal de sugestões ainda não foi configurado no script!`)
    } else {
        let sugestao = interaction.options.getString("sugestão");
        let user = interaction.user.username
        let embed = new Discord.EmbedBuilder()
        .setColor("Random")
        .setAuthor({ name: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dynamic: true }) })
        .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
        .setTitle("Nova sugestão!")
        .setDescription(`\n${sugestao}`)
        .setFooter({text: `Sugestão de ${user}`, iconURL: `https://th.bing.com/th/id/OIP.IDQTycosy5cE2Y2XsfwxswHaFk?pid=ImgDet&rs=1`});

        canal.send({ embeds: [embed] }).then( () => {
            interaction.reply({ content: `Olá ${interaction.user}, sua sugestão foi publicada em ${canal} com sucesso.`, ephemeral: true})
        }).catch( () => {
            interaction.reply({ content: `Ops ${interaction.user}, algo deu errado!`, ephemeral: true })
        })
    }


  }
}