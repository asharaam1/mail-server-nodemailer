const nodemailer = require("nodemailer");


const sendMail = async (req, res) => {

    // let testAccount = nodemailer.createTestAccount();
    // Create a transporter object using the default SMTP transport

    // connect with the SMTP server
    // let transporter = await nodemailer.createTransport({
    //     host: "smtp.ethereal.email",
    //     port: 587,
    //     secure: false, // true for 465, false for other ports
    //     auth: {
    //         uuser: 'stone.mills74@ethereal.email',  // generated ethereal user
    //         pass: 'jev6BxJjunZQBVTGBP' // generated ethereal password
    //     },
    // });

    const transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        auth: {
            user: 'lexi.considine30@ethereal.email',
            pass: 'qBZxTb3zfsrCD4tXCf'
        }
    });

    // Wrap in an async IIFE so we can use await.
    (async () => {
        const info = await transporter.sendMail({
            from: '"Maddison Foo Koch" <maddison53@ethereal.email>',
            to: "abdullah@gmail.com",
            subject: "Hello ✔",
            text: "Hello world?", // plain‑text body
            html: "<b>Hello world?</b>", // HTML body
        });

        console.log("Message sent:", info.messageId);
        res.json(info);

    })();

    // let info = await transporter.sendMail({
    //     from: '"Asha Ram" <stone.mills74@ethereal.email>', // sender address , doesn't matter kuch bhi likh do
    //     to: "lohanaasharaam1@gmail.com", // list of receivers
    //     subject: "Hello Asha ✔",
    //     text: "Hello Developer Asha", // plain‑text body
    //     html: "<b>Hello Developer Asha</b>", // HTML body
    // });

    // console.log("Message sent:", info.messageId);

    // res.json(info);
    // Here you would typically integrate with an email service to send an email.
    // For example, using nodemailer or any other email sending service.

}

module.exports = sendMail;
// This function is a placeholder for sending an email.