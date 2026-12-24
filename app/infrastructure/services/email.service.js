const nodemailer = require('nodemailer');
const { logger } = require('../logging/logger');
const config = require('./config.service');

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport(config.getEmailConfig());
  }

  async sendEmail(to, subject, html) {
    try {
      console.log(to,"MMM");
      
      const info = await this.transporter.sendMail({
        from: process.env.EMAIL_FROM,
        to,
        subject,
        html,
      });
      console.log('Email sent: %s', info.messageId);
      return info;
    } catch (error) {
      logger.error('Error sending email:', error);
      throw error;
    }
  }

  async sendWelcomeEmail(employee) {
    const subject = 'Welcome to Our Company';
    const text = `Hello ${employee.name.firstName}, welcome to our company!`;
    const html = `<h1>Welcome, ${employee.name.firstName}!</h1><p>We're excited to have you on board.</p>`;

    return this.sendEmail(employee.email.address, subject, text, html);
  }

  async sendPasswordResetEmail(to, resetToken) {
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
    const subject = 'Password Reset Request';
    const text = `Please use the following link to reset your password: ${resetUrl}`;
    const html = `<p>Please use the following link to reset your password:</p><p><a href="${resetUrl}">${resetUrl}</a></p>`;

    return this.sendEmail(to, subject, text, html);
  }

  async sendApprovalEmail(email) {
    const subject = 'Your Request Has Been Approved';
    const html = `<h1>Congratulations, !</h1>
                  <p>Your request has been approved. If you have any questions, feel free to reach out to us.</p>`;

    return this.sendEmail(email, subject, html);
  }

  async sendRejectionEmail(email) {
    const subject = 'Your Request Has Been Rejected';
    const html = `<h1>Sorry,</h1>
                <p>Unfortunately, your request has been rejected. Please contact us if you need further clarification.</p>`;

    return this.sendEmail(email, subject, html);
  }
}

module.exports = EmailService;
