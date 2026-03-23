import "./FormStyle.css"
export default function Model({isvisbal, erromassage = null}){
    if(isvisbal){
        return(
        <div id="model">
            <div id="model-content">
                {/* <h1>The Form Has Been Submitted Successfuly</h1> */}
                <h1 style={{color:erromassage ? "red":"green"}}>{erromassage !=null ? erromassage:"The Form Has Been Submitted Successfuly"}</h1>
            </div>
        </div>

    )

    }else{
        <></>
    }
  
}