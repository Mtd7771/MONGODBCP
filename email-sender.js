// Exercise 5: Email sender using nodemailer
const nodemailer = require('nodemailer');

// Create a transporter object using SMTP transport
const transporter = nodemailer.createTransport({
  service: 'gmail', // You can use other services like Outlook, Yahoo, etc.
  auth: {
    user: 'your-email@gmail.com', // Replace with your email
    pass: 'your-app-password'     // Replace with your app password (not your regular password)
  }
});

// Email options
const mailOptions = {
  from: 'your-email@gmail.com', // Replace with your email
  to: 'your-email@gmail.com',   // Replace with your email (sending to yourself)
  subject: 'Test Email from Node.js',
  text: 'Hello from Node.js! This is a test email sent using nodemailer.'
};

// Send email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log('Error occurred:', error.message);
    console.log('\nNote: To send emails, you need to:');
    console.log('1. Replace "your-email@gmail.com" with your actual email');
    console.log('2. Use an app password (not your regular password)');
    console.log('3. For Gmail, enable 2-factor authentication and generate an app password');
  } else {
    console.log('Email sent successfully!');
    console.log('Message ID:', info.messageId);
  }
});
