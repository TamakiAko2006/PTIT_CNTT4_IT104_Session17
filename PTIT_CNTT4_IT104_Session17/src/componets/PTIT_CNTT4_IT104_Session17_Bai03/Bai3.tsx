import React,{useState} from 'react'

export default function Bai3() {
    const[color,setColor]  =useState<string>('black');
  const  changeColor=()=>{
        setColor('red');
    }
    return (
    <div>
        <p style={{color:color}}>Title text</p>
        <button onClick={changeColor}>change corlor</button>
    </div>
  )
}
