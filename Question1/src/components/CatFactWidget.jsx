import { useState, useEffect } from 'react';
import './CatFactWidget.css';

function CatFactWidget() {
  const [fact, setFact] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchCatFact = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://catfact.ninja/fact');
      const data = await response.json();
      setFact(data.fact);
    } catch (error) {
      console.error('Error fetching cat fact:', error);
      setFact('Failed to fetch cat fact. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch a fact when component first loads
  useEffect(() => {
    fetchCatFact();
  }, []);

  return (
    <div className="cat-fact-widget">
      <h2 className="widget-title">🐱 Random Cat Fact</h2>
      <div className="fact-container">
        <p className="fact-text">
          {loading ? 'Loading...' : fact}
        </p>
      </div>
      <button 
        className="fetch-button" 
        onClick={fetchCatFact}
        disabled={loading}
      >
        Get New Fact
      </button>
    </div>
  );
}

export default CatFactWidget;
