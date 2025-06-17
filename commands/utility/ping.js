const { SlashCommandBuilder } = require('discord.js');

console.log('ping.js Loaded!');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('ping')
		.setDescription('Replies with Pong!'),
	execute(interaction) {
		console.log('ping.js executed');
		interaction.reply('Pong!');
	},
};