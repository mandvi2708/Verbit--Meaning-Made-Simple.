import React, { useState } from 'react';
import axios from 'axios';
import SearchInput from './components/SearchInput';
import WordDetails from './components/WordDetails';
import History from './components/History';

const App = () => {
  const [wordData, setWordData] = useState(null);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);
  const [darkMode, setDarkMode] = useState(false); // 🌗 theme state

  // Toggle dark/light mode
  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  // Fetch API
  const fetchWord = async (word) => {
    try {
      const res = await axios.get(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
      setWordData(res.data[0]);
      setError('');
      setHistory((prev) => {
        const updated = [word, ...prev.filter((w) => w !== word)];
        return updated.slice(0, 10);
      });
    } catch (err) {
      setError('Word not found. Try another.');
      setWordData(null);
    }
  };

  return (
    <div className={`${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-800'} min-h-screen p-4 transition-colors duration-300`}>
      {/* Theme Toggle Button */}
      <div className="flex justify-end">
        <button
          onClick={toggleTheme}
          className="px-4 py-2 mb-2 rounded bg-blue-500 text-white hover:bg-blue-600 transition"
        >
          {darkMode ? '🌞 Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>

      {/* Title */}
      <h1 className="text-3xl text-center font-bold mb-4">📘 Dictionary App</h1>

      {/* Search Input */}
      <SearchInput onSearch={fetchWord} />

      {/* History */}
      {history.length > 0 && <History history={history} onSearch={fetchWord} />}

      {/* Error */}
      {error && <p className="text-center text-red-500 mt-4">{error}</p>}

      {/* Word Data */}
      {wordData && <WordDetails wordData={wordData} darkMode={darkMode} />}
    </div>
  );
};

export default App;
