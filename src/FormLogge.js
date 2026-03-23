import "./FormStyle.css";
import Model from "./Model.js";
import { useState } from "react";

export default function FormLoge(){
    const[showModel,setshowModel]=useState(false);
    const[ErrorMassage,setErrorMassage]=useState(null);
    const[logen,setlogenset]=useState({
        name:"",
        phoneNumber:"",
        age:"",
        isinput:false,
        selecter:"",
        })
        const disaball= 
            logen.name === "" ||
             logen.age === "" ||
            logen.phoneNumber === "";
        
       function handofchange(event){
        event.preventDefault();
        setErrorMassage(null)
        const {age,phoneNumber} =logen
        if (age<18 || age>100) {
            setErrorMassage(" the age is not allowed")
            
        }else if(phoneNumber.length<10||phoneNumber.length>12){
            setErrorMassage(" phone Numper is not allowed")

        }

        setshowModel(true);
       }
       function ShowModel(){
      if(showModel){
        setshowModel(false);

      }


       }
    return(
        <div onClick={ShowModel} className="flex" style={{ flexDirection:"column"}} >
        <form  id="form-style" className="flex" style={{flexDirection:"column"}}>
            <h1>Requesting a loan</h1>
            <hr></hr>
            <label>Name:</label>
            <input placeholder="mohamed elkady" value={logen.name} onChange={(event) => {
                setlogenset({...logen, name: event.target.value})
            }}/>
    

            <label>phone Number:</label>
             <input placeholder="01010394673" value={logen.phoneNumber} onChange={(event) => {
                setlogenset({...logen, phoneNumber: event.target.value})
            }}/>

            <label>Age:</label>
             <input placeholder="20" value={logen.age} onChange={(event) => {
                setlogenset({...logen, age: event.target.value})
            }}/>

            <label style={{marginTop:"30px"}}>Are you Ampolye?</label>
            <input type="checkbox" checked={logen.isinput} onChange={(event) => {
                setlogenset({...logen, isinput: event.target.checked})
            }}/>

            <label>Salary?</label>
            <select value={logen.selecter} onChange={(event) => {
                setlogenset({...logen, selecter: event.target.value})
            }}>
                <option>less 1500$</option>
                <option>betwwen 1500$ and 200$</option>
                <option>above 2000$</option>
            </select>
            <button id="submit-loan" className={disaball?"clorobuton":""} onClick={handofchange} disabled={disaball} >Submit</button>
        </form>
        <Model erromassage={ErrorMassage} isvisbal={showModel}/>
        </div>
    )
}
