import React ,{useState}from 'react'

export default function Bai4() {
    const[toggle,setToggle]=useState<boolean>(false);
    const changeToggle=()=>{
       toggle?setToggle(false):setToggle(true);
   }
   
  return (
    <div>
        <button onClick={changeToggle}>{toggle?"Hide":"Show"}</button>
        <p>{toggle?"Title of text":""}</p>
    </div>
  )
}

