const { SlashCommandBuilder } = require('discord.js');
const { db } = require('../../data/db');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

module.exports = {
    data: new SlashCommandBuilder()
        .setName('log-comment')
        .setDescription('Make a comment about a user!')
        .addUserOption(option =>
            option.setName('member')
                .setDescription(`The member you are commenting about`)
                .setRequired(true)
        )
        .addStringOption(option =>
            option.setName('comment')
                .setDescription('The comment you want to make')
                .setRequired(true)
        ),
    async execute(interaction) {
        const member = interaction.options.getUser('member');
        const comment = interaction.options.getString('comment')
        logComment(member.id,comment,interaction);
        interaction.reply(`You commented ${member} as "${comment}"`);
        console.log('LogComment.js executed');
    },
};

async function logComment(member,comment,interaction) {
    try {
    	/*
            `UPDATE public.member 
            SET "Comments" = $1 
            WHERE "UserID" = $2`,
            [comment, member.id]);
            */
		const { data, error } = await db
            .from('member')
            .update({Comments: comment})
            .eq('UserID', member);

        if (error) {
            throw error;
        }
        //await interaction.editReply(`You commented <@${member.id}> as “${comment}”`);
        console.log('✅ LogComment.js functioned');
  	} catch (err) {
    	console.error('❌ LogComment.js malfunctioned', err.message);
  	}
}