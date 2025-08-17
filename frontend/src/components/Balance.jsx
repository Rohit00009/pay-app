export const Balance = ({ value }) => {
  return (
    <div className="text-xl font-medium">
      Your balance: Rs {Number(value).toFixed(2)}
    </div>
  );
};
