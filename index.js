require("dotenv").config();
const twilio = require("twilio");

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

async function sendMessage() {
  await client.messages.create({
    from: "whatsapp:+14155238886",
    to: "whatsapp:+919973917314",
    body: `📌 Daily Reminder

Your current CPI: 6.25

Stay consistent.
Stay respectful.
Stay connected.

Grow towards your goals, because someone believes in your future.
Show it through actions, every single day.`

  });

  console.log("Message sent");
}

sendMessage();
