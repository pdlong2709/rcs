require('dotenv').config();
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// send custom email
const sendVerificationEmail = async (toEmail, token, userId) => {
    const verifyUrl = `http://localhost:3000/verify-account?token=${token}&id=${userId}`;

    const msg = {
        to: toEmail,
        from: 'khangphamminh2004@gmail.com',
        subject: 'Verify your Email',
        text: `Verify your email by clicking the link: ${verifyUrl}. This link will expire in 24 hours.`,
        html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6;">
                <h2>Verify your email</h2>
                <p>Click the button below to verify your account:</p>
                    <a href="${verifyUrl}" style="
                    display: inline-block;
                    padding: 12px 24px;
                    background-color: #007bff;
                    color: #fff;
                    text-decoration: none;
                    border-radius: 5px;
                    font-weight: bold;
                    margin-top: 10px;
                    ">Verify Email</a>
                <p>If the button doesn’t work, you can also copy and paste this link into your browser:</p>
                <p><a href="${verifyUrl}">${verifyUrl}</a></p>
                <p>This link will expire in 24 hours.</p>
            </div>
        `
    }

    try {
        await sgMail.send(msg);
        console.log('Verification email sent');
    } catch (error) {
        console.error('SendGrid error:', error.response?.body || error);
    }
}

// send sendgrid template email
const sendVerificationTemplateEmail = async (toEmail, token, userId) => {
    const verifyUrl = `http://localhost:3000/verify-account?token=${token}&id=${userId}`;

    const msg = {
        to: toEmail,
        from: 'khangphamminh2004@gmail.com',
        templateId: process.env.SENDGRID_TEMPLATE_ID,
        dynamicTemplateData: {
            verifyUrl: verifyUrl,
        }
    }

    try {
        await sgMail.send(msg);
        console.log('Verification email sent', verifyUrl);
    } catch (error) {
        console.error('SendGrid error:', error.response?.body || error);
    }
}

module.exports = { sendVerificationEmail, sendVerificationTemplateEmail }