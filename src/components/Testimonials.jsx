import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  { name: 'DarkSlayer99', game: 'New World', text: 'Ririzu managed my territory perfectly while I was away. The treasury was even higher when I came back! 100% Trusted.' },
  { name: 'HealerMain_uwu', game: 'Lost Ark', text: 'Joki gila! Valtan Hell mode clear in one go. Really professional and communicates well.' },
  { name: 'DragonHunter', game: 'Guild Wars 2', text: 'Respon cepat, pengerjaan legendary weapon sat set wat wet. Thanks bang Ririzu!' },
  { name: 'TankyMcTank', game: 'Aion Classic', text: 'Botting? No way. This guy plays manually and streams it. Safe and secure leveling service.' },
  { name: 'IndoGamer45', game: 'Lost Ark', text: 'Order gold aman, no ban. Harga bersaing banget sama seller lain. Langganan terus pokoknya.' },
];

const Testimonials = () => {
  return (
    <section id="testimonials" style={{ padding: '6rem 2rem', background: 'var(--color-surface)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{
          textAlign: 'center',
          fontFamily: 'var(--font-display)',
          fontSize: '3rem',
          color: 'var(--color-fel-green)',
          marginBottom: '4rem',
        }}>
          Client Testimonies
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{
                background: 'var(--color-background)',
                padding: '2rem',
                borderRadius: '12px',
                border: '1px solid #222',
                position: 'relative'
              }}
            >
              <Quote size={40} style={{ position: 'absolute', top: '1rem', right: '1rem', color: '#222' }} />
              <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                "{t.text}"
              </p>
              <div>
                <strong style={{ display: 'block', color: 'var(--color-fel-green)', fontFamily: 'var(--font-display)' }}>{t.name}</strong>
                <span style={{ fontSize: '0.8rem', color: '#666' }}>Player of {t.game}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
