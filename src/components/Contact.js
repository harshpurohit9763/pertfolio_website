// src/components/Contact.js
import React from 'react';
import ContactForm from './ContactForm';
import './Contact.css';

function Contact() {
  return (
    <>
      <span className="section-eyebrow">Get In Touch</span>
      <div className="contact-text-header">
        <h2 className="section-title">
          Hiring, or have something to build? <span className="gradient-text">Let's talk.</span>
        </h2>
        <p className="contact-lead">
          I'm open to Flutter developer roles. Email me at{' '}
          <a href="mailto:Harshpurohit1706@gmail.com">Harshpurohit1706@gmail.com</a>, or write
          below and it will open in your mail app.
        </p>
      </div>

      <ContactForm />
    </>
  );
}

export default Contact;