import { useState } from 'react'
import {InputBox} from './components'
import useCurrencyInfo from './hooks/useCurrencyInfo'


function App() {

const [from,setFrom]= useState("usd")
const [to,setTo]= useState("inr")
const [amount,setAmountchange]= useState(0)
const [convertedAmount,setconvertedAmountchange]= useState(0)

const convert = ()=>{
  setFrom(to)
  setTo(from)
  setAmountchange(convertedAmount)
  setconvertedAmountchange(amount)
}

const currencyInfo = useCurrencyInfo(from)

const options = Object.keys(currencyInfo)

const calculate = ()=>{
  setconvertedAmountchange(amount * currencyInfo[to])
}

  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')`,
      }}
    >
      <div className="w-full">
        <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              calculate();
            }}
          >
            <div className="w-full mb-1">
              <InputBox 
             label="From"
             amount={amount}
             onAmountChange={(amount)=> setAmountchange(amount)}
             onCurrencyChange={(currency)=> setFrom(currency)}
             currencyOptions={options}
             selectCurrency={from}
              />
            </div>
            <div className="relative w-full h-0.5">
              <button
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5 font-semibold text-xl"
                onClick={()=>{convert()}}
              >
                Swap
              </button>
            </div>
            <div className="w-full mt-1 mb-4">
            <InputBox 
             label="To"
             amount={convertedAmount}
             onCurrencyChange={(currency)=> setTo(currency)}
             currencyOptions={options}
             selectCurrency={to}
             amountDisable
              />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg font-bold text-2xl">
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App