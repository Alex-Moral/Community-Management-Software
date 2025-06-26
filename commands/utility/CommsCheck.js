const { SlashCommandBuilder } = require('discord.js');
const db = require('../../data/db');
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
            const res = await db.query('SELECT userID, LastAttendanceDate, LastContantDate FROM Member ORDER BY RANDOM() LIMIT 1');
            const userid = res.rows[0].UserID;
            const lastAttendanceDate = new Date(res.rows[0].lastattendancedate);
            const lastContactDate = new Date(res.rows[0].lastcontantdate);
            const roles = member.roles.cache;
            const member = await guild.members.fetch(userid);

            if (!member) {
                console.warn(`Member with ID ${userid} not found in the server. skipping & deleting.`);
                await db.query('DELETE FROM Member WHERE UserID = $1', [userid]);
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
        for(const user of Set) {
            Message += `<@${user}> `;
        }
        await interaction.reply(`${Message}`);
	},
};
