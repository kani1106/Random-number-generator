import { useState } from "react"

const RandomNumber =()=>{

    const[num,setNum]=useState(null)

    const getnum =()=>{
        setNum(Math.floor(Math.random()*100)+1)
    }

    return(
        

             <div style={{width:" 500px",height:"250px",margin:"100px",marginLeft:"400px",border:"10px",backgroundColor:"greenyellow",padding:"150px",textAlign:"center"}}>
               
        <h1 style={{fontSize:"50px"}}>Random Number</h1>
         {
                    num === null ? <h1 style={{color:"red"}}>No number generated yet !</h1> :  <h1 style={{fontSize:"50px"}}>Number is : {num} </h1>
                }
       
        <button onClick={getnum} style={{marginTop:"20px",padding:"20px",fontSize:"20px", backgroundColor:"#BBF4FD",color:"black"}}>Generate Number</button>
        </div>

       
        
    )
}
export default RandomNumber