import React from 'react'
//props here is used to get the value.we give any name.the below method not using the destructuring
// function Employee(props) {
//   console.log(props);

//destructring props
function Employee({parentData,parentData2}) {
  console.log(parentData);
  console.log(parentData2);
  
  
//js code
    const clickButton=()=>{
        alert('button clicked!!')

    }
    const clickButton2=(data1)=>{
        alert('data recevied by:'+ data1)

    }
    const getInput=(event)=>{
        console.log(event.target.value);
        
    }
  return (
    <>
    <button  onClick={clickButton} className='btn btn-primary ms-2'>CLICK1</button>
    <button onClick={()=>clickButton2("rasha")} className='btn btn-success ms-4'>CLICK2</button>
    <input onChange={(events)=>{getInput(events)}} type='text' className='form-control'></input>
    </>
  )
}

export default Employee