
import React from 'react'

type LabelProps ={
    className?:string;
    htmlfor?:string;
    children:React.ReactNode;
}

const Label:React.FC<LabelProps> = ({className,htmlfor,children}) => {
  return (
    <div>
        <label className={className} htmlFor={htmlfor}>{children}</label>
    </div>
  )
}

export default Label