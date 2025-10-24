//example for class based component 
//use rcc shortcut
import React, { Component } from 'react'

export default class Car extends Component {
    constructor(){
       super()
       this.state={
        mycar:"POLO GT",
        color:"red"
       }
    }
    getName=(e)=>{
        console.log(e.target.value);
        //...this.state is used to stay all items in same doesn't changed
        this.setState({...this.state,mycar:e.target.value})
        
    }
  render() {
    return (
      <div>
        <h1>This is my car component</h1>
        <h1>My car is:<span className='text-danger'>{this.state.mycar}</span> </h1>
        <h1>My car color is:<span className='text-primary'>{this.state.color}</span> </h1>
        <div className='p-5'>
            <label htmlFor=''>enter car name</label>
            <input onChange={(event)=>this.getName(event)} type='text' placeholder='enter car name....' className='form-control mt-3 '></input>


        </div>
      </div>
    )
  }
}
