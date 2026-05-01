
import { FaToggleOn,FaToggleOff } from "react-icons/fa";
import Homepage from "./pages/homepage";
import { useState } from "react";

function App() {
  const[darkmode,setdarkmode]=useState(false)
  return (
    <>
    <div className= {`bg-black overflow-x-hidden ${darkmode ? 'dark':""} dark:bg-zinc-900 h-screen `}>

   
  <div className=' transition-all transition-delay-500 m-0 p-0 '
  >
    {darkmode?(<button className="text-white  text-4xl hover:rounded-lg dark:text-blck" onClick={()=>{setdarkmode(false)
    }}>
    <FaToggleOff />
    </button>):
      (<button  onClick={()=>{setdarkmode(!darkmode)
    }} >
    < FaToggleOn className="text-white hover:rounded-lg-400 text-4xl dark:text-zinc-900 "/>
    </button>)}
  </div>
  <Homepage/>
    </div>
    
    </>
  )
}

export default App;
