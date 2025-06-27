const { SlashCommandBuilder } = require('discord.js');
const db = require('../../data/db');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

module.exports = {
    data: new SlashCommandBuilder()
        .setName('pull-info')
        .setDescription('Get info about a member!')
        .addUserOption(option =>
            option.setName('member')
                .setDescription(`The member you are getting info about`)
                .setRequired(true)
        ),
    async execute(interaction) {
        const member = interaction.options.getUser('member');
        pullInfo(member, interaction);
        console.log('PullInfo.js executed');
    },
};

async function pullInfo(member, interaction) {
    try {
        const client = interaction.client;
        const { createClient } = await import ('@supabase/supabase-js');
	    const db = createClient(
		    'supabaseUrL',
		    'supabaseKey'
	    )
		const { data, error } = await db
        //(`SELECT * FROM member WHERE "UserID" = $1`, [member.id]);
        .from('member')
        .select('*')
        .eq('UserID', member.id)
        .single();
        console.log(data);
        console.log(member.id);
        if (error) {
            throw error;
        }
        if (!data) {
            return interaction.reply(`No info found for ${member.username}.`);
        } else {
            const userInfo = data;
            console.log(userInfo.LastContactPerson.toString());
            //782307359309430845
            const lastContact = await client.users.fetch(userInfo.LastContactPerson);
            const memberName = await client.users.fetch(member.id);
            let message =   `User: ${memberName}\n`;
            message +=      `Division: ${userInfo.Div || 'None'}\n`;
            message +=      `Rank: ${userInfo.Rank || 'No'}\n`;
            message +=      `Plays Wild West: ${userInfo.WildWest || 'No'}\n`;
            message +=      `Plays Arcane Odyssey: ${userInfo.ArcaneOdyssey || 'No'}\n`;
            message +=      `Plays Deepwoken: ${userInfo.Deepwoken || 'No'}\n`;
            message +=      `Timezone: ${userInfo.Timezone || 'N/A'}\n`;
            message +=      `Last Attendance Date: ${userInfo.LastAttendanceDate || 'N/A'}\n`;
            message +=      `Last Contact Date: ${userInfo.LastContactDate || 'N/A'}\n`;
            message +=      `Last Contact Person: ${lastContact || 'No one'}\n`;
            message +=      `Comment: ${userInfo.Comments || ''}`;

            await interaction.reply(`${message}`);
        }
        console.log('✅ PullInfo.js functioned')
  	} catch (err) {
        console.error('❌ PullInfo.js malfunctioned', err.message);
  	}
}