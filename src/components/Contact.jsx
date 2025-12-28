import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" style={{ padding: '6rem 2rem', background: 'var(--color-background)', textAlign: 'center' }}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        style={{ maxWidth: '600px', margin: '0 auto' }}
      >
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '3rem',
          color: 'var(--color-text)',
          marginBottom: '1rem'
        }}>
          Ready to Level Up?
        </h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '3rem' }}>
          Contact me via WhatsApp for rates, scheduling, and custom orders.
        </p>

        <motion.a
          href="https://wa.me/6285729463765"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '1rem',
            background: '#25D366', // WhatsApp Green
            color: '#fff',
            padding: '1rem 2rem',
            borderRadius: '50px',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            boxShadow: '0 0 20px rgba(37, 211, 102, 0.4)'
          }}
        >
          <MessageCircle size={24} />
          WhatsApp: 0857-2946-3765
        </motion.a>

        <footer style={{ marginTop: '5rem', borderTop: '1px solid #222', paddingTop: '2rem', color: '#444' }}>
          <p>&copy; {new Date().getFullYear()} Ririzu Gaming Services. All rights reserved.</p>
          <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>New World, Lost Ark, Guild Wars 2 are trademarks of their respective owners.</p>
        </footer>
      </motion.div>
    </section>
  );
};

export default Contact;
