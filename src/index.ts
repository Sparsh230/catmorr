import { App } from "@slack/bolt"
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const CAT_USER_ID = "";

const receiver = new VercelReceiver();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,
    deferInitialization: true,
});

    app.event('member_joined_channel', async ({ event, say }) => {
        await say(`<@${event.user}>:hii:!`);
    });

    app.event('member_left_channel', async ({ event, say }) => {
        await say(`<@${event.user}> bye ,i will not miss u :cryign:!`);
    });

    app.message(/cat/, async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'message_changed' ||
            message.subtype === 'thread_broadcast'
        ) {
            if ('user' in message && message.user === CAT_USER_ID) {
                await say(`HELLO`);
            } else {
                await say(`HEYEYEEY`);
            }
        }
    });

    app.event('app_mention', async ({ event, say }) => {
        if ('user' in event && event.user === CAT_USER_ID) {
            await say(`YOO`);
        } else {
            await say(`hellieu `);
        }
    })

    app.message(/jolly/i, async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'message_changed' ||
            message.subtype === 'thread_broadcast'
        ) {
            if ('user' in message && message.user === CAT_USER_ID) {
                await say(`Join #advent`);
            } else {
                await say(`Make cookies for me,i love cookies`);
            }
        }
    });  
    
    app.message('', async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'message_changed' ||
            message.subtype === 'thread_broadcast'
        ) {
            if ('text' in message && typeof message.text === 'string') {
                const text = message.text.trim();
                const isAllCaps = text.length > 0 && /[A-Z]/.test(text) && text === text.toUpperCase();

                if (isAllCaps && 'user' in message && message.user === CAT_USER_ID) {
                    await say(`chill kid`);
                } else if (isAllCaps) {
                    await say(`CHILLL kid  :angerydog:`);
                }
            }
        }
    });

    export default { fetch: receiver.fetch };