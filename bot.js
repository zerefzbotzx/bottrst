const { Client, Intents } = require('discord.js');
const client = new Client({ intents: [Intents.FLAGS.GUILD_MESSAGES, Intents.FLAGS.GUILD_MEMBERS] });
const { token } = require('./config.json'); // STEP 1. Make sure to include your bot token from Discord in the config.json file.

const WELCOME_CHANNEL_ID = '1454632973151375527'; // STEP 2. Copy the channel ID of where you want the bot to welcome new members here.

console.log('Starting bot, please give me a second.');
client.on('ready', () => {
    console.log('I am ready to welcome people!');
});

client.on("guildMemberAdd", member => {
    WelcomeNewMember(member);
});

function WelcomeNewMember(member) {

    // STEP 3. (optional) Edit this array to add, change, or remove welcoming messages.
    const WELCOME_MESSAGES = [
        `"Your existence has been acknowledged,Now, ${member} show me your worth!"`,
        `"Protocol Zero initiated. ${member} has been granted administrative authority over reality!"`,
        `"Analyzing bio-signature... Entity ${member} confirmed. Welcome to the Divine Nexus!"`,
        `"Warning: High-level entity ${member} has bypassed the server firewall. Initializing sync..."`,
        `"The Akashic Records have been updated. ${member} has manifested in this timeline!"`,
        `"Error 404: Logic destroyed. The arrival of ${member} has exceeded all power limits!"`,
        `"Attention! World-class threat ${member} has breached the outer dimensional wall!"`,
        `"Syncing consciousness... ${member} is now linked to the core of the Omniverse!"`,
        `"A new God-tier player has spawned. ${member}, the throne of the stars awaits you!"`,
        `"Reality overwrite in progress... Subject ${member} is now the center of this universe!"`,
        `"The cosmic firewall has been dismantled by ${member}. Absolute power detected!"`,
        `"Initializing the Genesis Code. Welcome ${member}, the architect of our new world!"`,
        `"Level 999 Soul detected. ${member} has bypassed the mortal limitations!"`,
        `"Dimension shift complete. ${member} has arrived to rewrite the laws of physics!"`,
        `"Warning: The existence of ${member} is destabilizing the server's balance!"`,
        `"The prophecy of the 'Final Player' has been fulfilled. Welcome, ${member}!"`,
        `"Quantum flux stabilized. ${member} has successfully descended from the void!"`,
        `"Scanning potential... ${member} possesses the power to erase the multiverse!"`,
        `"The simulation has been hijacked by ${member}. Reality is now under your control!"`,
        `"System Message: All entities must bow. The Supreme Sovereign ${member} has logged in!"`,
        `"Access granted. ${member} has been identified as the Singularity Point!"`,
    ];

    const channel = client.channels.fetch(WELCOME_CHANNEL_ID)
        .then(channel => {

            // This line selects a random message from the WELCOME_MESSAGES array.
            let welcomeMessage = WELCOME_MESSAGES[Math.floor(Math.random() * WELCOME_MESSAGES.length)];

            // Sending the welcome message 1 second after the member joins, to make sure they get properly tagged.
            setTimeout(function () {

                console.log("Welcoming a new member.");
                channel.send(welcomeMessage);

            }, 1000);

        })
        .catch(console.error);

}

client.login(token);