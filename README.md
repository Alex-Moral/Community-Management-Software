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

Attritube | Type | Description
--------- | ---- | ----------
Division | Role-based | Which division the member is in
Rank | Role-based | Rank that the member is
Games | Role-based | Games the member plays
Timezone | Role-based | Timezone the member is in
Last Attendance | Date | Last time the user attended an event
Last Contact | Date | Last time the user was DMed
Availability | Manual | Free days/times input via command
Comments | Manual | Notes about the user

# How to run
First,  deploy all the commands by running `node deploy-commands.js` in the terminal to load in all the commands, then, in the discord server there must be:
 - Proper roles,
 - Bot must have permission to read roles, send messages, and manage user data.

 Then run `node .` in the terminal to start the bot.