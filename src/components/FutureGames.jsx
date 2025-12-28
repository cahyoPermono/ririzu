import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Clock, ShieldAlert, Swords, Globe } from 'lucide-react';

const futureGames = [
  { name: 'Ashes of Creation', icon: <Flame size={32} />, genre: 'Sandbox MMORPG' },
  { name: 'Chrono Odyssey', icon: <Clock size={32} />, genre: 'Open World RPG' },
  { name: 'Havenhold', icon: <ShieldAlert size={32} />, genre: 'Medieval Sim' },
  { name: 'Bellatores', icon: <Swords size={32} />, genre: 'Next-Gen War' },
  { name: 'ArcheAge Chronicles', icon: <Globe size={32} />, genre: 'Seamless Open World' },
];

const FutureGames = () => {
  return (
    <section id="future-games" style={{ padding: '6rem 2rem', position: 'relative', overflow: 'hidden' }}>
        {/* Holographic Grid Background */}
        <div style={{
            position: 'absolute',
            inset: 0,
            background: `
                linear-gradient(transparent 95%, rgba(30, 255, 0, 0.1) 95%),
                linear-gradient(90deg, transparent 95%, rgba(30, 255, 0, 0.1) 95%)
            `,
            backgroundSize: '40px 40px',
            transform: 'perspective(500px) rotateX(60deg) translateY(-100px) scale(2)',
            transformOrigin: 'top',
            opacity: 0.3,
            zIndex: 0,
            pointerEvents: 'none'
        }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
            <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '3rem',
            color: 'var(--color-text)',
            textTransform: 'uppercase',
            letterSpacing: '4px',
            marginBottom: '0.5rem'
            }}>
            Next Generation
            </h2>
            <h3 style={{
                fontFamily: 'var(--font-main)',
                fontSize: '1.5rem',
                color: 'var(--color-fel-green)',
                fontWeight: 300
            }}>
                Dominating in 2026
            </h3>
        </motion.div>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '2rem'
        }}>
          {futureGames.map((game, index) => (
            <motion.div
              key={game.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                  y: -10, 
                  boxShadow: '0 0 25px rgba(30, 255, 0, 0.4)',
                  borderColor: 'var(--color-fel-green)'
              }}
              style={{
                width: '220px',
                height: '280px',
                background: 'rgba(10, 10, 10, 0.6)',
                backdropFilter: 'blur(10px)',
                border: '1px solid #333',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1.5rem',
                textAlign: 'center',
                position: 'relative',
                clipPath: 'polygon(10% 0, 100% 0, 100% 90%, 90% 100%, 0 100%, 0 10%)' // Sci-fi cut corner
              }}
            >
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '2px',
                    background: 'linear-gradient(90deg, transparent, var(--color-fel-green), transparent)'
                }} />
                
              <div style={{ 
                  marginBottom: '1.5rem', 
                  color: 'var(--color-fel-green)',
                  filter: 'drop-shadow(0 0 8px var(--color-fel-green))'
              }}>
                {game.icon}
              </div>
              <h4 style={{ 
                  fontFamily: 'var(--font-display)', 
                  fontSize: '1.1rem', 
                  marginBottom: '0.5rem',
                  lineHeight: '1.4'
              }}>
                  {game.name}
              </h4>
              <span style={{ 
                  fontSize: '0.8rem', 
                  color: 'var(--color-text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
              }}>
                  {game.genre}
              </span>

              {/* Holographic Scanline */}
              <motion.div
                animate={{ top: ['0%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                style={{
                    position: 'absolute',
                    left: 0,
                    width: '100%',
                    height: '10px',
                    background: 'linear-gradient(to bottom, transparent, rgba(30, 255, 0, 0.1), transparent)',
                    pointerEvents: 'none'
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FutureGames;
