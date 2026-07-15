import {useState} from 'react';
import axios from 'axios';
function Register(){

const[name,setName]=useState('');
const[email,setEmail]=useState('');
const[password,setPassword]=useState('');
 const registerUser = async()=>{

    try{

        const res = await axios.post(
            "http://localhost:5000/api/auth/register",
            {
                name,
                email,
                password
            }
        );

        console.log(res.data);  

        alert(res.data.message);

    }
    catch(error){

        console.log(error);

        alert("Something went wrong");

    }

};

    return(

        <div>
            <h2>Register</h2>
            <input type='text' onChange={(e)=>setName(e.target.value)} placeholder='enter name'/>
            <br/><br/>
            <input type='email' onChange={(e)=>setEmail(e.target.value)} placeholder='enter email'/>
            <br/><br/>
            <input type='password' onChange={(e)=>setPassword(e.target.value)} placeholder='enter password'/>
            <button onClick={registerUser}>Register</button>
        </div>
    )
};

export default Register;