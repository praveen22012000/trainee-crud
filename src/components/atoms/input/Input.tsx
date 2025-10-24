import React from 'react'

type InputProps={
    type:string;
    id:string;
    name:string;
    value?:string;
    className?:string;
    onChange?:(e:React.ChangeEvent<HTMLInputElement>)=>void;
}

const Input:React.FC<InputProps> = ({type,id,name,className,onChange,value}) => {
  return (
    <div>
        <input type={type} id={id} name={name} className={className} onChange={onChange} value={value}></input>
    </div>
  )
}

export default Input
