// Email helper for password resets.
//
// In development we don't require SMTP credentials — the reset link is just
// logged to the server console so you can copy it. To send real emails, add
// SMTP env vars and a nodemailer transport here.
async function sendEmail({ to, subject, text }) {
  if (process.env.NODE_ENV !== 'production') {
    console.log('\n──────────── DEV EMAIL ────────────');
    console.log(`To:      ${to}`);
    console.log(`Subject: ${subject}`);
    console.log(text);
    console.log('───────────────────────────────────\n');
    return;
  }

  // Production: plug in nodemailer (or a provider SDK) here.
  // const transporter = nodemailer.createTransport({ ... });
  // await transporter.sendMail({ from, to, subject, text });
}

module.exports = sendEmail;
