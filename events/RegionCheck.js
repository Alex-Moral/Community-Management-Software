const { Events } = require('discord.js');
const { db } = require('../data/db');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

module.exports = {
    name: Events.GuildMemberUpdate,
    async execute(oldMember, newMember) {
        const oldRoles = oldMember.roles.cache;
        const newRoles = newMember.roles.cache;
        const rolesChanged = oldRoles.size !== newRoles.size || [...oldRoles.keys()].some(role => !newRoles.has(role));
        if (!rolesChanged) return;
        if (newMember.user.bot) return;
        if (newMember.roles.cache.has(1196238663009452143)) return; //ally
        if (newMember.roles.cache.has(1252412464134361199)) return; //visitor
        if (newMember.roles.cache.has(1123035907193307316)) return; //Foreign Diplomat
        if (newMember.roles.cache.has(1123037220643815424)) return; //Foreigner

        const MemberID = newMember.user.id;
        const MemberName = newMember.user.username;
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
            if(!HadRole && HasRole) {
                try {
                    const { error } = await db
                    .from('member')
                    .update({ Region: RegionName })
                    .eq('UserID', MemberID);

                    if(error) throw error;
                    console.log(`${MemberName} now has ${RegionName} role`);
                }
                catch (err) {
                    console.error(`${RegionName} was not added to ${MemberName}`, err);
                }
                break;
            }
            else if(HadRole && !HasRole) {
                try {
                    const { error } = await db
                    .from('member')
                    .update({ Region: null })
                    .eq('UserID', MemberID);

                    if(error) throw error;
                    console.log(`${RegionName} has been removed from ${MemberName}`);
                }
                catch (err) {
                    console.error(`${RegionName} was not removed from ${MemberName}`, err);
                }
                break;
            }
        }
    }
}