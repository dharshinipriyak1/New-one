import React from "react";
import { useRef } from "react";

function App(){
const FirstnameRef = useRef();
const LastnameRef = useRef();
return(
  <div>
    <input type ="text" placeholder="Firstname" ref={FirstnameRef}/>
    
    <button onClick={() => console.log(FirstnameRef.current.value.length)}>F.N SUBMIT</button>
 <input type ="text" placeholder="Lastname" ref={LastnameRef}/>

    <button onClick={() => console.log(LastnameRef.current.value.length)}>L.N SUMBIT</button>
  </div>
)
}
export default App;