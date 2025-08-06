import React, { useState } from "react";

const Dictionary = () => {
  const [word, setWord] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const fetchMeaning = async () => {
    try {
      const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
      if (!res.ok) {
        throw new Error("Word not found");
      }
      const data = await res.json();
      setResult(data[0]);
      setError("");
    } catch (err) {
      setResult(null);
      setError(err.message);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">📖 Dictionary</h1>
      <input
        type="text"
        value={word}
        onChange={(e) => setWord(e.target.value)}
        placeholder="Enter a word"
        className="border border-gray-300 rounded px-3 py-2 w-full mb-2"
      />
      <button
        onClick={fetchMeaning}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Search
      </button>

      {error && <p className="text-red-500 mt-4">{error}</p>}

      {result && (
        <div className="mt-4">
          <h2 className="text-xl font-semibold">{result.word}</h2>
          <p className="italic">{result.meanings[0]?.partOfSpeech}</p>
          <p className="mt-2">{result.meanings[0]?.definitions[0]?.definition}</p>
        </div>
      )}
    </div>
  );
};

export default Dictionary;
