import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [data,setdata]=useState([]);
  const [value,setvalue]=useState("");
  const [update,setupdate]=useState("");
 
  const handle=(e)=>{
    e.preventDefault();
    console.log(value);
    setdata([...data,value]);
    
  }

  const handledelete=(index)=>{
   console.log(index);
   let newtodo=newtodod.filter((item,key)=>{
      return key!=index;
    } );
    setdata(newtodo) 
  }

  const handleEdit=(index)=>{
    let newtodo=newtodod.filter((item,key)=> {
      return key==index?update:data[key];
  })
  setdata(newtodo);
  }

  localStorage.setItem('todoList',JSON.stringify(data));
  
const newtodod=localStorage.getItem('todoList');

 
  return (
    <>
    <ul>
      {newtodod.map((item,index)=>(
        <li key={index}>
          {item} {index}
          <button onClick={()=>handledelete(index)}>delete</button> 
          <input name="update" onChange={(e)=>setupdate(e.target.value)} ></input>
          <button onClick={()=>handleEdit(index)}>edit</button>

        </li>
      ))}
    </ul>

    <form onSubmit={handle}>
      <input type="text"
      onChange={(e)=>setvalue(e.target.value)} name={value}/>
      <button type="submit">submit</button>
    </form>


    </>
  );

}

export default App
