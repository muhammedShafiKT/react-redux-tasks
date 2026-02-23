

import { useState } from 'react'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { addtodo, deletetodo, edittodo } from './todoslice'



function App() {
 const [task , settask ] = useState("")
 const [idd , setidd ] = useState(null)
 const dispatch = useDispatch()
 const mytodos = useSelector(s=>s.todo.list)
 function addfn(){
  if(!task.trim()) return
if(idd){
  dispatch(edittodo({id : idd , text : task}))
  setidd(null)
}else{
  dispatch(addtodo(task))
}
  settask("")
 }
 return(
  <div>
          <input type="text" name="" id="" value={task} onChange={(e)=>settask(e.target.value)}/>
          <button onClick={addfn}>add</button>
          <ol>
            {mytodos.map((t)=>(
              <li key={t.id}>
                <h1>{t.text}</h1>
                <button onClick={()=>{
                  settask(t.text)
                  setidd(t.id)
                }}>editt</button>
                <button onClick={()=>dispatch(deletetodo(t.id))}>delete</button>
              </li>
            ))}
          </ol>
  </div>
 )
}

export default App
