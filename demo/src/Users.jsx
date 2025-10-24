import React from "react";
import useFetch from './useFetch'

function Users()
{
    const allusers=useFetch("https://jsonplaceholder.typicode.com/users")
    console.log(allusers);
    

    return (
        <>
<div className='m-5'>
        <h1>This is user Component</h1>
        <table className='table m-3'>
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
            </tr>
        </thead>
        <tbody>
            {
                allusers ?.length >0 &&
            allusers.map((user,index)=>(
            <tr key={index}>

                <td>{index+1}</td>
                <td>{user ?.name}</td>
                <td>{user ?.username}</td>
                <td>{user ?.email}</td>
            </tr>))
            
            } 
        </tbody>
    </table>
    </div>

        </>
    )
    }

export default Users