import React from 'react'
import { myBasket } from '../App'

function Timer() {
    const [minutes, setMinutes] = React.useState(2)
    const [second, setSecond] = React.useState(0)
    const {stage} = React.useContext(myBasket);

    React.useEffect(function () {
        const countdown = setInterval(function () {
            if (second > 0) {
                setSecond(second-1)
            }
            else{
                if (minutes > 0) {
                    setMinutes(minutes-1)
                    setSecond(59)
                }
            }
        }, 1000)
        return () => clearInterval(countdown)
    }, [minutes, second])

    function collecting() {
        if (minutes == 0 && second == 0) {
            alert("Time is up")
            stage("/result")
        }  
    }
  return (
    <div>
        <h3 className="text-body-primary">Time left: </h3>
        <h3 className="text-body-secondary">{minutes} : {second < 10 ? `0${second}` : second}</h3>
        {collecting()}
    </div>
  )
}

export default Timer