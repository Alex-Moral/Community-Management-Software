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

        const Ranks = new Map([
            ['Arrival', '1392177116967080116'],
            ['Recruit', '1123032428462747763'],
            ['Militia', '1123031407728537701'],
            ['Squire', '1205337225030541384'],
            ['Knight', '1123030257872670850'],
            ['Captain', '1123027773477367888'],
            ['Lord', '1123002619766513674']
        ]);

        for(const [RankName, RankID] of Ranks)  {
            const HadRole = oldMember.roles.cache.has(RankID);
            const HasRole = newMember.roles.cache.has(RankID);
            
            if(HadRole && HasRole) continue;
            else if(!HadRole && !HasRole) continue;
            else if(!HadRole && HasRole) {
                try {
                    const { error } = await db
                    .from('member')
                    .update({ 'Rank': RankName })
                    .eq('UserID', check.MemberID);

                    if(error) throw error;
                    console.log(`${check.MemberName} now has ${RankName} role`);
                }
                catch (err) {
                    console.error(`${RankName} was not added to ${check.MemberName}`, err);
                }
                break;
            }
            else if(HadRole && !HasRole && CheckOther(oldMember, Ranks, RankID)) {
                try {
                    const { error } = await db
                    .from('member')
                    .update({ 'Rank': 'None' })
                    .eq('UserID', check.MemberID);

                    if(error) throw error;
                    console.log(`${RankName} has been removed from ${check.MemberName}`);
                }
                catch (err) {
                    console.error(`${RankName} was not removed from ${check.MemberName}:`, err);
                }
                break;
            }
        }
    }
}