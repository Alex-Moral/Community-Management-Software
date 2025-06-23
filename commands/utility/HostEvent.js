const { SlashCommandBuilder } = require('discord.js');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

module.exports = {
	data: new SlashCommandBuilder()
    .setName('host')
    .setDescription('create and log your event automatically.')

    .addStringOption(option =>
        option.setName('title')
        .setDescription('name of your event')
        .setRequired(true))

    .addStringOption(option =>
    option.setName('attendees')
        .setDescription('mention users who attended (@user1 @user2)')
        .setRequired(true))

    .addAttachmentOption(option =>
        option.setName('image')
        .setDescription('picture from the event')
        .setRequired(false)),

	async execute(interaction) {
        const Title = interaction.options.getString('title');
        const Host = interaction.user.id;
        const Attendees = interaction.options.getString('attendees');
        const Image = interaction.options.getAttachment('image');

        let EventMessage = `${Title}\nHost: <@${Host}>\n`;

        //probably a better way to do this
        if(Attendees) {
            const userMentionRegex = /<@!?(\d+)>/g;
            const attendeeIds = [];
            let match;

            //push eacher user ID into the array
            while ((match = userMentionRegex.exec(Attendees)) !== null) {
                const userId = match[1];
                attendeeIds.push(userId);
            }

            //adds `Attendees: ` to the string and then loads in each user's @
            EventMessage += `Attendees: `;
            for (const userId of attendeeIds) EventMessage += `<@${userId}> `;
            EventMessage += `\n\n`;
        }

        if(Image) EventMessage += `${Image.url}`;

        await interaction.reply(`${EventMessage}`);
	}
};