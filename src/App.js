import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const levels = [
    { pairs: 4, time: 60 },  // 1단계
    { pairs: 6, time: 50 },  // 2단계
    { pairs: 8, time: 40 },  // 3단계
    { pairs: 10, time: 35 }, // 4단계
    { pairs: 12, time: 30 }, // 5단계
  ];

  const [level, setLevel] = useState(1);
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [timeLeft, setTimeLeft] = useState(levels[0].time);
  const [attempts, setAttempts] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  // 카드 생성
  const generateCards = (pairs) => {
    let arr = [];
    for (let i = 1; i <= pairs; i++) {
      arr.push(i, i);
    }
    return arr.sort(() => Math.random() - 0.5);
  };

  // 레벨 시작/초기화
  useEffect(() => {
    setCards(generateCards(levels[level - 1].pairs));
    setMatched([]);
    setFlipped([]);
    setAttempts(0);
    setTimeLeft(levels[level - 1].time);
    setGameOver(false);
  }, [level]);

  // 타이머
  useEffect(() => {
    if (gameOver) return;
    if (timeLeft <= 0) {
      setGameOver(true);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, gameOver]);

  // 카드 클릭
  const handleFlip = (index) => {
    if (
      flipped.length === 2 ||
      flipped.includes(index) ||
      matched.includes(index) ||
      gameOver
    ) {
      return;
    }

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      setAttempts((a) => a + 1);

      if (cards[first] === cards[second]) {
        const newMatched = [...matched, first, second];
        setMatched(newMatched);

        // ✅ 여기서 클리어 체크
        if (newMatched.length === cards.length) {
          if (level < 5) {
            setTimeout(() => {
              alert(`🎉 ${level}단계 클리어! 다음 단계로 갑니다 🚀`);
              setLevel((prev) => prev + 1);
            }, 500);
          } else {
            setTimeout(() => {
              alert("🏆 모든 단계 클리어! 축하합니다!");
              setGameOver(true);
            }, 500);
          }
        }
      }

      setTimeout(() => setFlipped([]), 1000);
    }
  };

  // 다시하기 버튼
  const restart = () => {
    setLevel(1);
  };

  return (
    <div className="container">
      <h1>🃏 카드 뒤집기 게임</h1>
      <h2>Level {level}</h2>
      <div className="stats">
        <p>⏳ 남은 시간: {timeLeft}s</p>
        <p>🎯 시도 횟수: {attempts}</p>
      </div>

      <div className="grid">
        {cards.map((num, index) => {
          const isFlipped = flipped.includes(index) || matched.includes(index);
          return (
            <div
              key={index}
              className={`card ${isFlipped ? "flipped" : ""} ${
                matched.includes(index) ? "matched" : ""
              }`}
              onClick={() => handleFlip(index)}
            >
              <div className="card-inner">
                <div className="card-front">❓</div>
                <div className="card-back">{num}</div>
              </div>
            </div>
          );
        })}
      </div>

      {gameOver && (
        <button className="restart-btn" onClick={restart}>
          🔄 다시하기
        </button>
      )}
    </div>
  );
}

export default App;
