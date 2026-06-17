import { useState } from "react";



const App = () => {
  const [input, setInput] = useState("");

  // click start
  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  // click clear
  const handleClear = () => {
    setInput("");
  };

  // click delete
  const handledelete = () => {
    setInput((prev) => String(prev).slice(0, -1));
  };

  // handleCalculate
  const handleCalculate = () => {
    try {
      if (input) {
        setInput(eval(input).toString());
      }
    } catch {
      setInput("Error");
    }
  };



  return (
    <div className="calculater-container">

      <div className="calculater">
        <div className="display">{input || "0"}</div>
        <div className="buttons">
          <button className="btn control" onClick={handleClear}>C</button>
          <button className="btn control" onClick={handledelete}>DEL</button>
          <button className="btn start" onClick={() => handleClick("%")}>%</button>
          <button className="btn start" onClick={() => handleClick("/")}>/</button>


          <button className="btn " onClick={() => handleClick("7")}>7</button>
          <button className="btn " onClick={() => handleClick("8")}>8</button>
          <button className="btn" onClick={() => handleClick("9")}>9</button>
          <button className="btn start" onClick={() => handleClick("*")}>x</button>


          <button className="btn " onClick={() => handleClick("4")}>4</button>
          <button className="btn " onClick={() => handleClick("5")}>5</button>
          <button className="btn" onClick={() => handleClick("6")}>6</button>
          <button className="btn start" onClick={() => handleClick("-")}>-</button>


          <button className="btn " onClick={() => handleClick("1")}>1</button>
          <button className="btn " onClick={() => handleClick("2")}>2</button>
          <button className="btn" onClick={() => handleClick("3")}>3</button>
          <button className="btn start" onClick={() => handleClick("+")}>+</button>

          <button className="btn zero" onClick={() => handleClick("0")}>0</button>
          <button className="btn " onClick={() => handleClick(".")}>.</button>
          <button className="btn equals" onClick={handleCalculate}>=</button>


        </div>
      </div>

    </div>

  )
}

export default App