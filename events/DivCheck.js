const { Events } = require('discord.js');
const { db } = require('../data/db');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

module.exports = {
    name: Events.GuildMemberUpdate,
    async execute(oldMember, newMember) {
        const MemberID = newMember.user.id;
        const GrandArmy = '1275982807801532416';
        const MIA = '1387167749989466112';
        const Divs = [GrandArmy, MIA];
        
        for(const Div of Divs) {
            const HadRole = oldMember.roles.cache.has(Div);
            const HasRole = newMember.roles.cache.has(Div);
            if(!HadRole && HasRole) {
                try {
                    const {data, error } = await db
                    .from('member')
                    .update({ Div: Div })
                    .eq('UserId', MemberID)

                    if(error) throw error;
                    console.log(`<@${MemberID}> now has ${Div}`);
                }
                catch (err) {
                    console.error(`${Div} was not added to <@${MemberID}>`);
                }
                break;
            }
            else if(HadRole && !HasRole) {
                try {
                    const {data, error } = await db
                    .from('member')
                    .update({ Div: null })
                    .eq('UserId', MemberID)

                    if(error) throw error;
                    console.log(`${Div} has been removed from <@${MemberID}>`);
                }
                catch (err) {
                    console.error(`${Div} was not removed from <@${MemberID}>`);
                }
                break;
            }
        }
    }
}