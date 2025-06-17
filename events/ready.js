const { Events } = require('discord.js');

console.log('ready.js loaded!');

module.exports = {
	name: Events.ClientReady,
	once: true,
	//lets the dev know the bot is logged in
	execute(client) {
		console.log(`Ready! Logged in as ${client.user.tag}`);
	},
};
