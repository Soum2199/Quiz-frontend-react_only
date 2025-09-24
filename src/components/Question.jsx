import React from 'react'
import { useState, useContext } from 'react'
import { myBasket } from '../App'
import Timer from "./Timer";

function Question(props) {
  const {stage, myScore, mySetScore} = useContext(myBasket)
  const [indices, setIndices] =  useState(0)
  // const [score, setScore] = useState(0)
  const [ansStatus, setAnsStatus] = useState(false)
  const questionData = [
    {
      title: "What is the square root number of 900?",
      A: 45,
      B: 30,
      C: 75,
      D: 25,
      Answer: "B"  //30
    },
    {
      title: "What is the capital of India?",
      A: "Mumbai",
      B: "Delhi",
      C: "Bangalore",
      D: "Chennai",
      Answer: "B" //"Delhi"
    },
    {title: "What is an algorithm?",
      A: "a procedure used for grinding fruits",
      B: "a way of greeting people",
      C: "a procedure used for solving a problem or performing a computation",
      D: "a method used for solving a personal matter",
      Answer: "C"  //"a procedure used for solving a problem or performing a computation"
    },
    {
      title: "Which source of vitamin does sunlight gives us?",
      A: "Vitamin A",
      B: "Vitamin B",
      C: "Vitamin C",
      D: "Vitamin D",
      Answer: "D"  // vitamin D
    },
    {
      title: "What is the formula of (a + b)^2",
      A: "a^2 + 2*a*b + b^2",
      B: "2a + 2b",
      C: "a^2 + b^2",
      D: "a^2 - 2*a*b - b^2",
      Answer: "A"   //"a^2 + 2*a*b + b^2"
    } 
  ]

  function gotoNextQues() {
    if (ansStatus == true) {
      setAnsStatus(false)
    setIndices(indices+1)}
  else{
    alert("please select atleast one option")
  }}
  function gotoPreviousQues() {
    setIndices(indices-1)
  }
  function gotoResults() {
    // stage("/result")
    if (ansStatus == true) {
      setAnsStatus(false)
      stage("/result")}
    else{
      alert("please select atleast one option")
    }
  }
  function checkInput(params) {
    console.log(params)
    // let choseValue = params.target.value;
  // console.log(choseValue)
  if(questionData[indices].Answer == params)
  {mySetScore(myScore+1)}
  setAnsStatus(true)
  }
  return (
    <div>
      {props.children}
        <h1 style={{color: "rgb(108, 49, 5)"}}>Q{indices+1}.</h1>
        <h2>{questionData[indices].title}</h2>
        <div className='options'>
          <input name='select' type='radio' className='checkedValue' value={questionData[indices].A} onClick={function(){ checkInput("A") }
}/><label>{questionData [indices].A}</label> <br />
          <input name='select' type='radio' className='checkedValue' value={questionData[indices].B} onClick={function(){ checkInput("B") }
}/>
          <label>{questionData [indices].B}</label> <br />
          <input name='select' type='radio' className='checkedValue' value={questionData[indices].C} onClick={function(){ checkInput("C") }
}/><label>{questionData [indices].C}</label><br />
          <input name='select' type='radio' className='checkedValue' value={questionData[indices].D} onClick={function(){ checkInput("D") }
}/>
          <label>{questionData [indices].D}</label><br />
        </div>
        <br />
        {indices === questionData.length-1? <button className="btn btn-warning" onClick={gotoResults}>Submit</button> : <button className="btn btn-primary" onClick={gotoNextQues}>Next</button>}
        {indices === 0? <button className="btn btn-primary" onClick={gotoPreviousQues} disabled>Previous</button> : <button className="btn btn-primary" onClick={gotoPreviousQues}>Previous</button>}    
        <br />
        <br />
        {/* <span>{checkInput(props.Answer) ? "Correct answer" : "wrong answer"}</span> */}
        </div>
  )
}

export default Question