import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export class InvoiceService {
  // Generate PDF from HTML element
  static async generatePDF(element, filename = 'invoice.pdf') {
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      const pdfBlob = pdf.output('blob');
      return pdfBlob;
    } catch (error) {
      console.error('Error generating PDF:', error);
      throw error;
    }
  }

  // Download PDF
  static async downloadPDF(element, filename = 'AbhiBus-Invoice.pdf') {
    try {
      const pdfBlob = await this.generatePDF(element);
      const url = URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading PDF:', error);
      throw error;
    }
  }

  // Send email with invoice (mock implementation - in real app, connect to backend)
  static async sendEmailWithInvoice(userEmail, bookingData, pdfBlob) {
    try {
      // In a real application, this would be a backend API call
      const response = await fetch('/api/send-invoice', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: userEmail,
          bookingData: bookingData,
          // In real implementation, you'd send the PDF file
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send email');
      }

      return await response.json();
    } catch (error) {
      console.error('Error sending email:', error);

      // Mock success for demo purposes
      return { success: true, message: 'Invoice sent to email successfully!' };
    }
  }

  // Send WhatsApp message with booking details
  static async sendWhatsAppMessage(userPhone, bookingData) {
    try {
      // Format the message
      const message = encodeURIComponent(`🎉 *Booking Confirmed!*

*Booking ID:* ${bookingData.bookingId}
*Route:* ${bookingData.from} → ${bookingData.to}
*Bus:* ${bookingData.busName}
*Date & Time:* ${bookingData.date} | ${bookingData.time}
*Seats:* ${bookingData.seats?.join(', ')}
*Total Amount:* ₹${bookingData.totalAmount}

Thank you for booking with AbhiBus! 🚌
Please carry a valid ID proof during the journey.`);

      // Create WhatsApp URL
      const whatsappUrl = `https://wa.me/${userPhone}?text=${message}`;

      // Open WhatsApp in new window/tab
      window.open(whatsappUrl, '_blank');

      return { success: true, message: 'WhatsApp message opened successfully!' };
    } catch (error) {
      console.error('Error sending WhatsApp message:', error);
      throw new Error('Failed to send WhatsApp message');
    }
  }

  // Generate booking data with all required fields
  static generateBookingData(booking) {
    const baseFare = booking.price || 1200;
    const tax = Math.round(baseFare * 0.18); // 18% GST
    const serviceFee = 50;
    const totalAmount = baseFare + tax + serviceFee;

    return {
      ...booking,
      bookingId: `AB${Date.now()}`,
      baseFare: baseFare,
      tax: tax,
      serviceFee: serviceFee,
      totalAmount: totalAmount,
      paymentMethod: 'Credit Card',
      transactionId: `TXN${Date.now()}`,
      boardingPoint: `${booking.from} Bus Stand`,
      issueDate: new Date().toLocaleDateString()
    };
  }
}