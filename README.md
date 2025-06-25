# Cross Calvary Management Bot
A utility Discord bot designed to help CCC lords manage user information, automate role-based tracking, and streamline communication.

# Features
### Automatic Member Tracking
Creates and maintains a database of users triggered by
- Joining the server
- Role Changes

### CommsCheck
- Returns X random users who:
  - Have no attendance or contact in over a month
  - Have the Cross Cavalry role
  - Do not have the MIA role
- Prompts the user to mark who has been contacted and updates the contact date accordingly.

### HostEvent
Command used to create and log who hosted and attended an event. Updates the respective dates and logs total events for each user.

### ContactUser
Updates the last contact of a user to the current date.

### LogUser
Allows the user to update database information manually.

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

# How to run
First,  deploy all the commands by running `node deploy-commands.js` in the terminal to load in all the commands, then, in the discord server there must be:
 - Proper roles,
 - Bot must have permission to read roles, send messages, and manage user data.

 Then run `node .` in the terminal to start the bot.