function Demo(isDemo){
    console.log(isDemo);
    
    return (
        <>
        <h1 id="demo">This is a Demo Page</h1>
        {isDemo ? <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Laudantium delectus eligendi nihil, esse necessitatibus quis ab a odio, ratione 
            accusantium illum tenetur adipisci itaque id modi aperiam enim velit numquam.
            </p>:<h1>not received</h1>}
        </>
    )
}
export default Demo