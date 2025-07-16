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

        const Activity = new Map([
            ['DM', '1392178622571483298'],
            ['Active', '1392176693225066689'],
            ['InactiveNotice', '1392176791371649175'],
            ['Retired', '1389701442746585108'],
            ['MIA', '1289380578436845568']
        ]);

        for(const [Name, RoleID] of Activity)  {
            const HadRole = oldMember.roles.cache.has(RoleID);
            const HasRole = newMember.roles.cache.has(RoleID);
            
            if(HadRole && HasRole) continue;
            else if(!HadRole && !HasRole) continue;
            else if(!HadRole && HasRole) {
                try {
                    const { error } = await db
                    .from('member')
                    .update({ 'Activity': Name })
                    .eq('UserID', check.MemberID);

                    if(error) throw error;
                    console.log(`${check.MemberName} now has ${Name} role`);
                }
                catch (err) {
                    console.error(`${Name} was not added to ${check.MemberName}`, err);
                }
                break;
            }
            else if(HadRole && !HasRole && CheckOther(oldMember, Activity, RoleID)) {
                try {
                    const { error } = await db
                    .from('member')
                    .update({ 'Activity': 'None' })
                    .eq('UserID', check.MemberID);

                    if(error) throw error;
                    console.log(`${Name} has been removed from ${check.MemberName}`);
                }
                catch (err) {
                    console.error(`${Name} was not removed from ${check.MemberName}:`, err);
                }
                break;
            }
        }
    }
}