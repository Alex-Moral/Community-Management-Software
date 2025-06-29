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
        const roleNames = member.roles.cache.map(r => r.name);
        const THIRTY_ONE_DAYS = 31 * 24 * 60 * 60 * 1000
        const threshold = new Date(Date.now() - THIRTY_ONE_DAYS)
            .toISOString().split('T')[0];
        const { data, error } = await db
            .from('member')
            .upsert({
                UserID: member.id,
                LastContactDate: threshold,
                LastAttendanceDate: threshold
            })
            .select();
        if (error) throw error;
        if (roleNames.includes('Arcane Odyssey')) {
            const { data, error } = await db
                .from('member')
                .update({ArcaneOdyssey: true})
                .eq('UserID', member.id);
            if (error) throw error;
        }
        if (roleNames.includes('Wild West')) {
            const { data, error } = await db
                .from('member')
                .update({WildWest: true})
                .eq('UserID', member.id);
            if (error) throw error;
        }
        if (roleNames.includes('Deepwoken')) {
            const { data, error } = await db
                .from('member')
                .update({Deepwoken: true})
                .eq('UserID', member.id);
            if (error) throw error;
        }
        if (roleNames.includes('Gamenights')) {
            const { data, error } = await db
                .from('member')
                .update({GameNight: true})
                .eq('UserID', member.id);
            if (error) throw error;
        }
        if (roleNames.includes('Lord') || roleNames.includes('Captain') || roleNames.includes('Knight')) {
            const { data, error } = await db
                .from('member')
                .update({EventsAttended: 8})
                .eq('UserID', member.id);
            if (error) throw error;
            if (roleNames.includes('Lord')) {
                const { data, error } = await db
                    .from('member')
                    .update({Rank: 'Lord'})
                    .eq('UserID', member.id);
                if (error) throw error;
            } else if (roleNames.includes('Captain')) {
                const { data, error } = await db
                    .from('member')
                    .update({Rank: 'Captain'})
                    .eq('UserID', member.id);
                if (error) throw error;
            } else {
                const { data, error } = await db
                    .from('member')
                    .update({Rank: 'Captain'})
                    .eq('UserID', member.id);
                if (error) throw error;
            }
        } else if (roleNames.includes('Squire')) {
            const { data, error } = await db
                .from('member')
                .update({EventsAttended: 7, Rank: 'Squire'})
                .eq('UserID', member.id);
            if (error) throw error;
        } else if (roleNames.includes('Militia')) {
            const { data, error } = await db
                .from('member')
                .update({EventsAttended: 3, Rank: 'Militia'})
                .eq('UserID', member.id);
            if (error) throw error;
        } else if (roleNames.includes('Recruit')) {
            const { data, error } = await db
                .from('member')
                .update({EventsAttended: 1, Rank: 'Recruit'})
                .eq('UserID', member.id);
            if (error) throw error;
        }
        if (roleNames.includes('Grand Army')) {
            const { data, error } = await db
                .from('member')
                .update({Div: 'GrandArmy'})
                .eq('UserID', member.id);
            if (error) throw error;
        } else if (roleNames.includes('MIA')) {
            const { data, error } = await db
                .from('member')
                .update({Div: 'MIA'})
                .eq('UserID', member.id);
            if (error) throw error;
        }
        console.log(member.id);
        console.log('✅ PullInfo.js functioned');
    } catch (err) {
        console.error('❌ initialize.js malfunctioned', err.message);
    }
}