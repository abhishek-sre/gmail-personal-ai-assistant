require("dotenv").config();

const {
  getLatestEmails,
} = require("../services/gmail.service");

const {
  classifyEmail,
} = require("../services/email-classification.service");

async function testClassification() {
  try {
    const emails = await getLatestEmails(1);

    if (!emails.length) {
    console.log("No emails found.");
    return;
    }

    const result = await classifyEmail(emails[0]);

    console.log("Email:", emails[0].subject);
    console.log("Classification:");
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error("Classification Error:", error.message);
  }
}

testClassification();