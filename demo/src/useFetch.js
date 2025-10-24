import { useState } from "react";

const useFetch=(url)=>{


const[data,SetData]=useState(null)


fetch(url).then(res=>{
    res.json().then(result=>{
    SetData (result)
})
})
return data

}
export default useFetch