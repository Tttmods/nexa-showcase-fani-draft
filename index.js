
// NexaStudios Bot + Website (All-in-One)

const { Client, GatewayIntentBits } = require("discord.js");
const express = require("express");
const fetch = require("node-fetch"); // For pinging Railway
const app = express();
const PORT = process.env.PORT || 3000;

// Replace with your actual Railway URL
const RAILWAY_URL = "https://your-project-name.up.railway.app";

// Discord Bot
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

client.once("ready", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);

  // Ping Railway every 3 minutes to stay awake
  setInterval(() => {
    fetch(RAILWAY_URL)
      .then(() => console.log("🌐 Pinged Railway to stay awake"))
      .catch(console.error);
  }, 3 * 60 * 1000); // 3 minutes
});

// Message Commands
client.on("messageCreate", (message) => {
  if (message.author.bot) return;

  const msg = message.content.toLowerCase();

  if (msg === "!nexa") {
    message.reply("🚀 Welcome to NexaStudios! © NexaStudios");
  }

  if (msg === "!website") {
    message.reply(`🌐 Check out our website: ${RAILWAY_URL}`);
  }

  if (msg === "!opening") {
    message.reply("🎉 Welcome to the Grand Opening of NexaStudios! © NexaStudios | Promptly of NexaStudios");
  }

  if (msg === "!invite") {
    const CLIENT_ID = process.env.CLIENT_ID || "YOUR_CLIENT_ID";
    const inviteLink = `https://discord.com/oauth2/authorize?client_id=${CLIENT_ID}&permissions=277025279232&scope=bot%20applications.commands`;
    message.reply(`🔗 Invite me to your server: ${inviteLink}`);
  }
});

// Welcome New Members
client.on("guildMemberAdd", (member) => {
  const channel = member.guild.systemChannel;
  if (!channel) return;
  channel.send(
    `👋 Welcome <@${member.id}> to **NexaStudios**!
🚀 Get ready for something amazing!

© NexaStudios | Promptly of NexaStudios`
  );
});

// Login
client.login(process.env.TOKEN);

// Express Website
app.get("/", (req, res) => {
  res.send("<h1>🚀 NexaStudios Bot + Website</h1><p>© NexaStudios | Promptly of NexaStudios</p>");
});

app.listen(PORT, () => {
  console.log(`🌐 Website running at http://localhost:${PORT}`);
});
