import { useState } from 'react'
import Spline from '@splinetool/react-spline';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <>
      {/* Main container with relative positioning */}
      <div className="relative w-screen h-screen">
        
        {/* Spline animation as background */}
        <Spline 
          className="absolute inset-0 z-0" 
          scene="https://prod.spline.design/3LeB4XwAck8qKoEB/scene.splinecode" 
        />

        {/* Dark overlay layer */}
        <div className="absolute inset-0 bg-black/20 z-10"></div>

        {/* Text content in front of the animation */}
        <div className="relative z-20 flex items-center justify-center h-full">
          <div className="text-center text-black">
          <h1 className="text-6xl font-bold font-serif text-transparent bg-clip-text bg-gradient-to-r from-red-700 to-purple-800 animate-fadeIn">
  Welcome to Fluid Game
</h1>
<p className="mt-4 font-semibold text-2xl delay-100 text-transparent bg-clip-text bg-gradient-to-r from-black to-red-700 animate-fadeIn ">
  Experience the future with us, where the boundaries of reality and imagination blur. 
  <br /> 
  Dive into immersive gameplay, dynamic environments, and endless possibilities.
  <br /> 
  Are you ready to join the evolution of gaming?
</p>

<button className="mt-8 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform transition-all duration-300 hover:scale-105">
  Get Started
</button>
          </div>
        </div>
      </div>
    </>
    </>
  )
}

export default App
