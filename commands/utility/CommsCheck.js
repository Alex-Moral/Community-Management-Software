const { SlashCommandBuilder } = require('discord.js');
const { db } = require('../../data/db.js');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

module.exports = {
	data: new SlashCommandBuilder()
	.setName('comms-check')
	.setDescription('check for a specified amount of users to dm')

    .addIntegerOption(option =>
    option.setName('number')
        .setDescription('how many users you want to contact')
        .setRequired(true))

    .addStringOption(option =>
            option.setName('game')
                .setDescription('the game you are DMing for')
                .setRequired(false)
                .addChoices(
                    { name: 'arcane-odyssey', value: 'ArcaneOdyssey' },
                    { name: 'deepwoken', value: 'Deepwoken' },
                    { name: 'the-wild-west', value: 'WildWest' },
                    { name: 'game-night', value: 'GameNight' }
                ))

    .addStringOption(option =>
            option.setName('div')
                .setDescription('division you are DMing for')
                .setRequired(false)
                .addChoices(
                    { name: 'grand-army', value: '1275982807801532416' }
                )),

	async execute(interaction) {
		const number = interaction.options.getInteger('number');
        const game = interaction.options.getString('game');
        const div = interaction.options.getString('div');
        const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000
        const threshold = new Date(Date.now() - THIRTY_DAYS)
            .toISOString().split('T')[0];

        
        if (number < 1) {
            console.error(`Input must be > 0`);
            await interaction.reply(`Input must be > 0`);
            return;
        }
        
        if (div && game) {
            const { data, error } = await db
            .from('member')
            .select('UserID')
            .eq('Div', div)
            .eq(game, true)
            .lte('LastAttendanceDate', threshold)
            .lte('LastContactDate', threshold)
            .order('LastContactDate', {ascending: true})
            .limit(number);
            if(error) {
                console.error(`Error fetching member from db`);
                return;
            }
            let Message = `DM: `;
            for(const member of data) {
                const memberID = member?.UserID;
                    if (memberID) {
                        Message += `<@${memberID}> `;
                        console.log(`${memberID} added to the message!`)
                    }
                    else {
                        console.warn(`Member ID missing`, member)
                        continue;
                    }
                console.log(`Random member ${memberID} fetched`);
            }
            await interaction.reply(`${Message}`);
        } else if (div) {
            const { data, error } = await db
            .from('member')
            .select('UserID')
            .eq('Div', div)
            .lte('LastAttendanceDate', threshold)
            .lte('LastContactDate', threshold)
            .order('LastContactDate', {ascending: true})
            .limit(number);
            if(error) {
                console.error(`Error fetching member from db`);
                return;
            }
            //make these let Message . . . blocks of code a function.  add const data as a parameter
            let Message = `DM: `;
            for(const member of data) {
                    const memberID = member?.UserID;
                    if (memberID) {
                        Message += `<@${memberID}> `;
                        console.log(`${memberID} added to the message!`)
                    }
                    else {
                        console.warn(`Member ID missing`, member)
                        continue;
                    }
                console.log(`Random member ${memberID} fetched`);
            }
            await interaction.reply(`${Message}`);
        } else if (game) {
            const { data, error } = await db
            .from('member')
            .select('UserID')
            .eq(game, true)
            .lte('LastAttendanceDate', threshold)
            .lte('LastContactDate', threshold)
            .order('LastContactDate', {ascending: true})
            .limit(number);
            if(error) {
                console.error(`Error fetching member from db`);
                return;
            }
            let Message = `DM: `;
            for(const member of data) {
                const memberID = member?.UserID;
                if (memberID) {
                    Message += `<@${memberID}> `;
                    console.log(`${memberID} added to the message!`)
                }
                else {
                    console.warn(`Member ID missing`, member)
                    continue;
                }
                console.log(`Random member ${memberID} fetched`);
            }
            await interaction.reply(`${Message}`);
        } else {
            const { data, error } = await db
            .from('member')
            .select('UserID')
            .lte('LastAttendanceDate', threshold)
            .lte('LastContactDate', threshold)
            .order('LastContactDate', {ascending: true})
            .limit(number);
            if(error) {
                console.error(`Error fetching member from db`);
                return;
            }
            let Message = `DM: `;
            for(const member of data) {
                const memberID = member?.UserID;
                if (memberID) {
                    Message += `<@${memberID}> `;
                    console.log(`${memberID} added to the message!`)
                }
                else {
                    console.warn(`Member ID missing`, member)
                    continue;
                }
                console.log(`Random member ${memberID} fetched`);
            }
            await interaction.reply(`${Message}`);
        }
    }
}

        // for (let d = 0; d < number; d++) {
            
        //         //  = await client.users.fetch(data[d].UserID);
        //         console.log(member);
        //         //const roles = member.roles.cache;
        //         //if(roles conditionals: !roles.has('1123033790030299157') && roles.has('1387167749989466112')) {
                    
        //         //}
        //     }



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