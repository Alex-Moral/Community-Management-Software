const { SlashCommandBuilder } = require('discord.js');
const { db } = require('../data/db.js');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

module.exports = {
	data: new SlashCommandBuilder()
	.setName('check-rank')
	.setDescription('check for a specified amount of users to dm')
    
    .addStringOption
    .setName('one-member')
    .setDescription('check and update the rank of one or more members')
    .require(false)

    .addBooleanOption
    .setName('all-members')
    .setDescription('check rank for all members')
    .require(false),
    async execute(interaction) {
        const OneMember = interaction.options.getString('one-user');
        const AllMembers = interaction.options.getboolean('all-users');
        const Roles = {
            'Recruit' : 1,
            'Militia' : 3,
            'Squire' : 7
        };


        if(OneMember) {
            const userMentionRegex = /<@!?(\d+)>/g;
            let match;
            while ((match = userMentionRegex.exec(OneMember)) !== null) {
                const userId = match[1];
                const { data, error } = await db
                .from('member')
                .select('Rank, EventsAttended')
                .eq('UserID', userId);
                if(error) {
                    console.error(`Could not fetch data: ${error}`);
                    interaction.reply(`Database Error: ${error}`);
                    return;
                }
            }
        }
        else if(AllMembers) {
            
        }
        else {
            interaction.reply('Please select an option');
            console.error('User did not select an option');
            return;
        }
    }
}