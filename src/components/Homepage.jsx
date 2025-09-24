import React from 'react'
import { useContext } from 'react'
import { myBasket } from '../App'

function Homepage() {
  const {stage} = useContext(myBasket);
  function gotoQues() {
    stage("/quest")
  }
  return (
    <div>
      <h2><em>Welcome to Quiz Application.</em></h2>
      <button className="btn btn-secondary btn-lg bg-opacity-75" onClick={gotoQues}>Start Quiz</button>
    </div>
  )
}
// class="opacity-75"
export default Homepage