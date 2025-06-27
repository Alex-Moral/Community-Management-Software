//import db from '../../data/db.js';
const { SlashCommandBuilder } = require('discord.js');
const path = require('path');

console.log(`${path.basename(__filename)} Loaded!`);

const db = require('../../data/db');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('log-contact')
		.setDescription('Log your DMs!')
		.addUserOption(option =>
			option.setName('member')
				.setDescription(`The member you DM'd`)
				.setRequired(true)
	),
	async execute(interaction) {
		const member = interaction.options.getUser('member').id;
		const user = interaction.user.id;
		await logContact(member, user);
		interaction.reply(`You DM'd ${interaction.options.getUser('member')}`);
		console.log('LogContact.js executed');
	},
};

//old function
/*async function logContact(member, user) {
  try {
	const today = new Date().toISOString().split('T')[0];
    await db.query(
  		`UPDATE public.member 
		SET "LastContactDate" = $1 
		WHERE "UserID" = $2`,
  		[today, member]);
	await db.query(
  		`UPDATE public.member 
		SET "LastContactPerson" = $1 
		WHERE "UserID" = $2`,
  		[user, member]);
    	console.log('✅ LogContact.js functioned');
  	} catch (err) {
    	console.error('❌ LogContact.js malfunctioned', err.message);
  	}

	 // 2) Run one update that sets both columns
    const { data, error } = await supabase
      .from('member')
      .update({
        LastContactDate: today,
        LastContactPerson: contactPersonId
      })
      .eq('UserID', memberId)

    // 3) Check for errors
    if (error) throw error

    console.log('✅ LogContact.js functioned', data)
    
  } catch (err) {
    console.error('❌ LogContact.js malfunctioned', err.message)
  }
}*/

//new function 
async function logContact(member, user) {
  try {
	const { createClient } = await import ('@supabase/supabase-js');
	const db = createClient(
		'supabaseUrL',
		'supabaseKey'
	)
	const today = new Date().toISOString().split('T')[0];
    const {data, error} =  await db
		.from('member')
		.update({LastContactDate: today, LastContactPerson: user})
		.eq('UserID', member);
  		
	if (error) {
		throw error;
	}
    	console.log('✅ LogContact.js functioned');
  	} catch (err) {
    	console.error('❌ LogContact.js malfunctioned', err.message);
  	}
}