import React from 'react';
import { motion } from 'framer-motion';
import { Sword, Anchor, Shield } from 'lucide-react';

const games = [
  {
    name: 'New World',
    role: 'Governor / War Shotcaller',
    icon: <Sword size={40} />,
    description: 'Dominated Aeternum with top-tier territory control and economic management.'
  },
  {
    name: 'Lost Ark',
    role: 'Bus Driver / Raid Lead',
    icon: <Anchor size={40} />,
    description: 'Clearing Legion Raids on release. Expert piloting for Hell modes.'
  },
  {
    name: 'Aion 2',
    role: 'PvP Specialist',
    icon: <Shield size={40} />,
    description: 'Preparing for the next generation of PvP MMOs. Top ranking ambitions.'
  }
];

const About = () => {
  return (
    <section id="about" style={{ padding: '6rem 2rem', background: 'var(--color-surface)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--color-fel-green)',
            fontSize: '3rem',
            textAlign: 'center',
            marginBottom: '4rem',
            textShadow: 'var(--shadow-glow)'
          }}
        >
          Gaming Career
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {games.map((game, index) => (
            <motion.div
              key={game.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              style={{
                background: 'var(--color-background)',
                padding: '2rem',
                borderRadius: '8px',
                border: '1px solid #333',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}
              whileHover={{ borderColor: 'var(--color-fel-green)', boxShadow: 'var(--shadow-glow)' }}
            >
              <div style={{ color: 'var(--color-fel-green)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                {game.icon}
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>{game.name}</h3>
              <h4 style={{ color: 'var(--color-fel-green)', fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '2px' }}>{game.role}</h4>
              <p style={{ color: 'var(--color-text-muted)' }}>{game.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
