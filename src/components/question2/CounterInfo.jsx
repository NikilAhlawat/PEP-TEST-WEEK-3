const CounterInfo = ({ total, remaining }) => {
  return (
    <div>
      <p>Total Characters: {total}</p>
      <p>Remaining Characters: {remaining}</p>

      {remaining <= 10 && remaining > 0 && (
        <p style={{ color: "orange" }}>
          Warning: Only {remaining} characters left!
        </p>
      )}

      {remaining === 0 && (
        <p style={{ color: "red" }}> Character limit reached!
        </p>
      )}
    </div>
  );
};

export default CounterInfo