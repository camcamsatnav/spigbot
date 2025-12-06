import { Client, GatewayIntentBits } from 'discord.js';
import * as dotenv from 'dotenv';
import { joinVoiceChannel } from '@discordjs/voice';
dotenv.config();

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.on('clientReady', (readyClient) => {
  console.log(`Logged in as ${readyClient.user.tag}!`);
  const channel = readyClient.channels.cache.get(process.env.CHANNEL_ID!);

  if (!channel || !channel.isVoiceBased()) return;

  joinVoiceChannel({
    channelId: channel.id,
    guildId: channel.guild.id,
    adapterCreator: channel.guild.voiceAdapterCreator,
  });
});

client.login(process.env.BOT_TOKEN);
