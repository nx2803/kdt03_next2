import React, { type Ref } from 'react'

interface TailInputProps {
  type: string;
  name: string;
  // ref?: Ref<HTMLInputElement>;
  placeholder? : string;
  id : string;
  required? : boolean;
  className? : string;
} 

export default React.forwardRef<HTMLInputElement, TailInputProps>(
function TailInput({type, name, id, placeholder, required, className} : TailInputProps, ref) {
  return (
    <div>
      <input type={type} name={name} ref={ref} id={id} placeholder={placeholder} className= {className} required={required}></input>
    </div>
  )
  
}
)
