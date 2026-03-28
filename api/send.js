import nodemailer from "nodemailer";

// uwjd swxs wvrc krvp

export default async function handler(req, res) {
  try {
    const { name, score } = req.body;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "maazkhan2916@gmail.com",
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: "maazkhan2916@gmail.com",
      to: "maazkhan2916@gmail.com",
      subject: "MCQ Test Result",
      text: `${name} scored ${score}/10`
    });

    res.status(200).json({ success: true });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Email failed" });
  }
}