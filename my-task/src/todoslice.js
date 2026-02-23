import { createSlice, nanoid } from "@reduxjs/toolkit";

export const myslice = createSlice({
  name :"todo",
  initialState : {
    list : []
  },
  reducers :{
    addtodo : {
      reducer : (state,action)=>{
           state.list.push(action.payload)
      },prepare :(text)=>({
        payload : {
          id : nanoid(),
          text
        }
      })
    },
    edittodo : (state,action)=>{
      const {id , text } = action.payload
      const myeditingtodo = state.list.find(t=>t.id===id)
      if(myeditingtodo)
        myeditingtodo.text = text
    },

    deletetodo : (state,action)=>{
      state.list = state.list.filter((t)=>t.id!==action.payload)
    }

  }
})
export const {addtodo ,edittodo ,deletetodo} =myslice.actions