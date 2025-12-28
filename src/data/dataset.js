/**
 * Training dataset for spam detection model
 * Contains 20 labeled examples (10 spam, 10 ham)
 */

export const trainingData = [
  // SPAM Examples
  {
    text: "Congratulations! You've won $1000. Click here to claim!",
    label: "spam"
  },
  {
    text: "URGENT: Your account will be closed. Verify now!",
    label: "spam"
  },
  {
    text: "Get rich quick! Make $5000 per week working from home!",
    label: "spam"
  },
  {
    text: "Free iPhone! Click this link immediately!",
    label: "spam"
  },
  {
    text: "You have inherited $1,000,000. Contact us now!",
    label: "spam"
  },
  {
    text: "CONGRATULATIONS!!! You're our 1 MILLIONTH visitor!!!",
    label: "spam"
  },
  {
    text: "Lose 20 pounds in 2 weeks! Buy our miracle pills now!",
    label: "spam"
  },
  {
    text: "Your package is waiting. Click here to track shipment.",
    label: "spam"
  },
  {
    text: "ACT NOW! Limited time offer expires in 1 hour!!!",
    label: "spam"
  },
  {
    text: "Nigerian prince needs your help transferring $50 million",
    label: "spam"
  },

  // HAM (Legitimate) Examples
  {
    text: "Hi team, the meeting is scheduled for 3pm today.",
    label: "ham"
  },
  {
    text: "Can you please review the attached document?",
    label: "ham"
  },
  {
    text: "Thanks for your help yesterday. Really appreciated!",
    label: "ham"
  },
  {
    text: "Let me know when you're available for a call.",
    label: "ham"
  },
  {
    text: "The project deadline has been extended to next Friday.",
    label: "ham"
  },
  {
    text: "Your order #12345 has been shipped and will arrive tomorrow.",
    label: "ham"
  },
  {
    text: "Reminder: Your dentist appointment is on Monday at 10am.",
    label: "ham"
  },
  {
    text: "Happy birthday! Hope you have a wonderful day!",
    label: "ham"
  },
  {
    text: "The quarterly report is ready for your review.",
    label: "ham"
  },
  {
    text: "Thanks for attending today's webinar. Here are the slides.",
    label: "ham"
  }
];