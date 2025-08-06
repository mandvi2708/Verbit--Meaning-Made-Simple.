// src/components/History.jsx
const History = ({ history, onSearch }) => {
  return (
    <div className="mt-6 text-center">
      <h2 className="text-xl font-semibold">Search History</h2>
      <div className="flex flex-wrap justify-center gap-2 mt-2">
        {history.map((word, idx) => (
          <button
            key={idx}
            className="bg-blue-100 px-3 py-1 rounded hover:bg-blue-200"
            onClick={() => onSearch(word)}
          >
            {word}
          </button>
        ))}
      </div>
    </div>
  );
};

export default History;
