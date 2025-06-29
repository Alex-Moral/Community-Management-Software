const { SlashCommandBuilder } = require('discord.js');
const { db } = require('../../data/db.js');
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
        const client = interaction.client;

        try {
            const { data, error } = await db
                .from('member')
                .select('*')
                .eq('UserID', member.id)
                .single();
            if (!data) {
                await interaction.reply(`No info found for ${member.username}.`);
                console.error('No data on user requested.');
                return;
            }
            if (error) throw error;

            const userInfo = data;
            console.log(userInfo.lastContactPerson)
            const lastContact = 'No one';
            if (userInfo.LastContactPerson) {
                lastContact = await client.users.fetch(userInfo.LastContactPerson);
            }
            const memberName = await client.users.fetch(member.id);
            let message =   `User: ${memberName}\n`;
            message +=      `Division: ${userInfo.Div || 'None'}\n`;
            message +=      `Rank: ${userInfo.Rank || 'No'}\n`;
            message +=      `Plays Wild West: ${userInfo.WildWest || 'No'}\n`;
            message +=      `Plays Arcane Odyssey: ${userInfo.ArcaneOdyssey || 'No'}\n`;
            message +=      `Plays Deepwoken: ${userInfo.Deepwoken || 'No'}\n`;
            message +=      `Timezone: ${userInfo.Timezone || 'N/A'}\n`;
            message +=      `EventsAttended: ${userInfo.EventsAttended}\n`;
            message +=      `Last Attendance Date: ${userInfo.LastAttendanceDate || 'N/A'}\n`;
            message +=      `Last Contact Date: ${userInfo.LastContactDate || 'N/A'}\n`;
            message +=      `Last Contact Person: ${lastContact}\n`;
            message +=      `Comment: ${userInfo.Comments || ''}`;

            await interaction.reply(`${message}`);
            console.log('✅ PullInfo.js functioned')
        } 
        catch (err) {
            console.error('❌ PullInfo.js malfunctioned', err.message);
        }
        console.log('PullInfo.js executed');
    },
};

// async function pullInfo(member, interaction) {
    
// }