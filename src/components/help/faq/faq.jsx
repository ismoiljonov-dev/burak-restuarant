import React, { useState } from "react";
import "./faq.css";

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      question: "Can I cancel my order after payment?",
      answer:
        "Unfortunately, after payment is completed you cannot cancel the order.",
    },
    {
      question: "Do you provide 24 hours service?",
      answer:
        "Yes, our restaurant works 24/7 and accepts online orders anytime.",
    },
    {
      question: "Can I reserve a table online?",
      answer:
        "Yes, you can reserve tables directly from our website or contact page.",
    },
    {
      question: "Do you offer home delivery?",
      answer: "Yes, we provide fast delivery service across the city.",
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-box">
      {faqData.map((item, index) => (
        <div className="faq-item" key={index}>
          <div className="faq-question" onClick={() => toggleFaq(index)}>
            <h3>{item.question}</h3>
            <span>{openIndex === index ? "-" : "+"}</span>
          </div>

          {openIndex === index && (
            <p className="faq-answer">{item.answer}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default Faq;
