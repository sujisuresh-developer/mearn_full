import React from "react";
function Workers(){
    const empArray=[
        {empName:"Ajo jose",empAge:25,empDesg:"Developer"},
        {empName:"Kripa Maria",empAge:24,empDesg:"Tester"},
        {empName:"Selign V jose",empAge:27,empDesg:"Manager"},
        {empName:"Don Thomas",empAge:27,empDesg:"Developer"},
        {empName:"Tinu Tambi",empAge:25,empDesg:"sales Executive"}

    ]
    return(
    <>
    <div className='p-5 border border-4'>
    <h1 className='text-center text-primary'>Inside Workers component</h1>
    <h2 className='text-center text-primary'>Employee List</h2>
    <table className='table m-3'>
        <thead>
            <tr>
                <th>No</th>
                <th>Name</th>
                <th>Age</th>
                <th>Designation</th>
            </tr>
        </thead>
        <tbody>{empArray.map((emp,index)=>(
            <tr key={index}>

                <td>{index+1}</td>
                <td>{emp.empName}</td>
                <td>{emp.empAge}</td>
                <td>{emp.empDesg}</td>
            </tr>))
            }
            
        </tbody>
    </table>
    </div>
    </>
    )
}
export default Workers