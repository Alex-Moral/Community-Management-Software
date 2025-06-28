const { Events } = require('discord.js');
const { db } = require('../data/db');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

module.exports = {
    name: Events.GuildMemberUpdate,
    async execute(oldMember, newMember) {
        const MemberID = newMember.user.id;
        const games = {
            'ArcaneOdyssey': '1266097155421241498',
            'Deepwoken': '1266097152480776242',
            'WildWest': '1266097154087452743'
        };
        
        for(const [gameName, roleId] of Object.entries(games)) {
            const HadRole = oldMember.roles.cache.has(roleId);
            const HasRole = newMember.roles.cache.has(roleId);
            if(!HadRole && HasRole) {
                try {
                    const { error } = await db
                    .from('member')
                    .update({ [gameName]: true })
                    .eq('UserId', MemberID)

                    if(error) throw error;
                    console.log(`<@${MemberID}> now has ${gameName} role!`);
                }
                catch (err) {
                    console.error(`${gameName} was not added to <@${MemberID}>`);
                }
                break;
            }
            else if(HadRole && !HasRole) {
                try {
                    const { error } = await db
                    .from('member')
                    .update({ [gameName]: false })
                    .eq('UserId', MemberID)

                    if(error) throw error;
                    console.log(`${gameName} has been removed from <@${MemberID}>`);
                }
                catch (err) {
                    console.error(`${gameName} was not removed from <@${MemberID}>`);
                }
                break;
            }
        }
    }
}