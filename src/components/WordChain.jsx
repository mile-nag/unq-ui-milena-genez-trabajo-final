import { useEffect, useRef } from "react";

const WordChain = ({ words }) => {
  const listRef = useRef(null);
  
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [words.length]);

  return (
    <section
      className="chain-screen sunken crt"
      aria-label="Cadena de palabras"
    >
      <p className="chain-header" aria-hidden="true">
        <span className="prompt-user">user@palabras:~$</span>
      </p>

      {words.length === 0 ? (
        <p className="chain-empty">
          # todavía no hay palabras. ¡escribí cualquier palabra para empezar!
        </p>
      ) : (
        <ol ref={listRef} className="chain-list" tabIndex={0}>
          {words.map((word) => (
            <li key={word} className="chain-item">
              <span className="chain-word">{word}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
};

export default WordChain;
