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
    
   <div className="bg-zinc-900 md:h-80  place-self-center md:w-260 sm:p-1 dark:shadow-xl rounded-2xl  shadow-xl shadow-black dark:shadow-black  lg:w-300 sm:w-full sm:h-102">
      <h1 className="text-white p-4 md:text-2xl font-[manrope] font-bold uppercase">About Me</h1>
      <p className="text-white md:px-10  font-[inter] md:text-xl sm:text-md mb-3 ">
        I’m Akinlade Divine  <span className="border-b-2 border-white cursor-pointer hover:text-blue-700">Itegbeyanevesho</span>, a passionate Full stack Developer and a 200-level Software Engineering student at Babcock University, Nigeria. <br /> I specialize in building responsive and modern web applications using React, JavaScript,  Tailwind CSS, Node.js, Expressa  and Mongodb  <br />

I enjoy transforming ideas into functional and visually appealing digital experiences. My focus is on creating clean, interactive, and user-friendly <br /> interfaces that work seamlessly across all devices while continuously improving my frontend  and and Backend development skills.
      </p>
      
    </div>
    <div className=" md:flex lg:flex  sm:flex space-y-10 sm:flex-col-1 justify-center dark:text-neutral-400 sm:my-10">
    <div className="bg-zinc-900 md:w-150 lg:h-80 rounded-xl  shadow-xl shadow shadow-black dark:shadow-xl dark:shadow-black sm:h-70 sm:w-full sm:mb-10 ">
    <h1 className="text-white md:p-7 sm:p-3 md:text-2xl sm:text-xl font-[manrope] font-bold uppercase">Education </h1> 
    <p className="text-white px-10 md:text-xl sm:text-md sm:pb-10 font-[inter] ">

• Babcock University, Nigeria – B.Sc. Software Engineering <br /> (2024 – Present, 200 Level) <br />
• Senior Secondary School Certificate Examination (SSCE) – Completed
    </p>
      </div>
      <div className="bg-zinc-900 md:w-150 md:h-80 rounded-xl md:ml-10 shadow-xl shadow dark:shadow-xl shadow-black dark:shadow-black  sm:h-70 sm:w-full  sm:justify-self-center sm:mb-30">
    <h1 className="text-white p-7 md:text-2xl sm:text-xl font-[manrope] font-bold uppercase ">Certification & Courses </h1>
     <p className="text-white  px-10 md:text-xl sm:text-sm font-[inter]">

• Front-End Web development program [ALX Africa] <br />
• National Senior Certificate [Freecodecamp] <br />
• Web programming Foundation [Linkedin] <br />

    </p>
      </div>
      </div>
       <div className="bg-zinc-900 rounded-2xl shadow-xl shadow-black w-full mx-auto my-10 lg:max-w-5xl">
  <h1 className="text-white p-4 md:p-7 text-lg md:text-2xl font-[manrope] font-bold">
    Skills & Technologies
  </h1>

  <div className="flex flex-wrap justify-center gap-4 md:gap-8 px-4 pb-6">
    <a href="https://html.com/">
      <IoLogoHtml5 className="h-12 w-12 md:h-20 md:w-20 hover:opacity-75 transition-opacity" />
    </a>
    <a href="https://www.w3.org/Style/CSS/Overview.en.html">
      <FaCss3Alt className="h-12 w-12 md:h-20 md:w-20 hover:opacity-75 transition-opacity" />
    </a>
    <a href="">
      <BsJavascript className="h-12 w-12 md:h-20 md:w-20 hover:opacity-75 transition-opacity" />
    </a>
    <a href="">
      <FaReact className="h-12 w-12 md:h-20 md:w-20 hover:opacity-75 transition-opacity" />
    </a>
    <a href="">
      <SiTailwindcss className="h-12 w-12 md:h-20 md:w-20 hover:opacity-75 transition-opacity" />
    </a>
    <a href="">
      <FaBootstrap className="h-12 w-12 md:h-20 md:w-20 hover:opacity-75 transition-opacity" />
    </a>
    <a href="">
      <FaGitAlt className="h-12 w-12 md:h-20 md:w-20 hover:opacity-75 transition-opacity hover:text-gray-300" />
    </a>
  </div>
</div>
    </>
 )
} 
export default Aboutus;