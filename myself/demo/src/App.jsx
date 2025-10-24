import Demo from "./Demo"
import Employee from "./Employee"
import styles from "./style.module.css"


function App() {

  const empName="suji"
  const empDesig="developer"
  return (
    <>

      <h1 id="wel">WELCOME</h1>
      {/* //styles is a variable name that used in import statement */}
      <h2 className={styles.demo2}>Example for module.css</h2>
      {/* <Demo isDemo />  here the paragraph will show.there is  no value given the statement is true meaning*/}
      <Demo isDemo ={false}  />
      <Employee parentData={empName} parentData2={empDesig}/>

     
    </>
  )
}

export default App 
 