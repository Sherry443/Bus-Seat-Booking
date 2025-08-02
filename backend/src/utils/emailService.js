const nodemailer = require('nodemailer');
const fs = require('fs');
const PDFDocument = require('pdfkit');
const path = require('path');

// Transporter Setup
const transporter = nodemailer.createTransport({
  service: 'gmail', // or SMTP provider
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Generate PDF Ticket Function
const generateTicketPDF = (bookingData) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument();
    const filePath = path.join(__dirname, `../ticketpdf/ticket_${bookingData._id}.pdf`);
    const writeStream = fs.createWriteStream(filePath);

    doc.pipe(writeStream);

    doc.fontSize(20).text('Bus Ticket Confirmation', { align: 'center' });
    doc.moveDown();
    doc.fontSize(14).text(`Passenger: ${bookingData.userName}`);
    doc.text(`Bus: ${bookingData.busName}`);
    doc.text(`Route: ${bookingData.from} -> ${bookingData.to}`);
    doc.text(`Date: ${bookingData.date}`);
    doc.text(`Seat(s): ${bookingData.seats.join(', ')}`);
    doc.text(`Total Fare: $${bookingData.totalFare}`);
    doc.end();

    writeStream.on('finish', () => resolve(filePath));
    writeStream.on('error', reject);
  });
};

// Send Email with PDF Attachment
const sendTicketEmail = async (toEmail, bookingData) => {
  try {
    const pdfPath = await generateTicketPDF(bookingData);

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: toEmail,
      subject: 'Your Bus Ticket Confirmation',
      text: 'Please find your ticket attached.',
      attachments: [
        {
          filename: `ticket_${bookingData._id}.pdf`,
          path: pdfPath,
        },
      ],
    };

    await transporter.sendMail(mailOptions);

    // Optional: Delete file after sending
    fs.unlink(pdfPath, (err) => {
      if (err) console.error('Error deleting ticket PDF:', err);
    });

    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
};

module.exports = {
  sendTicketEmail,
};
