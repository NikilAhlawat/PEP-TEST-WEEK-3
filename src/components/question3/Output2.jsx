import { useState } from "react";
import TempInputs from "./TempInputs";
import { useTempSync } from "./useTemperatureSync";

export default function Output() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  const [type, setType] = useState("c");

  useTempSync(type, celsius, fahrenheit, setCelsius, setFahrenheit);

  const handleCelsius = (e) => {
    setType("c");
    setCelsius(e.target.value);
  };

  const handleFahrenheit = (e) => {
    setType("f");
    setFahrenheit(e.target.value);
  };

  return (
    <div>
      <h2>Temperature Converter</h2>

      <TempInputs
        celsius={celsius}
        fahrenheit={fahrenheit}
        handleCelsius={handleCelsius}
        handleFahrenheit={handleFahrenheit}
      />
    </div>
  );
}