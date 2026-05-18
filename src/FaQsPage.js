import React from "react";
import './FaQsPage.css'
import Footer from "./Footer";
const faqs = [
  {
    category: "Order",
    questions: [
      {
        question: "How to place an order?",
        answer: [
          "Browse our website and add your favorite items to your shopping cart for purchase.",
          "Simply proceed to check-out and fill in the necessary information.",
          "Once paid, wait for the confirmation order to arrive in your email.",
        ]
      },
      {
        question: <p style={{fontStyle:'italic'}}>Happy shopping!</p>,
     },
      {
        question: "Can I edit my order?",
        answer: "If you need to edit your order, please email tapisph444@gmail.com and we will do our very best to accommodate your request."
      }
    ]
  },
  {
    category: "Modes of Payment",
    questions: [
      {
        question: "What are the Modes of Payment?",
        answer: "Bank Transfers to BDO, BPI, and GCash."
      }
    ]
  },
  {
    category: "Courier & Delivery Fee",
    questions: [
      {
        question: "What are the delivery options and rates?",
        answer: [
          "LBC and/or Gogo Express",
          "P150-P200: 2-3 days Metro Manila Area",
          "P200-P300: 5-7 days Provincial Areas",
        ]
      },
      {
         question: <p style={{fontStyle:'italic'}}>*No same day delivery available as each piece is made to order.</p>,
      }
    ]
  },
  {
    category: "Shipping",
    questions: [
      {
        question: "Do you provide nationwide shipping?",
        answer: "We provide nationwide shipping. \n\n Please allow 7-10 business days from the time you place your order for us to process, create, pack, and ship.\n\n To stay updated on the status of your order, feel free to reach out to us via email: tapisph444@gmail.com."
      }
    ]
  },
  {
    category: "Track Your Order",
    questions: [
      {
        question: "How can I track my order?",
        answer: "Once your information has been securely encoded and transferred to the third-party courier, we will promptly send you the tracking number via email for your convenience.\n\nPlease be advised that once your package is in the possession of the courier, we are not responsible for any loss, damage, or delay that may occur during transit.\n\nFor any inquiries or concerns, please feel free to contact LBC directly or reach out to us via email: tapisph444@gmail.com. We are here to assist you in any way we can."
      }
    ]
  }
];

const FAQsPage = () => {
  return (
    <div>
<div className="faqcontainer">
  <h3>Frequently Asked Questions</h3>

  {faqs.map((faq, index) => (
    <div key={index} className="faq-category">
      <h2>{faq.category}</h2>
      {faq.questions.map((q, i) => (
        <div key={i} className="faq-item">
          <h3>{q.question}</h3>
          {Array.isArray(q.answer) ? (
            <ul>
              {q.answer.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          ) : (
            <p>{q.answer}</p>
          )}
        </div>
      ))}
    </div>
  ))}
  </div>
  <Footer/>
</div>
  );
};

export default FAQsPage;
