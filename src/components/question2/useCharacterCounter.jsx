import { useState, useEffect } from "react";

const limit = 50;

const useCharacterCounter = () => {
  const [text, setText] = useState("");
  const [remaining, setRemaining] = useState(limit);

  useEffect(() => {
    setRemaining(limit - text.length);
  }, [text]);

  const handleChange = (e) => {
    const value = e.target.value;

    if (value.length <= limit) {
      setText(value);
    }
  };

  return {
    text,
    remaining,
    total: text.length,
    handleChange,
  };
};

export default useCharacterCounter;
