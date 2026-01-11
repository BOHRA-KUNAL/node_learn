const sendMail = require('./mailer'); // Adjust the path as necessary

async function sendResetEmail(to, resetLink) {
    to
    const subject = 'Password Reset Request'
    const html= `
      <p>You requested a password reset.</p>
      <p>Click the link below to reset your password:</p>
      <a href="${resetLink}">${resetLink}</a>
      <p>This link will expire in 1 hour.</p>
    `

  await sendMail(to , subject , html)
}

module.exports = sendResetEmail;
