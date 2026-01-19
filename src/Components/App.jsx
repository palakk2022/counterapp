import { useState } from 'react';
import './App.css';
export default function CounterApp() {
  const [count, setCount] = useState(0);
  const [animate, setAnimate] = useState('');

  const handleIncrement = () => {
    setCount(count + 1);
    triggerAnimation('inc');
  };

  const handleDecrement = () => {
    setCount(count - 1);
    triggerAnimation('dec');
  };

  const handleReset = () => {
    setCount(0);
    triggerAnimation('reset');
  };

  const triggerAnimation = (type) => {
    setAnimate(type);
    setTimeout(() => setAnimate(''), 300);
  };

  return (
    <>
     <div className="app-container">
        <div className="counter-card">
          <h1 className="title">Counter App</h1>

          <div className="counter-display">
            <div className={`counter-number ${animate}`}>
              {count}
            </div>
          </div>

          <div className="button-grid">
            <button onClick={handleDecrement} className="counter-button btn-dec">
              <svg className="button-icon" viewBox="0 0 24 24">
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              <span className="button-text">Dec</span>
            </button>

            <button onClick={handleReset} className="counter-button btn-reset">
              <svg className="button-icon" viewBox="0 0 24 24">
                <path d="M1 4v6h6M23 20v-6h-6"></path>
                <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path>
              </svg>
              <span className="button-text">Reset</span>
            </button>

            <button onClick={handleIncrement} className="counter-button btn-inc">
              <svg className="button-icon" viewBox="0 0 24 24">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              <span className="button-text">Inc</span>
            </button>
          </div>

          <div className="status-text">
            {count === 0 ? 'Start counting!' : 
             count > 0 ? `You're at +${count}` : 
             `You're at ${count}`}
          </div>

          <p className="footer-text">
            Tap the buttons to interact with the counter
          </p>
        </div>
      </div>
    </> 
    );
}