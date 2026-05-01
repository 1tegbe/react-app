import { IoMenu } from "react-icons/io5";
import { useState } from "react";
const Navbar = () => 
{ 
    return(
    <> 
    <div className="flex flex-row  mt-5 w-300  h-20 p-2 rounded-full shadow shadow-sm shadow-white-100 bg-zinc-900 dark:bg-zinc-800 dark:shadow-black" >
        <div className="bg-black rounded-full text-white md:h-12 md:w-42 m-2 p-3  md:text-lg/ font-[Manrope] dark:text-neutral-300 focus:bg-gray-950 cursor sm:text-sm sm:h-9 sm:w-21 "><a href='https://drive.google.com/file/d/1J89jw9umqcfOCasmPNWpEyiTbeOcDlac/view?usp=drive_link'>Download Resume</a></div>
        <div className=" justify-end h-12 m-2 p-2 pt-2 font-bold">
            <ul className="flex flex-row text-white text-md gap-x-10 ml-150 ">
               
            <li><a href="" className="text-[inter] font-semibold  hover:text-zinc-500  sm:hidden md:hidden-none">Home</a></li>
            <li><a href="" className="text-[inter] font-semibold hover:text-zinc-500 sm:hidden md:hidden-none">About</a></li>
            <li><a href="" className="text-[inter] font-semibold hover:text-zinc-500 sm:hidden md:hidden-none">Project</a></li>
            <li><a href="" className="text-[inter] font-semibold hover:text-zinc-500  sm:hidden md:hidden-none">Contact</a></li>
            </ul>
        </div>
    </div>
    </>
 )
}
 export default Navbar;