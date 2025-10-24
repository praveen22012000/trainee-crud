
import React from 'react'

type ButtonProps={
    className?:string;
    onClick?:()=>void;
    children:React.ReactNode;
}

const Button:React.FC<ButtonProps> = ({className,onClick,children}) => {
  return (
    <div>
        <button className={className} onClick={onClick} >{children}</button>
    </div>
  )
}

export default Button