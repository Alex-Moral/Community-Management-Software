const { SlashCommandBuilder } = require('discord.js');
const db = require('../../data/db');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers, GatewayIntentBits.GuildMessages],
});

client.login('token');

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
		const res = await db.query(
        `SELECT * FROM member
        WHERE "UserID" = $1`,
        [member.id]);
    	console.log('✅ Query result:', res.rows);
        if (res.rows.length === 0) {
            await interaction.reply(`No info found for ${member.username}.`);
        } else {
            const userInfo = res.rows[0];
            const lastContact = await client.users.fetch(userInfo.LastContactPerson);
            const memberName = await client.users.fetch(member.id);
            await interaction.reply(
            `User: ${memberName}\n
            Division: ${userInfo.Div || 'None'}\n
            Rank: ${userInfo.Rank || 'No'}\n
            Plays Wild West: ${userInfo.WildWest || 'No'}\n
            Plays Arcane Odyssey: ${userInfo.ArcaneOdyssey || 'No'}\n
            Plays Deepwoken: ${userInfo.Deepwoken || 'No'}\n
            Timezone: ${userInfo.Timezone || 'N/A'}\n
            Last Attendance Date: ${userInfo.LastAttendanceDate || 'N/A'}\n
            Last Contact Date: ${userInfo.LastContactDate || 'N/A'}\n
            Last Contact Person: ${lastContact || 'No one'}\n
            Comment: ${userInfo.Comments || ''}`);
        }
        console.log('✅ PullInfo.js functioned')
  	} catch (err) {
        console.error('❌ PullInfo.js malfunctioned', err.message);
  	}
}