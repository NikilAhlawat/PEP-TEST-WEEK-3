import useCharacterCounter from "./useCharacterCounter";
import CounterInfo from "./CounterInfo";

const Output = () => {
  const { text, remaining, total, handleChange } = useCharacterCounter();

  return (
    <div>
      <h2>Live Character Counter</h2>

      <input
        value={text}
        onChange={handleChange}
        placeholder="Type here.."
        
      />

      <CounterInfo total={total} remaining={remaining} />
    </div>
  );
};



export default Output;
