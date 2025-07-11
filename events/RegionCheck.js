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

        const Regions = new Map([
            ['NA', '1387526637003866304'],
            ['SA', '1387526694004588614'],
            ['ANZ', '1387526759729074176'],
            ['EU', '1387562690251329719'],
            ['APAC', '1387562768818769941'],
            ['MENA', '1387563041780142182']
        ]);

        for(const [RegionName, RegionID] of Regions)  {
            const HadRole = oldMember.roles.cache.has(RegionID);
            const HasRole = newMember.roles.cache.has(RegionID);
            if(HadRole && HasRole) continue;
            else if(!HadRole && !HasRole) continue;
            
            else if(!HadRole && HasRole) {
                try {
                    const { error } = await db
                    .from('member')
                    .update({ Region: RegionName })
                    .eq('UserID', check.MemberID);

                    if(error) throw error;
                    console.log(`${check.MemberName} now has ${RegionName} role`);
                }
                catch (err) {
                    console.error(`${RegionName} was not added to ${check.MemberName}`, err);
                }
                break;
            }
            else if(HadRole && !HasRole && CheckOther(oldMember, Regions, RegionID)) {
                try {
                    const { error } = await db
                    .from('member')
                    .update({ Region: null })
                    .eq('UserID', check.MemberID);

                    if(error) throw error;
                    console.log(`${RegionName} has been removed from ${check.MemberName}`);
                }
                catch (err) {
                    console.error(`${RegionName} was not removed from ${check.MemberName}`, err);
                }
                break;
            }
        }
    }
}