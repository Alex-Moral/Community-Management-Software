const {Client, Collection, Events, GatewayIntentBits, MessageFlags} = require("discord.js");
const {token} = require("./config/config.json");

const client = new Client({intents: [GatewayIntentBits.Guilds] });

const fs = require('node:fs');
const path = require('node:path');

client.commands = new Collection();

client.once(Events.ClientReady, readyClient => {
	console.log(`Ready! Logged in as ${readyClient.user.tag}`);
});

client.login(token);