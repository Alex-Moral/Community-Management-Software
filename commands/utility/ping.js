const { SlashCommandBuilder } = require('discord.js');

console.log('!!!');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('ping')
		.setDescription('Replies with Pong!'),
	execute(interaction) {
		console.log('???');
		interaction.reply('Pong!');
	},
};