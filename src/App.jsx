import React, { useState, useEffect } from 'react';

const WeatherApp = () => {
  const [temperature, setTemperature] = useState('17°');
  const [city, setCity] = useState('Loca');
  const [dateTime, setDateTime] = useState('11:01 - Monday 2025-07-28');
  const [weatherIcon, setWeatherIcon] = useState('');
  const [condition, setCondition] = useState('Condition');
  const [searchInput, setSearchInput] = useState('');

  // Function to get day name
  const getDayFullName = (num) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[num] || "Don't Know";
  };

  // Function to fetch weather data
  const fetchData = async (target) => {
    try {
      const url = `https://api.weatherapi.com/v1/current.json?key=c4e833c518f444aaaf3144653252907&q=${target}`;
      const response = await fetch(url);
      const data = await response.json();

      const {
        current: {
          temp_c,
          condition: { text, icon },
        },
        location: { name, localtime },
      } = data;

      updateWeather(temp_c, name, localtime, icon, text);
    } catch (error) {
      alert('Location not found');
    }
  };

  // Function to update weather state
  const updateWeather = (temp, cityName, time, emoji, text) => {
    const exactTime = time.split(' ')[1];
    const exactDate = time.split(' ')[0];
    const exactDay = getDayFullName(new Date(exactDate).getDay());

    setTemperature(`${temp}°`);
    setCity(cityName);
    setDateTime(`${exactTime} - ${exactDay} ${exactDate}`);
    setWeatherIcon(emoji);
    setCondition(text);
  };

  // Handle search submit
  const handleSearch = () => {
    if (searchInput.trim()) {
      fetchData(searchInput);
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // Load default location on mount
  useEffect(() => {
    fetchData('delhi');
  }, []);

  // Inline styles
  const styles = {
    appContainer: {
      width: '100%',
      height: '100vh',
      position: 'relative',
      fontFamily: "'Roboto', sans-serif",
    },
    container: {
      width: '100%',
      height: '100vh',
      backgroundColor: 'black',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
    },
    backgroundOverlay: {
      content: '""',
      width: '100%',
      height: '100%',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      position: 'absolute',
      opacity: 0.4,
      top: 0,
      left: 0,
    },
    weather: {
      zIndex: 2,
      display: 'flex',
      alignItems: 'center',
      color: 'white',
      position: 'relative',
    },
    weatherDiv: {
      margin: '0.625rem',
    },
    weather1: {
      fontSize: '4rem',
      fontWeight: 'bold',
    },
    weather2: {
      display: 'flex',
      flexDirection: 'column',
    },
    weather2P: {
      fontSize: '2rem',
      margin: 0,
    },
    weather2Span: {
      fontSize: '0.75rem',
    },
    weather3: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    },
    weather3P: {
      margin: 0,
    },
    weather3Img: {
      width: '4rem',
      height: '4rem',
    },
    weather3Span: {
      margin: '0.3rem',
    },
    nav: {
      height: '100px',
      borderRadius: '100px 100px 0 0',
      padding: '1rem 0',
      boxShadow: '0 0 25px rgba(0, 0, 0, 0.18)',
      position: 'absolute',
      bottom: 0,
      width: '100%',
      backgroundColor: 'rgba(180, 177, 177, 0.075)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 3,
    },
    searchContainer: {
      width: '70%',
      display: 'grid',
      gridTemplateColumns: '5fr 1fr',
      gap: 0,
    },
    searchField: {
      fontSize: '1.1rem',
      outline: 'none',
      color: 'white',
      backgroundColor: 'transparent',
      padding: '1rem 0',
      border: 'none',
      borderBottom: '2px solid white',
      width: '98%',
    },
    button: {
      backgroundColor: 'rgb(255, 195, 100)',
      borderRadius: '0 25px 25px 0',
      fontSize: '1.1rem',
      color: 'white',
      outline: 'none',
      border: 'none',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease',
    },
  };

  return (
    <div style={styles.appContainer}>
      <div style={styles.container}>
        <div style={styles.backgroundOverlay}></div>
        <div style={styles.weather}>
          <div style={{ ...styles.weatherDiv, ...styles.weather1 }}>
            {temperature}
          </div>
          <div style={{ ...styles.weatherDiv, ...styles.weather2 }}>
            <p style={styles.weather2P}>{city}</p>
            <span style={styles.weather2Span}>{dateTime}</span>
          </div>
          <div style={{ ...styles.weatherDiv, ...styles.weather3 }}>
            <p style={styles.weather3P}>
              {weatherIcon && (
                <img 
                  src={weatherIcon} 
                  alt={condition} 
                  style={styles.weather3Img}
                />
              )}
            </p>
            <span style={styles.weather3Span}>{condition}</span>
          </div>
        </div>
      </div>

      <nav style={styles.nav}>
        <div style={styles.searchContainer}>
          <input
            type="text"
            placeholder="Search Location"
            style={styles.searchField}
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button 
            onClick={handleSearch}
            style={styles.button}
            onMouseOver={(e) => e.target.style.backgroundColor = 'rgb(255, 175, 70)'}
            onMouseOut={(e) => e.target.style.backgroundColor = 'rgb(255, 195, 100)'}
          >
            Search
          </button>
        </div>
      </nav>
    </div>
  );
};

export default WeatherApp;