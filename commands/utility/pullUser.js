const { SlashCommandBuilder } = require('discord.js');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

const pool = require('../../data/db');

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
        const member = interaction.options.getUser('member').id;
        const fetchedMember = await client.users.fetch(member);
        try {
		    const res = await pool.query(
        `SELECT * FROM member
        WHERE "UserID" = $1`,
             [member]);
    	     console.log('✅ Query result:', res.rows);

            if (res.rows.length === 0) {
                await interaction.reply(`No info found for ${user.username}.`);
            } else {
                const userInfo = res.rows[0];
                const fetchedUser = await client.users.fetch(userInfo.LastContactPerson);
                const fetchedUser1 = await client.users.fetch(userInfo.UserID);
                 await interaction.reply(`User: ${fetchedUser1}\n
                    Division: ${userInfo.Div || 'None'}\n
                    Rank: ${userInfo.Rank || 'None'}\n
                    Plays Wild West: ${userInfo.WildWest || 'None'}\n
                    Plays Arcane Odyssey: ${userInfo.ArcaneOdyssey || 'None'}\n
                    Plays Deepwoken: ${userInfo.Deepwoken || 'None'}\n
                    Timezone: ${userInfo.Timezone || 'None'}\n
                    Last Attendance Date: ${userInfo.LastAttendanceDate || 'None'}\n
                    Last Contact Date: ${userInfo.LastContactDate || 'N/A'}\n
                    Last Contact Person: ${fetchedUser || 'None'}\n
                    Comment: ${userInfo.Comments || 'None'}`);
      }
  	    } catch (err) {
    	    console.error('❌ change didnt work', err.message);
  	    }
        console.log('pullUser.js executed');
    },
};

