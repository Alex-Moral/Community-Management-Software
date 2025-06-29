const { Events } = require('discord.js');
const { db } = require('../data/db');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

module.exports = {
    name: Events.GuildMemberUpdate,
    async execute(oldMember, newMember) {
        if (newMember.user.bot) return;

        const CrossCav = '1123033790030299157';
        const HadRole = oldMember.roles.cache.has(CrossCav);
        const HasRole = newMember.roles.cache.has(CrossCav);
        const MemberID = newMember.user.id;
        const MemberName = newMember.user.username;
        
        if(!HadRole && HasRole) {
            try {
                const { error } = await db
                .from('member')
                .insert({ UserId: MemberID });

                if(error) throw error;
                console.log(`${MemberName} has been added to the db!`);
            }
            catch (err) {
                console.error(`${MemberName} HAS NOT been added to the db, ${err}`);
            }
        }
    }
}