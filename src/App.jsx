import React from 'react'
import './App.css'
import { useState } from 'react'
const App = () => {
  const[amount,setAmount]=useState("");
  const[from,setForm]=useState("INR");
  const[to,setTo]=useState("USD");
  const[result,setResult]=useState("");
  async function cunvertcurrency() {
    let response=await fetch(
   `https://api.frankfurter.dev/v1/latest?amount=${amount}&from=${from}&to=${to}`   
    );
    const data= await response.json();
    console.log(data)
    setResult(data.rates[to]);
  }
    function amt(event){
      setAmount(event.target.value)
    }
    function form(event){
      setForm(event.target.value)
    }
    function tofrom(event){
      setTo(event.target.value)
    }
  
  return (
    <div className='box'>
      
        <h2 className='title'>currency Converter </h2>
        <input className='input' type="number" placeholder='Enter amount'  onChange={amt}/>
      <div>
      <select onChange={form}>
        <option value="INR">INR</option>
        <option value="USD">USD</option>
      <option value="EUR">EUR</option>
        <option value="GBP">GBP</option>
      </select>
      <span>➜</span>
      <select onChange={tofrom}>
        <option value="INR">INR</option>
        <option value="USE">USD</option>
        <option value="EUR">EUR</option>
        <option value="GBP">GBP</option>
      </select><br /><br />
      </div>
      <button onClick={cunvertcurrency} className='button'>Convert</button>
      <h2>
        {amount} {from}= {result} {to}     
         </h2>
    </div>
  )
}

export default App