// Import React
import React, { useState } from 'react';
import './Faq.css'; // Import CSS for styling

const Faq = () => {
  // Sample FAQ data
  const [faqs, setFaqs] = useState([
    {
      question: 'What is the refund policy?',
      answer: 'Refunds can be requested within 7 days of purchase with a valid receipt.',
      isOpen: false,
    },
    {
      question: 'How do I reset my password?',
      answer: 'Click on "Forgot Password" on the login page and follow the instructions.',
      isOpen: false,
    },
    {
      question: 'Where can I find course materials?',
      answer: 'Course materials are available in the "Resources" section of your profile.',
      isOpen: false,
    },
    {
      question: 'Can I access courses offline?',
      answer: 'Yes, you can download course materials for offline access from your profile.',
      isOpen: false,
    },
    {
      question: 'How do I contact support?',
      answer: 'You can reach our support team via the "Contact Us" page or by emailing support@example.com.',
      isOpen: false,
    },
  ]);

  // Toggle FAQ item
  const toggleFAQ = (index) => {
    setFaqs(
      faqs.map((faq, i) => {
        if (i === index) faq.isOpen = !faq.isOpen;
        else faq.isOpen = false;
        return faq;
      })
    );
  };

  return (
    <div className="faq-container">
      <h1>Frequently Asked Questions</h1>
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div className="faq-item" key={index}>
            <div className="faq-question" onClick={() => toggleFAQ(index)}>
              {faq.question}
              <span>{faq.isOpen ? '-' : '+'}</span>
            </div>
            {faq.isOpen && <div className="faq-answer">{faq.answer}</div>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faq;