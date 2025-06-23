//prompt slash command
//wtih username selection options
//insert new contactDate, contactPerson, in row of same userID
//Send message, saying contact completed

const { SlashCommandBuilder } = require('discord.js');

console.log('contactUser.js Loaded!');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('log-contact')
		.setDescription('Log your DMs!')
		.addUserOption(option =>
			option.setName('user')
				.setDescription(`The user you DM'd`)
				.setRequired(true)
	),
	execute(interaction) {
		const user = interaction.options.getUser('user');
		console.log('contactUser.js executed');
		interaction.reply(`You DM'd ${interaction.options.getUser('user')}`);
	},
};
