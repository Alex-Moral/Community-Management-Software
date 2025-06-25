const { Events } = require('discord.js');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

module.exports = {
	name: Events.ClientReady,
	once: true,
	//lets the dev know the bot is logged in
	execute(client) {
		console.log(`Ready! Logged in as ${client.user.tag}`);
	},
};
