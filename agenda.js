import { MongoBackend } from "@agendajs/mongo-backend";
import { Agenda, InMemoryNotificationChannel } from "agenda";
import { sendEmail } from "./Utils/emails.js";

export const agenda = new Agenda({
  backend: new MongoBackend({
    address: process.env.HOSTED_DATABASE,
    collection: "AgendaJobs",
    // mongo: "test",
  }),
  logging: true,
  processEvery: " 20 seconds",
  notificationChannel: new InMemoryNotificationChannel(),
});

agenda.define("send-forgot-password-email", async (job) => {
  console.log("send-forgot-password-email Job Started execution ⏳");
  try {
    await sendEmail({
      to: job.attrs.data.email,
      subject: `Resetting your Twitter Replica Password (Valid for 10 mins)'`,
      message: `You have requested a password reset. please use this link  \n
    The URL: ${job.attrs.data.protocol}://${job.attrs.data.host}/api/v1/users/resetPassword/${job.attrs.data.resetToken} \n
    If you have't request a reset, you can ignore this safely. 
    Have a happy day!✨
    `,
    });
    console.log("send-forgot-password-email Job finished execution ✅");
  } catch (err) {
    console.error(err);
    throw err;
  }
});

agenda.define("send-welcome-email", async (job) => {
  console.log("send-welcome-email Job Started execution ⏳");
  try {
    await sendEmail({
      to: job.attrs.data.email,
      subject: `Welcome aboard ${job.attrs.data.username ? ", " + job.attrs.data.username : ""} 👋🏽`,
      message: ` We are pleased to welcome you on our website, ${job.attrs.data.username}. \n
    For any help, you can contact help@mail.com
    
    Have a happy day!✨
    `,
    });
    console.log("send-welcome-email Job finished execution ✅");
  } catch (err) {
    console.error(err);
    throw err;
  }
});
