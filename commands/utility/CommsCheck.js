const { SlashCommandBuilder, Client } = require('discord.js');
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
        const { createClient } = await import('@supabase/supabase-js');
        const db = createClient("supabaseUrL", "supabaseKey");
        const guild = interaction.guild;
        const client = interaction.client;
        
		const number = interaction.options.getInteger('number');

        const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000
        const threshold = new Date(Date.now() - THIRTY_DAYS)
            .toISOString().split('T')[0];

        try {
            if (number < 1) throw new Error('Enter valid number (>0).');
        }
        catch (error) {
            console.error(error);
            await interaction.reply(`${error.message}`);
        }


        const { data, error } = await db
            .from('member')
            .select('UserID')
            .lte('LastContactDate', threshold)
            .lte('LastAttendanceDate', threshold)
            .order('LastContactDate', {ascending: false})
            .limit(number);
        for (let d = 0; d < number; d++) {
            if (error) console.error('Error fetching random member:', error);
            else {
                console.log('Random member fetched:', data[d]);
            }
        }

        let Message = `DM: `;

        for (let d = 0; d < number; d++) {
            if (data[d] !== null && data[d] !== undefined) {
                const member = await client.users.fetch(data[d].UserID);
                console.log(member);
                //const roles = member.roles.cache;
                //if(roles conditionals: !roles.has('1123033790030299157') && roles.has('1387167749989466112')) {
                    Message += `${member}, `;
                //}
            }
        }
        
        await interaction.reply(`${Message}`);
	}
}


//Note, may have to decapitalize all uses of set in this code.  not sure yet

/*if (error) console.error('Error fetching random member:', error);
            else {
                console.log('Random member fetched:', data);
                var fetchedMemberData = data[0];
            }*/

                //var fetchedMemberData = data[0];

                /*if (!member) {
                console.warn(`Member with ID ${userid} not found in the server. skipping & deleting.`);

                const { error } = await supabase
                .from('Member')
                .delete()
                .eq('UserID', userid);

                if (error) console.error(`Error deleting member with UserID ${userid}:`, error);
                else console.log(`Member with UserID ${userid} deleted successfully.`);
                continue;
            }*/

            /*if(set.has(userid) && //already found
            //!roles.has('1123033790030299157') && //doesnt have cross cav role
            //roles.has('1387167749989466112') && //has Missing in action role
            lastAttendanceDate > thirtyDaysAgo && //has been contacted in the past month
            lastContactDate > thirtyDaysAgo) { //has been in an event in the past month
                Loops++;
                console.log("last loop condition true");
                continue;
                console.log("last loop condition true1");
            }
            else {
                set.add(userid);
                Loops = 0;
                Count++;
                console.log("last if condition false");
            }
            console.log(Count);
            console.log(Loops);
            console.log(number);


            let Loops = 0;
        let Count = 0;
        }*/

        /*for(const user of set) {
            Message += `<@${user.username}> `;
            console.log(user);
        }*/
       //const roles = member.roles.cache;
       //const set = new Set();
       //thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
       //const thirtyDaysAgo = new Date();

       //const lastAttendanceDate = new Date(fetchedMemberData.LastAttendanceDate);
       // const lastContactDate = new Date(fetchedMemberData.LastContactDate);