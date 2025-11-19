import React from 'react';

const SignalCard = () => {
  const styles = {
    flex: {
      display: 'flex',
    },
    itemsCenter: {
      alignItems: 'center',
    },
    justifyCenter: {
      justifyContent: 'center',
    },
    container: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      backgroundColor: '#d3e8d2',
    },
    card: {
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '0.5rem',
      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25)',
      maxWidth: '24rem',
      width: '100%',
      textAlign: 'center',
    },
    logo: {
      marginBottom: '1.5rem',
      margin: '0 auto 1.5rem',
      width: '6rem',
      height: '6rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '4px solid #e5e7eb',
      borderRadius: '9999px',
    },
    title: {
      fontSize: '1rem',
      fontWeight: '700',
      color: '#1f2937',
      marginBottom: '1.5rem',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
    },
    checklistContainer: {
      marginBottom: '2rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem',
    },
    checklistItem: {
      display: 'flex',
      alignItems: 'center',
      textAlign: 'left',
      color: '#10b981',
      marginBottom: '0.5rem',
    },
    checkIcon: {
      width: '1.25rem',
      height: '1.25rem',
      marginRight: '0.5rem',
    },
    checklistText: {
      color: '#374151',
    },
    button: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      padding: '0.75rem 1rem',
      backgroundColor: '#3b82f6',
      color: 'white',
      fontWeight: '600',
      borderRadius: '0.5rem',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      border: 'none',
      cursor: 'pointer',
      transition: 'background-color 300ms',
    },
    buttonIcon: {
      width: '1.25rem',
      height: '1.25rem',
      marginRight: '0.5rem',
    },
  };

  const ChecklistItem = ({ children }) => (
    <div style={styles.checklistItem}>
      <svg
        style={styles.checkIcon}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
      </svg>
      <span style={styles.checklistText}>{children}</span>
    </div>
  );

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logo}>
          <div style={{ fontSize: '0.875rem', fontWeight: '700', color: '#1f2937', lineHeight: '1' }}>
            SIGNAL2TRADE
          </div>
        </div>

        <h1 style={styles.title}>
          COPY MY PREMIUM SIGNALS FOR FREE AND PROFIT FROM IT EVERY DAY
        </h1>

        <div style={styles.checklistContainer}>
          <ChecklistItem>
            <span style={{ color: '#059669', fontWeight: '600' }}>100% free of charge</span>
          </ChecklistItem>
          <ChecklistItem>
            <span style={styles.checklistText}>+2,000 members from all over the world</span>
          </ChecklistItem>
          <ChecklistItem>
            <span style={styles.checklistText}>Your own trading coach with 24/7 access</span>
          </ChecklistItem>
          <ChecklistItem>
            <span style={styles.checklistText}>No experience or knowledge required</span>
          </ChecklistItem>
        </div>

        <button
          style={styles.button}
          onMouseEnter={(e) => (e.target.style.backgroundColor = '#2563eb')}
          onMouseLeave={(e) => (e.target.style.backgroundColor = '#3b82f6')}
        >
          <svg
            style={styles.buttonIcon}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
          </svg>
          Join Our Channel
        </button>
      </div>
    </div>
  );
};

export default SignalCard;
