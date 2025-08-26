function InputBar(prop: {
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <input
      className="focus:outline-none border-b-2 border-amber-200 p-1 mb-5"
      {...prop}
    />
  );
}

export default InputBar;
