const { SlashCommandBuilder } = require('discord.js');
const db = require('../../data/db.js');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

module.exports = {
	data: new SlashCommandBuilder()
	.setName('comms-check')
	.setDescription('check for a specified amount of users to dm')

    .addIntegerOption(option =>
    option.setName('number')
        .setDescription('how many users you want to contact')
        .setRequired(true)),

	async execute(interaction) {
		const number = interaction.options.getInteger('number');
        const Set = new Set();
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        let Loops = 0;
        let Count = 0;

        try {
            if (number < 1) throw new Error('Enter valid number (>0).');
        }
        catch (error) {
            console.error(error);
            await interaction.reply(`${error.message}`);
        }

        while(Count < number || Loops < 10) {
            const { data, error } = await db
            .from('Member')
            .select('UserID, LastAttendanceDate, LastContantDate')
            .order('random')
            .limit(1);
            if (error) console.error('Error fetching random member:', error);
            else {
                console.log('Random member fetched:', data);
                const fetchedMemberData = data[0];
            }

            const userid = fetchedMemberData.UserID;
            const lastAttendanceDate = new Date(fetchedMemberData.LastAttendanceDate);
            const lastContactDate = new Date(fetchedMemberData.LastContantDate);
            const roles = member.roles.cache;
            const member = await guild.members.fetch(userid);

            if (!member) {
                console.warn(`Member with ID ${userid} not found in the server. skipping & deleting.`);

                const { error } = await supabase
                .from('Member')
                .delete()
                .eq('UserID', userid);

                if (error) console.error(`Error deleting member with UserID ${userid}:`, error);
                else console.log(`Member with UserID ${userid} deleted successfully.`);
                continue;
            }

            if(Set.has(userid) || //already found
            !roles.has('1123033790030299157') || //doesnt have cross cav role
            roles.has('1387167749989466112') || //has Missing in action role
            lastAttendanceDate > thirtyDaysAgo || //has been contacted in the past month
            lastContactDate > thirtyDaysAgo) { //has been in an event in the past month
                Loops++;
                continue;
            }
            else {
                Set.add(userid);
                Loops = 0;
                Count++;
            }
        }

        let Message = `DM: `;
        for(const user of Set) Message += `<@${user}> `;
        await interaction.reply(`${Message}`);
	},
};
