export default function TempInputs({
  celsius,
  fahrenheit,
  handleCelsius,
  handleFahrenheit,
}) {
  return (
    <div>
      <div>
        <label>Celsius:</label>
        <input value={celsius} onChange={handleCelsius} />
      </div>

      <br />

      <div>
        <label>Fahrenheit:</label>
        <input value={fahrenheit} onChange={handleFahrenheit} />
      </div>
    </div>
  );
}