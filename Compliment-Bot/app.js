
import { App } from '@slack/bolt';
import {
  existsSync,
  readFileSync,
  writeFileSync
} from 'node:fs';
import { fileURLToPath } from 'node:url';

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN
});

const statsPath = fileURLToPath(
  new URL('./stats.json', import.meta.url)
);

const compliments = [
  "You're doing an amazing job! Keep it up! 🌟",
  "Your hard work and dedication are inspiring! 💪",
  "You bring positive energy wherever you go! ✨",
  "You're smarter and more capable than you think! 🚀",
  "The world is better with your creativity in it! 🎨",
  "Your efforts make a real difference! 👏",
  "Keep believing in yourself. You've got this! 💯",
  "Your determination is truly admirable! 🔥",
  "You make difficult things look easy! 🏆",
  "Never stop being awesome! 😎",
  "Your ideas can make a difference! 💡",
  "You have an incredible ability to learn and grow! 🌱",
  "Your positivity is contagious! 😊",
  "You are a valuable member of this team! 🤝",
  "Your potential is limitless! 🌈"
];

// Load statistics from JSON file
function loadStats() {
  const defaultStats = {
    total: 0,
    recipients: {},
    senders: {}
  };

  if (!existsSync(statsPath)) {
    return defaultStats;
  }

  try {
    const saved = JSON.parse(
      readFileSync(statsPath, 'utf8')
    );

    return {
      total: Number(saved.total) || 0,
      recipients: saved.recipients || {},
      senders: saved.senders || {}
    };
  } catch (error) {
    console.error('Could not load statistics:', error);
    return defaultStats;
  }
}

// Save statistics
function saveStats(stats) {
  writeFileSync(
    statsPath,
    JSON.stringify(stats, null, 2),
    'utf8'
  );
}

// Select a random compliment
function getRandomCompliment() {
  const index = Math.floor(
    Math.random() * compliments.length
  );

  return compliments[index];
}

// Help message
function showHelp() {
  return {
    text: 'Compliment Bot help and available commands.',
    blocks: [
      {
        type: 'header',
        text: {
          type: 'plain_text',
          text: '🌟 Compliment Bot Help'
        }
      },
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text:
            '*Available commands:*\n\n' +
            '• `/compliment` — Get a random compliment.\n' +
            '• `/compliment @username` — Compliment another member.\n' +
            '• `/compliment @username Your message` — Send a custom compliment.\n' +
            '• `/compliment stats` — View compliment statistics.\n' +
            '• `/compliment leaderboard` — View the top five members.\n' +
            '• `/compliment help` — Display this help message.'
        }
      },
      {
        type: 'context',
        elements: [
          {
            type: 'mrkdwn',
            text: 'Spread positivity. Make someone’s day better! 💛'
          }
        ]
      }
    ]
  };
}

// Statistics message
function buildStatsMessage(stats, userId) {
  const uniqueRecipients = Object.keys(
    stats.recipients
  ).length;

  const sentByYou = stats.senders[userId] || 0;

  return {
    text: 'Compliment Bot statistics.',
    blocks: [
      {
        type: 'header',
        text: {
          type: 'plain_text',
          text: '📊 Compliment Bot Statistics'
        }
      },
      {
        type: 'section',
        fields: [
          {
            type: 'mrkdwn',
            text: `*Total compliments*\n${stats.total}`
          },
          {
            type: 'mrkdwn',
            text: `*Members complimented*\n${uniqueRecipients}`
          },
          {
            type: 'mrkdwn',
            text: `*Compliments sent by you*\n${sentByYou}`
          }
        ]
      }
    ]
  };
}

// Leaderboard message
function buildLeaderboardMessage(stats) {
  const topMembers = Object.entries(
    stats.recipients
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const leaderboard = topMembers.length
    ? topMembers
        .map(
          ([userId, count], index) =>
            `${index + 1}. <@${userId}> — *${count}* compliments`
        )
        .join('\n')
    : 'No compliments have been sent yet. Be the first!';

  return {
    text: 'Compliment Bot leaderboard.',
    blocks: [
      {
        type: 'header',
        text: {
          type: 'plain_text',
          text: '🏆 Compliment Leaderboard'
        }
      },
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: leaderboard
        }
      },
      {
        type: 'context',
        elements: [
          {
            type: 'mrkdwn',
            text: 'Keep spreading positivity! ✨'
          }
        ]
      }
    ]
  };
}

// Main slash command handler
app.command('/compliment', async ({
  command,
  ack,
  client,
  logger
}) => {
  // Acknowledge Slack immediately
  await ack();

  try {
    const input = (command.text || '').trim();
    const normalizedInput = input.toLowerCase();

    console.log(
      'COMMAND RECEIVED:',
      JSON.stringify(input)
    );

    const stats = loadStats();

    // HELP
    if (normalizedInput === 'help') {
      await client.chat.postMessage({
        channel: command.channel_id,
        ...showHelp()
      });

      return;
    }

    // STATISTICS
    if (normalizedInput === 'stats') {
      await client.chat.postMessage({
        channel: command.channel_id,
        ...buildStatsMessage(stats, command.user_id)
      });

      return;
    }

    // LEADERBOARD
    if (normalizedInput === 'leaderboard') {
      await client.chat.postMessage({
        channel: command.channel_id,
        ...buildLeaderboardMessage(stats)
      });

      return;
    }

    // USER MENTION AND OPTIONAL CUSTOM MESSAGE
    const mentionMatch = input.match(
      /^<@([A-Z0-9]+)(?:\|[^>]+)?>(?:\s+([\s\S]+))?$/i
    );

    let recipientId;
    let message;

    if (mentionMatch) {
      recipientId = mentionMatch[1];

      message = mentionMatch[2]?.trim()
        || getRandomCompliment();

    } else if (input.length === 0) {
      recipientId = command.user_id;
      message = getRandomCompliment();

    } else {
      await client.chat.postMessage({
        channel: command.channel_id,
        text:
          'I could not understand that command. ' +
          'Type `/compliment help` to see available commands.'
      });

      return;
    }

    // SEND COMPLIMENT
    await client.chat.postMessage({
      channel: command.channel_id,
      text: `<@${recipientId}>, ${message}`,
      blocks: [
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: `💛 *A little positivity for <@${recipientId}>!*`
          }
        },
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: `> ${message}`
          }
        },
        {
          type: 'context',
          elements: [
            {
              type: 'mrkdwn',
              text: '✨ Sent with Compliment Bot'
            }
          ]
        }
      ]
    });

    // UPDATE STATISTICS ONLY AFTER SUCCESSFUL MESSAGE
    stats.total += 1;

    stats.recipients[recipientId] =
      (stats.recipients[recipientId] || 0) + 1;

    stats.senders[command.user_id] =
      (stats.senders[command.user_id] || 0) + 1;

    saveStats(stats);

    console.log('Statistics updated successfully.');

  } catch (error) {
    logger.error('Compliment command failed:', error);

    try {
      await client.chat.postEphemeral({
        channel: command.channel_id,
        user: command.user_id,
        text: 'Sorry! Something went wrong while processing your compliment command.'
      });
    } catch (replyError) {
      logger.error('Could not send error message:', replyError);
    }
  }
});

// Start the application
(async () => {
  try {
    await app.start();
    app.logger.info('⚡ Compliment Bot is running!');
  } catch (error) {
    console.error('Failed to start Compliment Bot:', error);
    process.exitCode = 1;
  }
})();
