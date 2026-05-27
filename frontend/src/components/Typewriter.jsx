import React, { useState, useEffect } from 'react';

const Typewriter = ({ words, typeSpeed = 100, eraseSpeed = 50, delayBetween = 2000 }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const activeWord = words[currentWordIndex];

    if (!isDeleting) {
      // Typing
      if (currentText.length < activeWord.length) {
        timer = setTimeout(() => {
          setCurrentText(activeWord.substring(0, currentText.length + 1));
        }, typeSpeed);
      } else {
        // Finished typing, pause before starting deletion
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, delayBetween);
      }
    } else {
      // Deleting
      if (currentText.length > 0) {
        timer = setTimeout(() => {
          setCurrentText(activeWord.substring(0, currentText.length - 1));
        }, eraseSpeed);
      } else {
        // Finished deleting, move to next word
        setIsDeleting(false);
        setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
      }
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, typeSpeed, eraseSpeed, delayBetween]);

  return (
    <span className="relative">
      <span className="bg-gradient-to-r from-primary-600 to-indigo-500 bg-clip-text text-transparent dark:from-primary-400 dark:to-indigo-300 font-extrabold">
        {currentText}
      </span>
      <span className="w-1.5 h-6 ml-1 bg-primary-600 dark:bg-primary-400 inline-block animate-[pulse_0.8s_infinite] align-middle"></span>
    </span>
  );
};

export default Typewriter;
