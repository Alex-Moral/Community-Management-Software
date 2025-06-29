const { SlashCommandBuilder } = require('discord.js');
const { db } = require('../../data/db.js');
const path = require('path');

/*const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
    ],
})*/

console.log(`${path.basename(__filename)} Loaded!`);

module.exports = {
	data: new SlashCommandBuilder()
	.setName('initialize')
	.setDescription('initially auto-generates entire database for the server'),
    async execute(interaction) {
        const client = interaction.client;
        await interaction.deferReply();
        const guild = interaction.guild;
        await guild.members.fetch();
        const members = guild.members.cache;
        // 5) You can now iterate:
        members.forEach(member => {
            console.log(member.id, member.user.username, member.roles.cache.map(r => r.name));
            // …or build your database logic…
            initialize(member);
        });
        await interaction.editReply(`✅ Loaded ${members.size} members into the database.`);
    }
}

async function initialize(member) {
    try {
        const THIRTY_ONE_DAYS = 31 * 24 * 60 * 60 * 1000
        const threshold = new Date(Date.now() - THIRTY_ONE_DAYS)
            .toISOString().split('T')[0];
        const { data, error } = await db
            .from('member')
            .upsert({
                UserID: member.id,
                LastContactDate: threshold
            })
            .select();
        if (error) throw error;
        console.log(member.id);
        console.log('✅ PullInfo.js functioned');
    } catch (err) {
        console.error('❌ initialize.js malfunctioned', err.message);
    }
}