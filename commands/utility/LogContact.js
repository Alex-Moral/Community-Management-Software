const { SlashCommandBuilder } = require('discord.js');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

const pool = require('../../data/db');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('log-contact')
		.setDescription('Log your DMs!')
		.addUserOption(option =>
			option.setName('member')
				.setDescription(`The member you DM'd`)
				.setRequired(true)
	),
	async execute(interaction) {
		const member = interaction.options.getUser('member').id;
		const user = interaction.user.id;
		await logContact(member, user);
		interaction.reply(`You DM'd ${member}`);
		console.log('LogContact.js executed');
	},
};

async function logContact(member, user) {
  try {
	const today = new Date().toISOString().split('T')[0];
    await pool.query(
  		`UPDATE public.member 
		SET "LastContactDate" = $1 
		WHERE "UserID" = $2`,
  		[today, member]);
	await pool.query(
  		`UPDATE public.member 
		SET "LastContactPerson" = $1 
		WHERE "UserID" = $2`,
  		[user, member]);
    	console.log('✅ LogContact.js functioned');
  	} catch (err) {
    	console.error('❌ LogContact.js malfunctioned', err.message);
  	}
}