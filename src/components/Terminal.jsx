import { useState, useEffect } from 'react';
import "./Terminal.css"; // Optional CSS for styling

// Sample lines to display in the terminal animation
const terminalLines = [
  "Initializing security diagnostics...",
  "Loading threat database...",
  "Scanning public endpoints...",
  "Analyzing firewall rules...",
  "Detecting misconfigurations...",
  "Evaluating encryption standards...",
  "Cross-referencing known vulnerabilities...",
  "Generating risk assessment report...",
  "Complete. No critical issues found!",
];

/**
 * Terminal component that displays an animated, type‑writer style terminal.
 * It sequentially reveals each line with a short delay to mimic a real‑time scan.
 * The component is styled to resemble a dark terminal window with a blinking cursor.
 */
const Terminal = () => {
  const [displayedLines, setDisplayedLines] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // If all lines have been shown, stop the animation.
    if (currentIndex >= terminalLines.length) return;

    const timeout = setTimeout(() => {
      setDisplayedLines((prev) => [...prev, terminalLines[currentIndex]]);
      setCurrentIndex((i) => i + 1);
    }, 800); // Adjust speed as needed

    return () => clearTimeout(timeout);
  }, [currentIndex]);

  return (
    <div className="terminal-container" aria-label="Animated security diagnostic terminal">
      {displayedLines.map((line, idx) => (
        <div key={idx} className="terminal-line">
          {line}
        </div>
      ))}
      {/* Blinking cursor when animation is ongoing */}
      {currentIndex < terminalLines.length && (
        <div className="terminal-line cursor">_</div>
      )}
    </div>
  );
};

export default Terminal;
