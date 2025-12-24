import React from 'react';
import Button from '../components/common/Button';

const Home: React.FC = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 20px', textAlign: 'center' }}>
      <div className="gradient-bg" />
      
      <div className="animate-fade-in" style={{ maxWidth: '800px' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Future of Web Experiences
        </h1>
        
        <p style={{ fontSize: '1.25rem', color: '#94a3b8', marginBottom: '2.5rem', lineHeight: '1.6' }}>
          A premium React TypeScript starter with a robust file structure and modern design principles. Built for performance, scalability, and visual excellence.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Button variant="primary">Get Started</Button>
          <Button variant="glass">Learn More</Button>
        </div>
      </div>

      <div style={{ marginTop: '5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', width: '100%', maxWidth: '1200px' }}>
        {[
          { title: 'TypeScript', desc: 'Full type safety for a better development experience.' },
          { title: 'Modern UI', desc: 'Glassmorphism and fluid animations for a premium feel.' },
          { title: 'Structured', desc: 'Predictable and scalable folder architecture.' }
        ].map((feature, i) => (
          <div key={i} className="glass-card" style={{ padding: '2rem', textAlign: 'left', transition: 'transform 0.3s ease' }}>
            <h3 style={{ marginBottom: '1rem', color: '#fff' }}>{feature.title}</h3>
            <p style={{ color: '#94a3b8' }}>{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
