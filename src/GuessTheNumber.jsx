import React, { useState } from "react";

function GuessTheNumber() {
  const generateRandom = () => Math.floor(Math.random() * 100) + 1;

  const [numberToGuess,setNumberToGuess] = useState(generateRandom);
  const [guess,setGuess] = useState("");
  const [message,setMessage] = useState("");
  const [attempts,setAttempts] = useState(0);

  const handleGuess = () => {
      let nums = parseInt(guess);
        if(isNaN(nums) || nums < 0 || nums> 100){
          setMessage("please eneter a number between 1 to 100")
          return;
        }
    setAttempts(attempts + 1);

    if(nums === numberToGuess){
      setMessage(`congratulation you find the number in ${attempts + 1} attempts.`)
      } else if(nums < numberToGuess){
        setMessage("your number is too low")
      } else {
        setMessage("your number is too high")
      }

  }

  const handleReset = () => {
    setNumberToGuess(generateRandom);
    setAttempts(0);
    setMessage("");
    setGuess("");
  }
  
  return (
    <div className="flex flex-col w-80 mx-2">
      <label htmlFor="name" className="font-bold">
        Type your number:
      </label>
      <input
        type="text"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        className="px-2 py-2 border-2 mt-2"
        placeholder="enter the number between 1 to 100"
      />
      <div className="flex justify-around mt-3">
        <button
          type="button"
          className="px-2 py-2 bg-green-500 text-white rounded-lg cursor-pointer"
          onClick={handleGuess}

        >
          check guess
        </button>
        <button
          type="button"
          className="px-2 py-2 bg-green-500 text-white rounded-lg cursor-pointer"
          onClick={handleReset}
        >
          Reset
        </button>
        <p>{message}</p>
      </div>
    </div>
  );
}

export default GuessTheNumber;
