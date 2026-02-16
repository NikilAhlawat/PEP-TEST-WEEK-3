import { useEffect } from "react";

export function useTempSync(type, celsius, fahrenheit, setCelsius, setFahrenheit) {
  useEffect(() => {
    if (type === "c") {
      if (celsius === "") {
        setFahrenheit("");
        return;
      }

      const f = (Number(celsius) * 9) / 5 + 32;
      setFahrenheit(f);
    }

    if (type === "f") {
      if (fahrenheit === "") {
        setCelsius("");
        return;
      }

      const c = ((Number(fahrenheit) - 32) * 5) / 9;
      setCelsius(c);
    }
  }, [type, celsius, fahrenheit]);
}