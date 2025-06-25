const { SlashCommandBuilder } = require('discord.js');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

module.exports = {
	data: new SlashCommandBuilder()
		.setName('ping')
		.setDescription('Replies with Pong!'),
	execute(interaction) {
		console.log('ping.js executed');
		interaction.reply('Pong!');
	},
};