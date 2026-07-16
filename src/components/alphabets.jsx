const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function Alphabets({ selectedLetter, setSelectedLetter, setCurrentPage }) {
  return (
    <div className="all">
      {letters.map((letter) => (
        <button
          key={letter}
          className={
            selectedLetter === letter ? "letter-btn active-letter" : "letter-btn"
          }
          onClick={() => {
            setSelectedLetter(letter);
            setCurrentPage(1);
          }}
        >
          {letter}
        </button>
      ))}
    </div>
  );
}

export default Alphabets;