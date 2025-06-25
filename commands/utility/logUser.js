const { SlashCommandBuilder } = require('discord.js');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

const pool = require('../../data/db');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('log-user-info')
        .setDescription('Make a comment about a user!')
        .addUserOption(option =>
            option.setName('user')
                .setDescription(`The user you are commenting about`)
                .setRequired(true)
        )
        .addStringOption(option =>
            option.setName('comment')
                .setDescription('The comment you want to make')
                .setRequired(true)
        ),
    async execute(interaction) {
        const user = interaction.options.getUser('user');
        const comment = interaction.options.getString('comment')
        try {
    	    await pool.query(
        `UPDATE public.member SET "Comments" = $1 WHERE "UserID" = $2`,
             [comment, user.id]
);
		    const res = await pool.query(`SELECT * FROM member`);
    	    console.log('✅ change happened', res.rows);
  	    } catch (err) {
    	    console.error('❌ change didnt work', err.message);
  	    }
        console.log('logUser.js executed');
        interaction.reply(`You commented ${user} as ${comment}`);
    },
};