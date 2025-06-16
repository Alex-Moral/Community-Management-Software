const {Client} = require("discord.js");
const {token} = require("./config/config.json");

const client = new Client({intents: []});

client.login(token);