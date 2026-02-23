import { combineReducers, createSlice } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";


const initialstate = {list : []}
function userreducer(state = initialstate ,action){
switch(action.type){
    case "adduser" : 
    return state.list.push(action.payload);
    default : return state
}


}
const mydata = useSelector(state=>state.data.user.list)

function usereditreducer(state = mydata ,action ){
switch (action.type){
    case "edit" : 
    return mydata.map((data)=>data.id==action.payload.id ? {...state, details : action.payload.text} : data)
}
}

// const myreducer = combineReducers({
//     reducer : {
//         user : userreducer,
//         update : usereditreducer
//     }
// })

export const userslice = createSlice({
 reducer : {
    user : userreducer,
    eddituser : usereditreducer
 }
})
export const {edit,adduser} = userslice.actions