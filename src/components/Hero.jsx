import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="hero" style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      background: 'radial-gradient(circle at center, #1a1a1a 0%, #050505 70%)',
    }}>
      {/* Background Effects (Green Fog/Fel Energy) */}
      <motion.div
        animate={{
          opacity: [0.3, 0.5, 0.3],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '-20%',
          left: '-20%',
          width: '140%',
          height: '140%',
          background: 'radial-gradient(circle at 50% 50%, rgba(30, 255, 0, 0.1), transparent 60%)',
          filter: 'blur(50px)',
          zIndex: 1,
        }}
      />
      
      <div style={{ zIndex: 2, textAlign: 'center', padding: '0 2rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'min(5rem, 15vw)',
            color: 'var(--color-fel-green)',
            textShadow: 'var(--shadow-glow-strong)',
            marginBottom: '1rem',
            lineHeight: 1,
            textTransform: 'uppercase'
          }}>
            Ririzu
          </h2>
          <h3 style={{
            fontSize: 'min(2rem, 6vw)',
            color: 'var(--color-text)',
            marginBottom: '2rem',
            fontWeight: 300,
            letterSpacing: '5px'
          }}>
            Professional Gamer & Jockey
          </h3>
          <p style={{
            color: 'var(--color-text-muted)',
            maxWidth: '600px',
            margin: '0 auto 3rem',
            fontSize: '1.1rem'
          }}>
            Dominate New World, Lost Ark, and Aion 2. Expert piloting and RMT services.
          </p>
          
          <motion.a
            href="https://wa.me/6285729463765"
            target="_blank"
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px var(--color-fel-green)' }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: 'inline-block',
              padding: '1rem 3rem',
              background: 'transparent',
              border: '2px solid var(--color-fel-green)',
              color: 'var(--color-fel-green)',
              fontFamily: 'var(--font-display)',
              fontSize: '1.2rem',
              fontWeight: 'bold',
              borderRadius: '4px',
              cursor: 'pointer',
              textShadow: '0 0 5px var(--color-fel-green)',
              boxShadow: '0 0 10px rgba(30, 255, 0, 0.2)',
            }}
          >
            Hire Ririzu
          </motion.a>
        </motion.div>
      </div>

      {/* Decorative Lines */}
      {/* <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '100px',
        background: 'linear-gradient(to top, var(--color-background), transparent)',
        zIndex: 3
      }} /> */}
    </section>
  );
};

export default Hero;
