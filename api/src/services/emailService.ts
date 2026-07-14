// Simplified email service - replace with actual email provider in production

export const sendEmail = async (to: string, subject: string, html: string) => {
  console.log(`📧 Email would be sent to: ${to}`);
  console.log(`📧 Subject: ${subject}`);
  console.log(`📧 HTML: ${html.substring(0, 100)}...`);
  
  // For now, always return success
  return true;
};

export const sendWelcomeEmail = (email: string, name: string) => {
  const html = `
    <h1>Welcome to Culture Bridge! 🌉</h1>
    <p>Hi ${name},</p>
    <p>Thank you for joining Culture Bridge! We're excited to have you.</p>
    <p>Start exploring cultures from around the world!</p>
    <p>The Culture Bridge Team</p>
  `;
  return sendEmail(email, 'Welcome to Culture Bridge!', html);
};

export const sendNotificationEmail = (email: string, name: string, notification: string) => {
  const html = `
    <h1>New Notification</h1>
    <p>Hi ${name},</p>
    <p>${notification}</p>
    <p>Cheers,</p>
    <p>The Culture Bridge Team</p>
  `;
  return sendEmail(email, 'New Notification from Culture Bridge', html);
};
