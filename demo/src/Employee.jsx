import React from 'react'
//display as object and value in the console

// function Employee(props) {
//     console.log(props);

// display as value only in the console
function Employee({parentData}) {
    console.log(parentData);

    function Demo({isDemo}){
        console.log(isDemo);
        
    }

//object destructure:used to access object value without using dot operator

    
    //js code
    const clickFunction=()=>{
        alert("button clicked")
    }
    const clickFunction2=(data)=>{
        alert("Data received as:"+data)
    }
    const getName=(event)=>{
        console.log(event.target.value);
        
    }

  return (
    <>
    <div>Employee</div>
    
    <button onClick={clickFunction} className='btn btn-primary ms-2 mt-5'>click1</button>

     <button onClick={()=>clickFunction2("luminar")} className='btn btn-success ms-5 mt-5'>click2</button>

     <input onChange={(event)=>getName(event)} type="text" className='form-control' ></input>

     
    </>
  )
}

export default Employee