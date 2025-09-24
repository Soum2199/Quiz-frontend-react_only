import { useState, createContext } from "react";
import './App.css';
import Homepage from './components/Homepage';
import Question from './components/Question';
import Result from './components/Result';
import Timer from "./components/Timer";
export const myBasket = createContext()

function App() {
  const [gameStage, setGameStage] = useState("/")
  const [score, setScore] = useState(0)
  // export const myBasket = createContext()
  return (
    <div className="App">
      <myBasket.Provider value={{stage: setGameStage, myScore: score, mySetScore: setScore}}>
      {gameStage === "/" && <Homepage/>}
      {gameStage === "/quest" && <Question><Timer/></Question>}
      {gameStage === "/result" && <Result />}
      </myBasket.Provider>
    </div>
  );
}

export default App;
// <myBasket.Provider> </myBasket.Provider>