import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { decrement, increment, incrementByAmount, reset } from './redux/counterSlice'
import { useRef } from 'react'

function App() {
  const {count}=useSelector(state=>state.counterReducer)
  const dispatch=useDispatch()
  const inputRef=useRef()
  const handleAmount=()=>{
    if(inputRef.current.value){
      //+ is used for avoiding the string
      dispatch(incrementByAmount(+inputRef.current.value))

    }else{
      alert("input valid amount")
    }
  }


  return (
    <>
      <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
        <div className="bg-white p-5 rounded shadow text-center" style={{ width: "450px" }}>
          <h2 className="text-primary mb-4">Counter Application</h2>

          <div
            className="border border-2 border-secondary rounded py-2 px-4 mx-auto mb-4 d-flex justify-content-center "
            style={{ width: "80px", fontSize: "2rem" }}
          >
            {count}
          </div>

          <div className="d-flex justify-content-center gap-3 mb-4">
            <button onClick={()=>dispatch(increment())} className="btn btn-success">Increment</button>
            <button onClick={()=>dispatch(decrement())} className="btn btn-warning">Decrement</button>
            <button onClick={()=>dispatch(reset())} className="btn btn-danger">Reset</button>
          </div>

          <div className="d-flex justify-content-center align-items-center gap-2">
            <input ref={inputRef}
              type="text"
              className="form-control"
              placeholder="Enter the number Range"
              style={{ width: "400px", height: "80px" }}
            />
            <button onClick={handleAmount}
              className="btn btn-primary d-flex align-items-center justify-content-center"
              style={{ height: "80px" }}
            >
              Increment by Amount
            </button>
          </div>

        </div>
      </div>
    </>
  )
}

export default App
