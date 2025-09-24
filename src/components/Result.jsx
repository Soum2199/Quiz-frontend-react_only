import React, {useContext} from 'react'
import { myBasket } from '../App'

function Result() {
  const {stage, myScore, mySetScore} = useContext(myBasket);
  function resetAgain(){
    stage("/")
    mySetScore(0)
  }
  return (
    <div>
        <h2>Total score:</h2>
        <pre>  {myScore}  </pre>
        <br />
        <button className="btn btn-outline-primary btn-lg" onClick={resetAgain}>Play Again</button>
    </div>
  )
}

export default Result