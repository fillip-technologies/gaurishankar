import { donationDetails } from "@/components/trust-seva/trust-seva.data";

const upiId = "srigo70332172@barodampay";
const payeeName = "SRI GOURISHANKAR MANDIR NYAS SAMITI";

export const donateUpiDetails = {
  upiId,
  payeeName,
  qrCodeImage: "/images/donate/upi-qr.png",
  // Opens the devotee's UPI app with the payee pre-filled (works on mobile only).
  payLink: `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&cu=INR`,
  apps: ["Google Pay", "PhonePe", "Paytm", "BHIM", "Baroda Pay", "BharatPe"],
};

export const donateBankDetails = {
  bankName: donationDetails.bank,
  accountNumber: donationDetails.accountNumber,
  ifscCode: donationDetails.ifsc,
};

export const donateSteps = [
  {
    title: "Scan or copy",
    description: "Scan the QR code with any UPI app, or copy the UPI ID.",
  },
  {
    title: "Check the name",
    description: "Confirm the payee shows as Sri Gourishankar Mandir Nyas Samiti.",
  },
  {
    title: "Offer your seva",
    description: "Enter any amount you wish and complete the payment.",
  },
];

export const donateContact = {
  phone: "+91 88251 75889",
  phoneHref: "tel:+918825175889",
};
