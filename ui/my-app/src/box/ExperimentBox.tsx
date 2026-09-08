import { useEffect } from "react";



function ExperimentBox(){

 
const getdetails =async()=>{
    //call the api
    //get the details in a object
    try {
            const res = await fetch("http://localhost:8080/api/gmail/profile");
    if(!res.ok){
        console.log("we could not get the result from the api")
    }
    const result = res.json();
    console.log(result)
        
    } catch (error) {
        console.log(error)
        
    }
    useEffect(()=>{
        getdetails();
    })

    
}

    return (
        <>
        <p>These are all the messages</p>
        </>
    )
}

export default ExperimentBox