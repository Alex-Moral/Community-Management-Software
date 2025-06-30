# Comunity Management Bot
A utility Discord bot designed to help CCC lords manage user information, automate role-based tracking, and streamline communication.

# Features
### Automatic Member Tracking
Creates and maintains a database of users triggered by
- Joining the server
- Role Changes
- leaving the server

### CommsCheck
- the user gets prompted with optional division and game filters
- Returns X random users who:
  - Have no attendance or contact in over a month
  - Have the Cross Cavalry role
  - Do not have the MIA role
- The user then has to run the log-user command to update the last time they were contacted

### HostEvent
Command used to create and log who hosted and attended an event. Updates the respective dates and logs total events for each user. If a user meets the requirments for rank up, it also ranks members up and updates their database collumn and discord role.

### LogContact
Updates the last contact of a user to the current date and logs who contacted them.

### LogComment
Allows the user to add a comment to a member in the database.

### UpdateRank
Updates the rank of a member to what the user chose

### UpdateEvents
Updates the amount of events attended based on what the user chose

### PullUserInfo
Shows all information in the database about a certain user.

# Database

### Member Table
Attritube | Type | Description
--------- | ---- | ----------
UserID | Automatic | ID discord assigned the user
Division | Automatic | Which division the member is in
Rank | Automatic | Rank that the member is
Games | Automatic | Games the member plays
Region | Automatic | Region the member lives in
EventsAttended | Semi-Automatic | Incremented for each event attended from the host command
Last Attendance | Semi-Automatic | Last time the user attended an event
Last Contact | Semi-Automatic | Last time the user was DMed
LastContantPerson | Semi-Automatic | Whoever last DM'ed the member's UserID
Comments | Manual | Notes about the user

# Tech Stack
- Javascript
- Node.js
- Discord.js API
- PostgreSQL
- Supabase

# How to run
  1. run `npm install discord.js` in the terminal to get all the packages you need.
  2. Deploy all commands with `node dc` in the terminal.
  3. Invite the bot to your server.
  4. run `node .` in the terminal to start the bot.

  # Notes
  - AI was only used to fill gaps in knowledge and help decipher errors/bugs