const { SlashCommandBuilder } = require('discord.js');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

const command = new SlashCommandBuilder()
  .setName('greet')
  .setDescription('Send a greeting to a user!')
  .addUserOption(option =>
    option.setName('target')
      .setDescription('The user you want to greet')
      .setRequired(true)
  );

module.exports = {
  data: command,
  async execute(interaction) {
    const user = interaction.options.getUser('target');
    await interaction.reply(`👋 Hello, ${user.username}!`);
  },
};