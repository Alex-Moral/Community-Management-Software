const { Events } = require('discord.js');
const { db } = require('../data/db');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

module.exports = {
    name: Events.GuildMemberRemove,
    async execute(interaction) {
        if (newMember.user.bot) return;
        
        const MemberID = interaction.id;
        const MemberName = newMember.user.username;

        try {
            const { error } =  await db
            .from('member')
            .delete()
            .eq('UserID', MemberID);

            if(error) throw error;
            console.log(`${MemberName} left the server & their row has been deleted`);
        }
        catch (err) {
            console.error(`${MemberName} left the server & their row HAS NOT been deleted`, err);
        }
    }
}