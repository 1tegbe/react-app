import { IoMailOutline } from "react-icons/io5";
 import { BiLogoFacebookCircle } from "react-icons/bi";
 import { FaInstagram } from "react-icons/fa";
 import { BsTwitterX } from "react-icons/bs";
 import { FaLinkedin } from "react-icons/fa";
 import { FaGithub } from "react-icons/fa6";
 import { FaCopyright } from "react-icons/fa";
const Contactus= () => {
    
    return(
    <> 
    
<h1 className="mx-30 text-4xl font-bold text-white">Contact Me</h1>
<div className="flex ml-30 md:ml-20 sm:ml-10">
<span className="flex  flex-row bg-zinc-900 rounded-sm w-80 h-12 my-20 
mt-10 ">
   < IoMailOutline className="h-10 w-50 text-white "/> <h2 className="ml-2 text-white mt-2 text-xl">itegbe.akinlade@gmail.com</h2>
</span>
<div className="flex flex-row mt-10  ">
    <BiLogoFacebookCircle size={35} className="mx-4 text-white" />
    <FaInstagram  size={35} className="mx-4 text-white"/>
    <BsTwitterX size={35} className="mx-4 text-white" />
    <FaLinkedin size={35} className="mx-4 text-white"/>
    <FaGithub size={35} className="mx-4 text-white"/>
    </div>
 </div>
    <div>
        <h1 className="text-white flex flex-row justify-self-center dark:text-black"><FaCopyright /> 2026 </h1>
    </div>
    </>
 )
} 
export default Contactus;