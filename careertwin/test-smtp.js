const nodemailer = require("nodemailer");

async function testCreds(user) {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    auth: {
      user: user,
      pass: "cxzoaowxvayyzzmn",
    },
  });

  try {
    await transporter.verify();
    console.log(`SUCCESS with ${user} on port 587`);
    return true;
  } catch (error) {
    console.log(`FAILED with ${user} on port 587: ${error.message}`);
    return false;
  }
}

testCreds("thamaraibaskaran08@gmail.com");
