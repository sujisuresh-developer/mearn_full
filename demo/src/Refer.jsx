import React, { useRef } from 'react'

function Refer() {

    const inputElement=useRef()
    const handleFocus=()=>{
        
        inputElement.current.focus()
        alert(inputElement.current.value)
    }
  return (
    <>
    <div className='d-flex m-5 rounded p-2'>
        <input ref={inputElement} type="text" className='form-control' />
        <button onClick={handleFocus} className='btn btn-primary ms-2'>GET FOCUS</button>


    </div>
    </>
  )
}

export default Refer