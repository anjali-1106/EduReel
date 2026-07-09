import React from 'react';
import { useNavigate } from 'react-router-dom';
{/*import SignupPage from './SignPage';*/}

export default function LandingPage(){
  const navigate = useNavigate();

  // Inline Styles for quick implementation
  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#fdf2f2', // Soft background from the image
      fontFamily: 'Arial, sans-serif',
      display: 'flex',
      flexDirection: 'column',
    },
    heroSection: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-around',
      padding: '60px 10%',
      flex: 1,
      flexWrap: 'wrap-reverse',
    },
    leftContent: {
      maxWidth: '500px',
    },
    title: {
      fontSize: '3.5rem',
      fontWeight: '900',
      color: '#1a1a1a',
      lineHeight: '1.1',
      marginBottom: '20px',
    },
    subtitle: {
      fontSize: '1.2rem',
      color: '#555',
      fontStyle: 'italic',
      marginBottom: '40px',
    },
    buttonGroup: {
      display: 'flex',
      gap: '20px',
    },
    signUpBtn: {
      backgroundColor: '#007bff',
      color: 'white',
      padding: '15px 35px',
      borderRadius: '30px',
      border: 'none',
      fontSize: '1rem',
      fontWeight: 'bold',
      cursor: 'pointer',
      boxShadow: '0 4px 15px rgba(0, 123, 255, 0.3)',
    },
    logInBtn: {
      backgroundColor: 'white',
      color: '#007bff',
      padding: '15px 35px',
      borderRadius: '30px',
      border: '2px solid #007bff',
      fontSize: '1rem',
      fontWeight: 'bold',
      cursor: 'pointer',
    },
    rightContent: {
      position: 'relative',
      padding: '20px',
    },
    imageCard: {
      width: '100%',
      maxWidth: '450px',
      borderRadius: '20px',
      backgroundColor: 'white',
      padding: '15px',
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
      border: '10px solid white',
    },
    gradCap: {
      position: 'absolute',
      top: '-42px',
      right: '15px',
      fontSize: '110px',
      transform: 'rotate(16deg)',
    }
  };

  return (
    <div style={styles.container}>
      {/* Navigation (Integrated) */}
      <nav style={{ padding: '20px 10%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',backgroundColor:'#ebe1ba' }}>
        <div>
          <h2 style={{ margin: 0, fontWeight: '800' }}>
            <span style={{ color: '#dd5a5a' }}>EDU</span>REELS 🎓
          </h2>
        </div>
        <div style={{ display: 'flex', gap: '15px' }}>
          <button onClick={() => navigate('/login')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>Log In</button>
          <button onClick={() => navigate('/Signup')} style={{ backgroundColor: '#007bff', color: 'white', border: 'none', padding: '8px 20px', borderRadius: '20px', cursor: 'pointer' }}>Sign Up</button>
        </div>
      </nav>

      {/* Main Hero Section */}
      <main style={styles.heroSection}>
        <div style={styles.leftContent}>
          <h1 style={styles.title}>
            An Educational <br />
            <span style={{ color: '#444' }}>Reels Scroll App</span>
          </h1>
          <p style={styles.subtitle}>"Scroll to learn, short lessons."</p>
          
          <div style={styles.buttonGroup}>
            <button style={styles.signUpBtn} onClick={() => navigate('/signup')}>Sign Up</button>
            <button style={styles.logInBtn} onClick={() => navigate('/login')}>Log In</button>
          </div>
        </div>

        <div style={styles.rightContent}>
          <div style={styles.gradCap}>🎓</div>
          <img 
            src="../student.jpg"
            alt="Students learning" 
            style={styles.imageCard} 
          />
        </div>
      </main>
    </div>
  );
};

