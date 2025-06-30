const { Events } = require('discord.js');
const { db } = require('../data/db');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

module.exports = {
    name: Events.GuildMemberUpdate,
    async execute(oldMember, newMember) {
        const CrossCav = '1123033790030299157';
        const HadRole = oldMember.roles.cache.has(CrossCav);
        const oldRoles = oldMember.roles.cache;
        const newRoles = newMember.roles.cache;
        const rolesChanged = oldRoles.size !== newRoles.size || [...oldRoles.keys()].some(role => !newRoles.has(role));
        if (newMember.user.bot) return;
        if (!rolesChanged) return;
        if (HadRole) return;
        if (newMember.roles.cache.has(1196238663009452143)) return; //ally
        if (newMember.roles.cache.has(1252412464134361199)) return; //visitor
        if (newMember.roles.cache.has(1123035907193307316)) return; //Foreign Diplomat
        if (newMember.roles.cache.has(1123037220643815424)) return; //Foreigner

        const HasRole = newMember.roles.cache.has(CrossCav);
        const MemberID = newMember.user.id;
        const MemberName = newMember.user.username;
        const ThrityOneDays = 30 * 24 * 60 * 60 * 1000;
        const ThrityDaysAgo = new Date(Date.now() - ThrityOneDays).toISOString().slice(0, 10);
        
        if(!HadRole && HasRole) {
            try {
                const { error } = await db
                .from('member')
                .insert(
                    { 'UserID': MemberID },
                    { 'LastAttendanceDate': ThrityDaysAgo },
                    { 'LastContantDate': ThrityDaysAgo }
                );

                if(error) throw error;
                console.log(`${MemberName} has been added to the db!`);
            }
            catch (err) {
                console.error(`${MemberName} HAS NOT been added to the db`, err);
            }
        }
    }
}