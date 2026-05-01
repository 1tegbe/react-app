 import ITC from "../picture/image.png"
 const Projectcomponent=()=>{
     
    return(
<>
<div className="bg-zinc-900 rounded-lg my-20 sm:w-full sm:h-full md:mx-40 md:w-290 md:h-150 p-5 shadow-xl shadow shadow-black dark:shadow-black">
 <h1 className="text-white font-bold md:text-4xl md:text-xl p-8 font-[manrope] underline decoration-blue-400"> My Project</h1> 
 <div className="flex flex-row overflow-y-hidden">
    <div className="flex flex-col bg-white rounded rounded-xl md:mx-19 shadow shadow-xl"><img src={ITC} className="rounded rounded-xl "/><a href="https://itc-lake.vercel.app/" className=" underline md:text-2xl sm:text-md p-2 hover:text-blue-600 text-center font-[manrope]">Booking system</a></div>
    <div><img src=""></img></div>
    <div><img src=""></img></div>
    
 </div>
</div>


</>
     )
 }
 export default Projectcomponent;