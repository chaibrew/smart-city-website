// Real Google reviews, copied word for word (typos kept).
// Sources: Google Business Profile (first five, read 3 Dec 2026) and the
// Google reviews widget on the current website (last five, verified by Trustindex as Google).
export type Review = { name: string; text: string; when?: string };

// The three shown on the home page: short enough to read in full.
export const homeReviews = ["M B", "Jayan Kurian", "Pol"];

export const reviews: Review[] = [
  {
    name: "Angel Mathew",
    when: "November 2026",
    text: "We had such a great experience with Prasanth & his team, and couldn’t recommend SmartCity Loan Advisory enough! They made the whole process so easy for us. Prasanth was always happy to answer our questions, explain things along the way and keep us updated throughout. Communication was fantastic, and we always felt supported and in good hands. It was clear they genuinely cared and wanted the best outcome for us. If you’re looking for a friendly, reliable broker who goes above and beyond, I definitely recommend SmartCity. Thanks again for everything!",
  },
  {
    name: "Divya Pillai",
    when: "October 2026",
    text: "Working with Prasanth was a great experience. He was professional, responsive, and made the entire process easy to understand. He was always available to answer my questions and was approachable throughout, which made dealing with the bank one less thing to worry about. I'm very grateful for his support and guidance throughout my mortgage journey. I highly recommend his services to anyone looking for a smooth and stress-free mortgage experience.",
  },
  {
    name: "Saneesh Abraham",
    when: "November 2026",
    text: "I have been with Prasanth for the past 7 years, and the service has been consistently outstanding. He is extremely knowledgeable, professional, and very approachable, which makes the whole mortgage process stress-free and easy to understand. What really sets him apart is his responsiveness—he always gets back to his clients on time, even during his holiday periods. His commitment and dedication are truly impressive. I highly recommend him to anyone looking for a reliable and trustworthy mortgage broker.",
  },
  {
    name: "Shany Jis",
    text: "We used Mr Prasanths smart city loan advisory for our properties mortgage dealings. Easy to contact and quick in responses and very reliable service. Always give us the best options. I will recommend Prasanth to anyone who asks me about mortgage services. Excellent service..Thanks Prasanth",
  },
  {
    name: "Jayan Kurian",
    text: "I had a great experience working with Prasanth during the home settlement process. He was professional, knowledgeable, and always responsive to any questions or concerns I had along the way. His attention to detail ensured that everything progressed smoothly and on time, which made what can often be a stressful process feel straightforward and well-managed.",
  },
  {
    name: "Stanly Thomas",
    text: "It has been a wonderful experience working with Smart CityHome Loan. This is consecutively the second year I have associated with them from a first home buyer, refinancing & other loan purposes. Prasanth makes sure we have enough information & always assists us to obtain the best available options before proceeding.",
  },
  {
    name: "M B",
    text: "Prashanth has recently helped us secure our first home loan, and I can't recommend him highly enough. He makes the whole process stress-free with very clear and timely communications. Prashanth helped us to select the right bank based on our financial situation. 100 percent happy with the service.",
  },
  {
    name: "Manoj Pullan",
    text: "I highly recommend Prasanth at smart City home Loans to people who is looking for getting loan or seeking for refinance. He is very trustworthy, professional and always love to help people in his best way.",
  },
  {
    name: "Pol",
    text: "Our home loan experience with Smart City Home Loans was fantastic from start to finish. The application process was incredibly straightforward and user-friendly. Mr. Prasanth was always available to answer our questions and provided clear, concise information throughout the process.",
  },
  {
    name: "Jobin Jose",
    text: "I highly recommend smart city home loans for your home loan and other loan purposes ,as a first home buyer i am unaware of the loan procedures and he always helped me in the whole process and always clear my doubts. I am highly satisfied with his service.",
  },
];
