import React from 'react'
import { useState } from 'react'

const App = () => {
  const [carData,setCData] = useState({
    manufacturer:"Toyota",
    model:"",
    year:2025
  });

  // const manufChngHandler = (e)=>{
  //   setCData({...carData,
  //     manufacturer:e.target.value})
  // }
  // const modelChngHandler = (e)=>{
  //   setCData(prevCd =>({
  //     ...prevCd,
  //     model : e.target.value
  //   }))
  // }
  // const yearChangeHandler = (e)=>{
  //   setCData({
  //     ...carData,
  //     year : e.target.value
  //   })
  // }
  
  const confirmHandler = ()=>{
    alert(`Confirm ur booking  recheck the below details
      Manufacurer: ${carData.manufacturer}
      Model : ${carData.model}
      year:${carData.year}`)
  }
  const inputHandler = (e) =>{
    // const name = e.target.name;
    // const value = e.target.value;

    const {name,value} = e.target

    setCData({
      ...carData,
      [name] : value
    })
  }

  return (
    <div>
      <h2>Kindly  fill the details to know  ur  specificatyions</h2>
      <h3>Manufacturer:{carData.manufacturer} | {carData.model} | {carData.year}</h3>
      <input type="text"
            name = "manufacturer"
            value = {carData.manufacturer}
            placeholder="Enter manuffacturer"
            onChange={inputHandler} />
            <br /><br />
      <input type="text"
              name = "model"
              value = {carData.model}
              placeholder="enter model naem"
              onChange={inputHandler} />
              <br /><br />
      <input type="text"
            name="year"
            value={carData.year}
            placeholder="Enter year"
            onChange={inputHandler} />
            <br /><br />
        <button onClick={confirmHandler}>
          Confirm ur Booking
        </button>
          
      
    </div>
  )
}

export default App