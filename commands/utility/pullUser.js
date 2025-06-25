const { SlashCommandBuilder } = require('discord.js');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

const pool = require('../../data/db');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('pull-user-info')
        .setDescription('Get info about a user!')
        .addUserOption(option =>
            option.setName('user')
                .setDescription(`The user you are getting info about`)
                .setRequired(true)
        ),
    async execute(interaction) {
        const user = interaction.options.getUser('user');
        try {
    	    await pool.query(
        `SELECT * FROM member
        WHERE "UserID" = $1`,
             [user.id]
);
		    const res = pool.query(
        `SELECT * FROM member
        WHERE "UserID" = $1`,
             [user.id]);
    	    console.log('✅ change happened', res.rows);
  	    } catch (err) {
    	    console.error('❌ change didnt work', err.message);
  	    }
        console.log('pullUser.js executed');
        const res = await pool.query(
        `SELECT * FROM member
        WHERE "UserID" = $1`,
             [user.id]);
        interaction.reply(`${res}`);
    },
};