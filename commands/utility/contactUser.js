//prompt slash command
//wtih username selection options
//insert new contactDate, contactPerson, in row of same userID
//Send message, saying contact completed

const { SlashCommandBuilder } = require('discord.js');

console.log('contactUser.js Loaded!');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('log-contact')
		.setDescription('Log your DMs!'),
	execute(interaction) {
		console.log('contactUser.js executed');
		interaction.reply('It worked!');
	},
};