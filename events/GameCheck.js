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
        const games = new Map([
            ['ArcaneOdyssey', '1266097155421241498'],
            ['Deepwoken', '1266097152480776242'],
            ['WildWest', '1266097154087452743']
        ]);

        for(const [gameName, roleId] of games) {
            const HadRole = oldMember.roles.cache.has(roleId);
            const HasRole = newMember.roles.cache.has(roleId);
            if(!HadRole && HasRole) {
                try {
                    const { error } = await db
                    .from('member')
                    .update({ [gameName]: true })
                    .eq('UserID', MemberID);

                    if(error) throw error;
                    console.log(`${MemberName} now has ${gameName} role`);
                }
                catch (err) {
                    console.error(`${gameName} was not added to ${MemberName}`, err);
                }
                break;
            }
            else if(HadRole && !HasRole) {
                try {
                    const { error } = await db
                    .from('member')
                    .update({ [gameName]: false })
                    .eq('UserID', MemberID);

                    if(error) throw error;
                    console.log(`${gameName} has been removed from ${MemberName}`);
                }
                catch (err) {
                    console.error(`${gameName} was not removed from ${MemberName}`, err);
                }
                break;
            }
        }
    }
}