import React from 'react';
import { motion } from 'framer-motion';
import { Gamepad2 } from 'lucide-react';

const Services = () => {
  return (
    <section id="services" style={{ padding: '6rem 2rem', background: 'var(--color-background)', position: 'relative' }}>
      {/* Background Decor */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(30,255,0,0.05) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--color-text)',
            fontSize: '3rem',
            textAlign: 'center',
            marginBottom: '1rem',
          }}
        >
          Piloting Services
        </motion.h2>
        <p style={{ textAlign: 'center', color: 'var(--color-fel-green)', marginBottom: '4rem', fontSize: '1.2rem' }}>
          Jasa Joki & RMT Trusted
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--color-fel-green)' }}>
              Guild Wars 2
            </h3>
            <ul style={{ listStyle: 'none', spaceY: '1rem' }}>
              {['Legendary Weapon crafting', 'Map Completion 100%', 'Fractal & Raid Clears', 'WvW Rank Push', 'Gold Farming'].map((item) => (
                <li key={item} style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Gamepad2 size={16} color="var(--color-fel-green)" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Pricing Card / Special Offer */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            style={{
              background: 'linear-gradient(145deg, #0a0a0a, #111)',
              padding: '3rem',
              borderRadius: '16px',
              border: '1px solid var(--color-fel-green-dim)',
              textAlign: 'center',
              boxShadow: '0 0 30px rgba(30, 255, 0, 0.1)'
            }}
          >
            <h4 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Full Package</h4>
            <div style={{ fontSize: '3rem', fontFamily: 'var(--font-display)', color: 'var(--color-fel-green)', fontWeight: 900, marginBottom: '1rem' }}>
              Custom
            </div>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
              Tailored to your account needs and schedule. Security guaranteed with VPN and stream options.
            </p>
            <a 
              href="https://wa.me/6285729463765"
              style={{
                display: 'inline-block',
                width: '100%',
                padding: '1rem',
                background: 'var(--color-fel-green)',
                color: '#000',
                fontWeight: 'bold',
                borderRadius: '8px',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}
            >
              Consult Now
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Services;
