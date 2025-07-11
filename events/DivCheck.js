const { Events } = require('discord.js');
const { db } = require('../data/db');
const Vars = require('../utils/events/MemberChecks');
const OldNew = require('../utils/events/OldNewMemberChecks');
const { CheckOther } = require('../utils/events/CheckOther');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

module.exports = {
    name: Events.GuildMemberUpdate,
    async execute(oldMember, newMember) {
        const check = Vars(newMember);
        const OldNewCheck = OldNew(oldMember, newMember);
        if (!OldNewCheck.rolesChanged) return;
        if (check.IsBot) return;
        if (check.HasAlly) return;
        if (check.HasVisitor) return;
        if (check.HasDiplomat) return;
        if (check.HasForeigner) return;

        const Divs = new Map([
            ['GrandArmy', '1275982807801532416']
        ]);

        for(const [DivName, DivID] of Divs)  {
            const HadRole = oldMember.roles.cache.has(DivID);
            const HasRole = newMember.roles.cache.has(DivID);
           if(HadRole && HasRole) continue;
            else if(!HadRole && !HasRole) continue;
            
            else if(!HadRole && HasRole) {
                try {
                    const { error } = await db
                    .from('member')
                    .update({ 'Div': DivName })
                    .eq('UserID', check.MemberID);

                    if(error) throw error;
                    console.log(`${check.MemberName} now has ${DivName} role`);
                }
                catch (err) {
                    console.error(`${DivName} was not added to ${check.MemberName}`, err);
                }
                break;
            }
            else if(HadRole && !HasRole && CheckOther(oldMember, Divs, DivID)) {
                try {
                    const { error } = await db
                    .from('member')
                    .update({ 'Div': 'None' })
                    .eq('UserID', check.MemberID);

                    if(error) throw error;
                    console.log(`${DivName} has been removed from ${check.MemberName}`);
                }
                catch (err) {
                    console.error(`${DivName} was not removed from ${check.MemberName}:`, err);
                }
                break;
            }
        }
    }
}