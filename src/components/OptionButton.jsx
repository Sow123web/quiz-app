function OptionButton({ option, selected, correct, onClick, disabled }) {
  let className = "option-btn";

  if (selected) {
    if (option === correct) className += " correct";
    else if (option === selected) className += " wrong";
    else className += " faded";
  }

  return (
    <button className={className} onClick={onClick} disabled={disabled}>
      {option}
    </button>
  );
}

export default OptionButton;