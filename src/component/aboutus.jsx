import { IoLogoHtml5 } from "react-icons/io";
import { FaCss3Alt } from "react-icons/fa";
import { BsJavascript } from "react-icons/bs";
import { FaReact } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";
import { FaBootstrap } from "react-icons/fa6";
import { FaGitAlt } from "react-icons/fa";
const Aboutus= () => {
    return(
    <>  
   <div className="bg-zinc-900 h-73  place-self-center w-250 rounded-2xl  shadow-sm shadow-neutral-500 dark:shadow-black lg:w-300 sm:w-150 sm:h-101">
      <h1 className="text-white p-5 text-2xl font-[manrope] font-bold uppercase">About Me</h1>
      <p className="text-white  mx-6 font-[inter] text-xl mb-3 ">
        I’m Akinlade Divine Itegbeyanevesho, a passionate Frontend Developer and a 200-level Software Engineering student at Babcock University, Nigeria. <br /> I specialize in building responsive and modern web applications using React, JavaScript, and Tailwind CSS. <br />

I enjoy transforming ideas into functional and visually appealing digital experiences. My focus is on creating clean, interactive, and user-friendly <br /> interfaces that work seamlessly across all devices while continuously improving my frontend development skills.
      </p>
      
      </div>
      <div className=" md:flex hg:flex   my-1 justify-center  dark:text-neutral-400 sm:my-10">
      <div className="bg-zinc-900 lg:w-130 lg:h-80 rounded-xl  shadow-sm shadow shadow-neutral-500 dark:shadow-black sm:h-70 sm:w-120  sm:my-10">
    <h1 className="text-white p-7 text-2xl font-[manrope] font-bold uppercase ">Education </h1> 
    <p className="text-white px-10 text-xl font-[inter]">

• Babcock University, Nigeria – B.Sc. Software Engineering <br /> (2023 – Present, 200 Level) <br />
• Senior Secondary School Certificate Examination (SSCE) – Completed
    </p>
      </div>
      <div className="bg-zinc-900 lg:w-130 lg:h-80 rounded-xl mx-10 shadow-sm shadow shadow-neutral-500 dark:shadow-black  sm:h-70 sm:w-120 md:my-0 sm:justify-self-center sm:my-10">
    <h1 className="text-white p-7 text-2xl font-[manrope] font-bold uppercase m-0">Certification & Courses </h1>
     <p className="text-white px-10 text-xl font-[inter]">

• Front-End Web development program [ALX Africa] <br />
• National Senior Certificate [Freecodecamp] <br />
• Web programming Foundation [Linkedin] <br />

    </p>
      </div>
      </div>
         <div className="bg-zinc-900 md:h-80  md:w-300 justify-self-center rounded-2xl border-white mb-10 shadow-sm shadow shadow-neutral-500 dark:shadow-black lg:w-300 sm:h-40 sm:w-150">
      <h1 className="text-white p-7 text-2xl font-[manrope] font-bold ">Skills & Technologies </h1>
 <div className="flex bg-white ">
      <a href=""><IoLogoHtml5 className=" md:h-40 md:w-40 ml-10 rounded-lg sm:h-20 sm:w-20" /> </a>
       <a href=""><FaCss3Alt className="md:h-40 md:w-40 ml-20 rounded-lg sm:h-20 sm:w-20"  /></a>
       <a href=""><BsJavascript className=" md:h-40 md:w-40 ml-20 rounded-lg sm:h-20 sm:w-20"   /></a>
       <a href=""><FaReact className="md:h-40 md:w-40 ml-20 rounded-lg sm:h-20 sm:w-20"   /></a>
       <a href=""><SiTailwindcss className=" md:h-40 md:w-40 ml-20 rounded-lg sm:h-20 sm:w-20"   /></a>
       <a href=""><FaBootstrap className=" md:h-40 md:w-40 ml-20 rounded-lg sm:h-20 sm:w-20"  /></a>
       <a href=""><FaGitAlt className=" md:h-40 md:w-40 mx-20 rounded-lg sm:h-20 sm:w-20 hover:text-gray-300"    /></a>
      </div>
      </div>
    </>
 )
} 
export default Aboutus;