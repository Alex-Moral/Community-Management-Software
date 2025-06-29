const { Events } = require('discord.js');
const { db } = require('../data/db');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

module.exports = {
    name: Events.GuildMemberUpdate,
    async execute(oldMember, newMember) {
        if (newMember.user.bot) return;

        const MemberID = newMember.user.id;
        const MemberName = newMember.user.username;
        const Divs = {
            'GrandArmy' : '1275982807801532416',
            'MIA' : '1387167749989466112'
        };
        
        for(const [DivName, DivID] of Divs)  {
            const HadRole = oldMember.roles.cache.has(DivID);
            const HasRole = newMember.roles.cache.has(DivID);
            if(!HadRole && HasRole) {
                try {
                    const { error } = await db
                    .from('member')
                    .update({ Div: DivName })
                    .eq('UserId', MemberID);

                    if(error) throw error;
                    console.log(`${MemberName}> now has ${DivName} role`);
                }
                catch (err) {
                    console.error(`${DivName} was not added to ${MemberName}, ${err}`);
                }
                break;
            }
            else if(HadRole && !HasRole) {
                try {
                    const { error } = await db
                    .from('member')
                    .update({ Div: null })
                    .eq('UserId', MemberID);

                    if(error) throw error;
                    console.log(`${DivName} has been removed from ${MemberName}`);
                }
                catch (err) {
                    console.error(`${DivName} was not removed from ${MemberName}, ${err}`);
                }
                break;
            }
        }
    }
}