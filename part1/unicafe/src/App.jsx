import { useState } from 'react'


const Header = ({ text }) => {
  return (
    <h1>
      {text}
    </h1>
  )
}


const Button = ({ name, handleClick }) => {

  return (
    <>
      <button onClick={handleClick}>
        {name}
      </button>
    </>
  )

}

const StatisticLine = ({ text, value }) => {
  return (
   <tr><td>{text}</td><td>{value}</td></tr>
  )}


const Statistics = ({ good, neutral, bad }) => {

  const all = good + neutral + bad
  const average = (all === 0) ? 0 : ((good - bad) / all)
  const positive = (all === 0) ? 0 : ((good / all) * 100)

if(all === 0){
    return (
    <div>
      <h2>Statistics</h2>
      <p>No feedback given</p>
    </div>
  )
}
 
  return (
    <div>
      <h2>Statistics</h2>
      <table>
        <tbody>
             <StatisticLine text = "good" value = {good} />
            <StatisticLine text = "neutral" value = {neutral} />
            <StatisticLine text = "bad" value = {bad} />
            <StatisticLine text = "all" value = {all} />
           <StatisticLine text = "average" value = {average} />
           <StatisticLine text = "positive" value = {positive + "%"} />
        </tbody>
      </table>

    </div>
  )
}


const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const onGood = () => {

    setGood((prevGood) => prevGood + 1)
  }


  const onNeutral = () => {

    setNeutral((prevNeutral) => prevNeutral + 1)
  }



  const onBad = () => {

    setBad((prevBad) => prevBad + 1)
  }


  return (
    <div>

      <Header text="Give Feedback" />
      <Button name="good" handleClick={onGood} />
      <Button name="neutral" handleClick={onNeutral} />
      <Button name="bad" handleClick={onBad} />
      <Statistics good={good} neutral={neutral} bad={bad} />

    </div>


  )

}

export default App