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
        //tells discord that this command is going to need longer than 3 seconds
        await interaction.deferReply();

        //preliminary stuff
        const client = interaction.client;
        const guild = interaction.guild;
        await guild.members.fetch();
        const members = guild.members.cache.filter(member => !member.user.bot);
        // iterates through all members 
        members.forEach(member => {
            //we should comment this console.log out before we do the real deal
            //otherwise terminal is gonna explode lol
            console.log(member.id, member.user.username, member.roles.cache.map(r => r.name));
            // database logic
            if(!member.roles.cache.map(r => r.name).includes('Ally')) {
                initialize(member);
            }
        });
        await interaction.editReply(`✅ Loaded ${members.size} members into the database.`);
    }
}

async function initialize(member) {
    try {
        //a map of the names of every role member has
        const roleNames = member.roles.cache.map(r => r.name);
        //calculates the exact date thirty one days ago
        const THIRTY_ONE_DAYS = 15 * 24 * 60 * 60 * 1000
        const threshold = new Date(Date.now() - THIRTY_ONE_DAYS)
            .toISOString().split('T')[0];
        //places member onto database with contact/attendance date set to 31 days ago
        //if member is already there, it will only replace the dates
        if (!roleNames.includes('Ally') && roleNames.includes('Cross Cavalry')) {
            const { error } = await db
                .from('member')
                .upsert({
                    UserID: member.id,
                    LastContactDate: threshold,
                    LastAttendanceDate: threshold
                })
                .select();
            if (error) throw error;
        //next 3 if statements fill the game role columns
            if (roleNames.includes('Arcane Odyssey')) {
                const { error } = await db
                    .from('member')
                    .update({ArcaneOdyssey: true})
                    .eq('UserID', member.id);
                if (error) throw error;
            }
            if (roleNames.includes('Wild West')) {
            const { error } = await db
                .from('member')
                .update({WildWest: true})
                .eq('UserID', member.id);
            if (error) throw error;
            }
            if (roleNames.includes('Deepwoken')) {
                const { error } = await db
                    .from('member')
                    .update({Deepwoken: true})
                    .eq('UserID', member.id);
                if (error) throw error;
            }
            if (roleNames.includes('Gamenights')) {
                const { error } = await db
                    .from('member')
                    .update({GameNight: true})
                    .eq('UserID', member.id);
                if (error) throw error;
            }
        //next set of if statements set up rank columns, with proper events attended number
            /*if (roleNames.includes('Lord') || roleNames.includes('Captain') || roleNames.includes('Knight')) {
                const { error } = await db
                    .from('member')
                    .update({EventsAttended: 8})
                    .eq('UserID', member.id);
                if (error) throw error;
                if (roleNames.includes('Lord')) {
                    const { error } = await db
                        .from('member')
                        .update({Rank: 'Lord'})
                        .eq('UserID', member.id);
                    if (error) throw error;
                } else if (roleNames.includes('Captain')) {
                    const { error } = await db
                        .from('member')
                        .update({Rank: 'Captain'})
                        .eq('UserID', member.id);
                    if (error) throw error;
                } else {
                    const { error } = await db
                        .from('member')
                        .update({Rank: 'Knight'})
                        .eq('UserID', member.id);
                    if (error) throw error;
                }
            } else if (roleNames.includes('Squire')) {
                const { error } = await db
                    .from('member')
                    .update({EventsAttended: 7, Rank: 'Squire'})
                    .eq('UserID', member.id);
                if (error) throw error;
            } else if (roleNames.includes('Militia')) {
                const { error } = await db
                    .from('member')
                    .update({EventsAttended: 3, Rank: 'Militia'})
                    .eq('UserID', member.id);
                if (error) throw error;
            } else if (roleNames.includes('Recruit')) {
                const { error } = await db
                    .from('member')
                    .update({EventsAttended: 1, Rank: 'Recruit'})
                    .eq('UserID', member.id);
                if (error) throw error;
            }*/
        //same thing, but for divs
            if (roleNames.includes('Active')) {
                const { error } = await db
                    .from('member')
                    .update({Activity: 'Active'})
                    .eq('UserID', member.id);
                if (error) throw error;
            } else if (roleNames.includes('DM for events')) {
                const { error } = await db
                    .from('member')
                    .update({Activity: 'DM'})
                    .eq('UserID', member.id);
                if (error) throw error;
            } else if (roleNames.includes('Inactivity Notice')) {
                const { error } = await db
                    .from('member')
                    .update({Activity: 'InactiveNotice'})
                    .eq('UserID', member.id);
                if (error) throw error;
            } else if (roleNames.includes('Retired')) {
                const { error } = await db
                    .from('member')
                    .update({Activity: 'Retired'})
                    .eq('UserID', member.id);
                if (error) throw error;
            } else if (roleNames.includes('MIA')) {
                const { error } = await db
                    .from('member')
                    .update({Activity: 'MIA'})
                    .eq('UserID', member.id);
                if (error) throw error;
            } else {
                const { error } = await db
                    .from('member')
                    .update({Activity: 'None'})
                    .eq('UserID', member.id);
                if (error) throw error;
            }
        }   
        console.log(member.id);
        console.log('✅ initialize.js functioned');
    } catch (err) {
        console.error('❌ initialize.js malfunctioned', err);
    }
}