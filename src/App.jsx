import React, { useEffect, useState } from "react";

const IMAGE_SIZE = 120;
const TOLERANCE = 30;

const questions = [
  {
    image: "https://picsum.photos/id/237/120", // Dog
    target: { x: 450, y: 150 },
  },
  {
    image: "https://picsum.photos/id/1025/120", // Bird
    target: { x: 300, y: 300 },
  },
  {
    image: "https://picsum.photos/id/1062/120", // Mountain
    target: { x: 550, y: 250 },
  },
  {
    image: "https://picsum.photos/id/1084/120", // Sea
    target: { x: 200, y: 180 },
  },
  {
    image: "https://picsum.photos/id/1074/120", // Tree
    target: { x: 500, y: 350 },
  },
];

export default function App() {
  const [current, setCurrent] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [matched, setMatched] = useState(false);
  const [score, setScore] = useState(0);

  // Random starting position for each question
  useEffect(() => {
    setPosition({
      x: Math.floor(Math.random() * 200),
      y: Math.floor(Math.random() * 400),
    });

    setMatched(false);
  }, [current]);

  const handleDrop = (e) => {
    e.preventDefault();

    const newPosition = {
      x: e.clientX - IMAGE_SIZE / 2,
      y: e.clientY - IMAGE_SIZE / 2,
    };

    setPosition(newPosition);

    const target = questions[current].target;

    const correct =
      Math.abs(newPosition.x - target.x) < TOLERANCE &&
      Math.abs(newPosition.y - target.y) < TOLERANCE;

    if (correct) {
      setMatched(true);
      setScore((prev) => prev + 1);

      setTimeout(() => {
        setCurrent((prev) => prev + 1);
      }, 1000);
    }
  };

  if (current >= questions.length) {
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "100px",
          fontSize: "30px",
        }}
      >
        <h1>Quiz Completed!</h1>
        <p>
          Score: {score} / {questions.length}
        </p>
      </div>
    );
  }

  const target = questions[current].target;

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      style={{
        width: "100vw",
        height: "100vh",
        position: "relative",
      }}
    >
      <h2 style={{ marginLeft: 20 }}>
        Question {current + 1} / {questions.length}
      </h2>

      {/* Target */}
      <div
        style={{
          position: "absolute",
          left: target.x,
          top: target.y,
          width: IMAGE_SIZE,
          height: IMAGE_SIZE,
          border: `4px dashed ${matched ? "green" : "red"}`,
          background: matched
            ? "rgba(0,255,0,0.2)"
            : "rgba(255,0,0,0.1)",
        }}
      />

      {/* Draggable Image */}
      <img
        src={questions[current].image}
        alt="quiz"
        draggable
        style={{
          position: "absolute",
          left: position.x,
          top: position.y,
          width: IMAGE_SIZE,
          cursor: "grab",
        }}
      />

      {matched && (
        <div
          style={{
            position: "absolute",
            top: 60,
            left: 20,
            color: "green",
            fontSize: "24px",
            fontWeight: "bold",
          }}
        >
          Correct!
        </div>
      )}
    </div>
  );
}