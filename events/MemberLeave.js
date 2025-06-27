const { Events } = require('discord.js');
const { db } = require('../data/db');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

module.exports = {
    name: Events.GuildMemberRemove,
    async execute(interaction) {
        const leaver = interaction.id;

        try {
            const {data, error} =  await db
            .from('member')
            .delete()
            .eq('UserID', leaver);

            if(error) throw error;
            console.log(`<@${leaver}> left the server & their row has been deleted`);
        }
        catch {
            console.error(`<@${leaver}> left the server & their row HAS NOT been deleted`);
        }
    }
}