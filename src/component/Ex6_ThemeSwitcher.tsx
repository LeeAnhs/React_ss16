import React, { useState } from 'react';
import '../style/Ex6_ThemeSwitcher.css';

const ThemeSwitcher: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleToggle = () => setIsDarkMode((prev) => !prev);

  return (
    <div className={isDarkMode ? "theme-container dark" : "theme-container light"}>
      <div className="theme-title">
        {isDarkMode
          ? <><span role="img" aria-label="moon" style={{marginRight: 10}}></span><b>Chế độ Tối đang bật</b></>
          : <><span role="img" aria-label="sun" style={{marginRight: 10}}></span><b>Chế độ Sáng đang bật</b></>
        }
      </div>
      <button className="theme-btn" onClick={handleToggle}>
        Chuyển theme
      </button>
    </div>
  );
};

export default ThemeSwitcher;