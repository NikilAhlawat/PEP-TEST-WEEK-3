import { useEffect, useRef, useState } from "react";

export default function Output3() {
  const [messages, setMessages] = useState([]);

  const inputRef = useRef(null);
  const focusCountRef = useRef(0);
  const [focusCount, setFocusCount] = useState(0);

  const messageHistoryRef = useRef([]);

  const handleFocus = () => {
    focusCountRef.current += 1;
    setFocusCount(focusCountRef.current);
  };

  const handleAddMessage = () => {
    const value = inputRef.current.value;

    if (value.trim() === "") return;

    messageHistoryRef.current.push(value);
    setMessages([...messageHistoryRef.current]);

    inputRef.current.value = "";
  };

  const focusInput = () => {
    inputRef.current.focus();
  };

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-10 font-serif">
      <h1 className="text-3xl font-bold mb-6">
        Focus Tracker with Message History
      </h1>

      <div className="flex gap-3 items-center">
        <input
          ref={inputRef}
          type="text"
          placeholder="Type a message..."
          onFocus={handleFocus}
          className="w-[280px] h-10 border border-gray-400 px-3 text-lg outline-none"
        />

        <button
          onClick={handleAddMessage}
          className="h-10 px-4 border border-gray-400 bg-white hover:bg-gray-100"
        >
          Add
        </button>

        <button
          onClick={focusInput}
          className="h-10 px-4 border border-gray-400 bg-white hover:bg-gray-100"
        >
          Focus Input
        </button>
      </div>

      <p className="mt-5 text-lg font-semibold">
        Input Focus Count: <span className="font-bold">{focusCount}</span>
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-3">Message History:</h2>

      {messages.length === 0 ? (
        <p className="text-lg">No messages yet.</p>
      ) : (
        <ul className="list-disc pl-6 text-lg space-y-1">
          {messages.map((msg, index) => (
            <li key={index}>{msg}</li>
          ))}
        </ul>
      )}
    </div>
  );
}