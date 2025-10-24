import Users from "./Users"
//we cannot store the css into the variable.because in css we use the key-value,thats why not able to store into the variable.
import './App.css'

function Demo({isDemo}){
console.log(isDemo);
    
    return (
        <>
<h1 style={{color:"red"}}>This is demo page</h1>
{isDemo && <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae mollitia ipsam doloremque, possimus maxime facilis cum consequuntur. Quae architecto,
     quasi dignissimos corrupti non ipsa, laboriosam pariatur consectetur, provident delectus magnam?
</p>}

<Users/>


        </>
    )
}
export default Demo