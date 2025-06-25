//prompt slash command
//wtih username selection options
//insert new contactDate, contactPerson, in row of same userID
//Send message, saying contact completed

const { SlashCommandBuilder } = require('discord.js');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

const pool = require('../../data/db');

(async () => {
  try {
    const res = await pool.query('SELECT NOW()');
    console.log('✅ Connected to PostgreSQL at:', res.rows[0].now);
  } catch (err) {
    console.error('❌ Connection failed:', err.message);
  }
})();

(async () => {
  try {
    const res = await pool.query('SELECT * FROM member');
    console.log('✅ it Works!!', res.rows);
  } catch (err) {
    console.error('❌ it didnt work', err.message);
  }
})();

async function getAllUsers(userid, commandUser) {
  try {
	const today = new Date().toISOString().split('T')[0];
    	await pool.query(
  `UPDATE public.member SET "LastContactDate" = $1 WHERE "UserID" = $2`,
  [today, userid]
);
		await pool.query(
  `UPDATE public.member SET "LastContactPerson" = $1 WHERE "UserID" = $2`,
  [commandUser, userid]
);
		const res = await pool.query(`SELECT * FROM member`);
    	console.log('✅ change happened', res.rows);
  	} catch (err) {
    	console.error('❌ change didnt work', err.message);
  	}
}


module.exports = {
	data: new SlashCommandBuilder()
		.setName('log-contact')
		.setDescription('Log your DMs!')
		.addUserOption(option =>
			option.setName('user')
				.setDescription(`The user you DM'd`)
				.setRequired(true)
	),
	async execute(interaction) {
		const user = interaction.options.getUser('user');
		const commandUser = interaction.user.id;
		console.log(interaction.user.id)
		await getAllUsers(user.id, commandUser);
		console.log('contactUser.js executed');
		interaction.reply(`You DM'd ${interaction.options.getUser('user')}`);
	},
};