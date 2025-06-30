const { SlashCommandBuilder } = require('discord.js');
const { db } = require('../../data/db.js');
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
        .addStringOption(option =>
            option.setName('game')
                .setDescription('game played in your event')
                .setRequired(true)
                .addChoices(
                    { name: 'arcane-odyssey', value: 'ao' },
                    { name: 'deepwoken', value: 'dw' },
                    { name: 'the-wild-west', value: 'tww' },
                    { name: 'game-night', value: 'gn' }
                ))
        .addStringOption(option =>
            option.setName('co-hosts')
                .setDescription('people who helped you host')
                .setRequired(false))
        .addStringOption(option =>
            option.setName('visitors')
                .setDescription('people who were in vc, but didnt join the event')
                .setRequired(false))
        .addAttachmentOption(option =>
            option.setName('image')
                .setDescription('add a picture from the event')
                .setRequired(false))
        .addStringOption(option =>
            option.setName('image-url')
                .setDescription('add a picture url from the event')
                .setRequired(false))
        .addStringOption(option =>
            option.setName('notes')
                .setDescription('any extra information you would like to add')
                .setRequired(false)),

    async execute(interaction) {
        const Title = interaction.options.getString('title');
        const Host = interaction.user.id;
        const CoHost = interaction.options.getString('co-hosts');
        const Attendees = interaction.options.getString('attendees');
        const Visitors = interaction.options.getString('visitors');
        const Notes = interaction.options.getString('notes');
        const Image = interaction.options.getAttachment('image');
        const ImageURL = interaction.options.getString('image-url');
        const userMentionRegex = /<@!?(\d+)>/g;
        let People = [Host];
        let match;
        console.log(People);

        //initilized with the title & host
        let EventMessage = `${Title}\nHost: <@${Host}>\n`;

        if (CoHost) {
            EventMessage += `Co-Hosts: `;
            while ((match = userMentionRegex.exec(CoHost)) !== null) {
                const userId = match[1];
                People.push(userId);
                EventMessage += `<@${userId}> `;
            }
            EventMessage += `\n`;
        }

        //attendees
        EventMessage += 'Attendees: ';
        userMentionRegex.lastIndex = 0;
        while ((match = userMentionRegex.exec(Attendees)) !== null) {
            const userId = match[1];
            People.push(userId);
            EventMessage += `<@${userId}> `;
        }
        EventMessage += `\n`;

        if (Visitors) {
            EventMessage += `Visitors: `;
            userMentionRegex.lastIndex = 0;
            while ((match = userMentionRegex.exec(Visitors)) !== null) {
                const userId = match[1];
                EventMessage += `<@${userId}> `;
            }
            EventMessage += `\n`;
        }

        if (Notes) EventMessage += `${Notes}\n`;
        if (Image) EventMessage += `\n${Image.url}`;
        if (ImageURL) EventMessage += `\n${ImageURL}`;

        await interaction.reply({ content: EventMessage });

        //supabase stuff needs A LOT of error handling
        try {
            //await interaction.deferReply();
            const Today = new Date().toISOString().slice(0, 10);
            let Promotions = ``;
            let PromotedPeople = 0;

            for (const user of People) {
                const { data: memberData, error: fetchError } = await db
                    .from('member')
                    .select('EventsAttended')
                    .eq('UserID', user)
                    .single();
                console.log(user);
                if (fetchError) {
                    console.error('Error fetching member:', fetchError);
                    continue;
                }

                if(memberData.EventsAttended + 1 == 7) {
                    const { error } = await db
                    .from('member')
                    .update('Rank', 'Squire')
                    .eq('UserID', user)

                    if(error) throw new Error();

                    Promotions += `<@${user}> `;
                    PromotedPeople++;

                    await user.roles.remove(interaction.guild.roles.cache.get('1123031407728537701')); //Militia
                    await user.roles.add(interaction.guild.roles.cache.get('1205337225030541384')); //Squire
                }
                else if(memberData.EventsAttended + 1 == 3) {
                    const { error } = await db
                    .from('member')
                    .update('Rank', 'Militia')
                    .eq('UserID', user)

                    if(error) throw new Error();

                    Promotions += `<@${user}> `;
                    PromotedPeople++;

                    await user.roles.remove(interaction.guild.roles.cache.get('1123032428462747763')); //Recruit
                    await user.roles.add(interaction.guild.roles.cache.get('1123031407728537701')); //Militia
                }
                else if(memberData.EventsAttended + 1 == 1) {
                    const { error } = await db
                    .from('member')
                    .update('Rank', 'Recruit')
                    .eq('UserID', user)

                    if(error) throw new Error();

                    Promotions += `<@${user}> `;
                    PromotedPeople++;

                    // await user.roles.remove(interaction.guild.roles.cache.get(''));
                    await user.roles.add(interaction.guild.roles.cache.get('1123032428462747763')); //Recruit
                }

                const { data, error: updateError } = await db
                    .from('member')
                    .update({
                        EventsAttended: (memberData?.EventsAttended || 0) + 1,
                        LastAttendanceDate: Today
                    })
                    .eq('UserID', user);

                if (updateError) console.error('Error updating member:', updateError);
                else console.log('member updated successfully:', data);
            }
            console.log('Event hosted successfully!');

            if(PromotedPeople > 1) await interaction.followUp(`${Promotions}have all been promoted! Congrats!`);
            else if (PromotedPeople == 1) await interaction.followUp(`${Promotions}has been promoted! Congrats!`);
        } 
        catch (err) {
            console.error('Error in host command:', err);
        }
    }
};