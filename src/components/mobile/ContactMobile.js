// src/components/mobile/ContactMobile.js
import React from 'react';
import styles from './ContactMobile.module.css';
import ContactForm from '../ContactForm';

function ContactMobile() {
  return (
    <div>
      <span className={styles.eyebrow}>Get In Touch</span>
      <div className={styles.header}>
        <h2 className={styles.title}>
          Hiring, or have something to build? <span className={styles.accent}>Let's talk.</span>
        </h2>
        <p className={styles.lead}>
          I'm open to Flutter developer roles. Email me at{' '}
          <a href="mailto:Harshpurohit1706@gmail.com">Harshpurohit1706@gmail.com</a>, or write
          below and it will open in your mail app.
        </p>
      </div>

      <ContactForm
        classes={{
          form: styles.form,
          row: styles.row,
          input: styles.input,
          button: `${styles.submitBtn}`,
        }}
      />
    </div>
  );
}

export default ContactMobile;
