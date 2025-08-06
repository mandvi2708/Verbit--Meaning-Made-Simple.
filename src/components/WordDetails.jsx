import React from 'react';

const WordDetails = ({ wordData }) => {
  const { word, phonetic, phonetics, meanings } = wordData;

  // Get the first available audio pronunciation
  const audioUrl = phonetics?.find(p => p.audio)?.audio;

  const playAudio = () => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.play();
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white shadow-md rounded p-6 mt-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold capitalize">{word}</h2>
          {phonetic && <p className="italic text-gray-500">{phonetic}</p>}
        </div>
       {audioUrl && (
  <button
    onClick={playAudio}
    className="ml-4 p-2 rounded-full hover:bg-gray-200 transition"
    aria-label="Play pronunciation"
    title="Play pronunciation"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 24 24"
      className="w-6 h-6 text-blue-600"
    >
      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.06c1.48-.74 2.5-2.26 2.5-4.03z" />
    </svg>
  </button>
)}

      </div>

      {meanings.map((meaning, index) => (
        <div key={index} className="mt-4">
          <p className="font-bold capitalize text-lg">{meaning.partOfSpeech}</p>
          <ul className="list-disc list-inside">
            {meaning.definitions.map((def, i) => (
              <li key={i} className="mb-2">
                <span className="text-gray-800">{def.definition}</span>
                {def.example && (
                  <p className="text-sm text-gray-500 mt-1">→ {def.example}</p>
                )}
              </li>
            ))}
          </ul>

          {/* Synonyms */}
          {meaning.synonyms && meaning.synonyms.length > 0 && (
            <div className="mt-2 text-sm text-gray-700">
              <span className="font-medium">Synonyms:</span>{' '}
              {meaning.synonyms.slice(0, 5).join(', ')}
            </div>
          )}

          {/* Antonyms */}
          {meaning.antonyms && meaning.antonyms.length > 0 && (
            <div className="text-sm text-gray-700">
              <span className="font-medium">Antonyms:</span>{' '}
              {meaning.antonyms.slice(0, 5).join(', ')}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default WordDetails;
