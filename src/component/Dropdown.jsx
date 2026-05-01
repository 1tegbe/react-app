import {useState} from 'react'
const Dropdown=()=>{
    const[open ,setopen]=useState(false)
    const[select,setselect]=useState('')
     const option=[ "Home","About","Contact Us","Project"];
     const handleselect=(option)=>{
        setselect(option)
        SettOption(null)
        
     }
    return(
        <>
         <div>
        <div className="flex flex-row text-white text-md gap-x-10 ml-150 ">
                <ul><IoMenu className="lg:hidden text-4xl text-black"  onClick={()=>{
                    setopen(!open)
                }}/>
                </ul>
                {open&& option.map((item,index)=>{
                    <Li key={index}>
                        {select}
                    </Li>
                })}
        </div>
                </div>
        </>
    )
}
export default Dropdown;