import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
export default function Register(){
    const[name,setname]=useState('')
    const[email,setemail]=useState('')
    const[password,setpassword]=useState('')
    const[error,seterror]=useState('')
    const navigate=useNavigate()

    const handlesubmit= async (e)=>{
        e.preventDefault();
        try{
            const{data}=await api.post('/register',{name,email,password});
            localStorage.setItem('token',data.token)
            navigate('/cars');
        }catch(err){
            seterror(err.response?.data?.message || "erreur de connexion")
        }
    }

    return(
        <form onSubmit={handlesubmit}>
            <h1>Register</h1>
            {error && <p>{error}</p>}
            <input type="text" placeholder="Votre nom complete" value={name} onChange={e=>setname(e.target.value)}/>
            <input type="email" placeholder="Entre votre email" value={email} onChange={e=>setemail(e.target.value)} />
            <input type="password" placeholder="Entre le mot pass" value={password} onChange={e=>setpassword(e.target.value)}/>  
            <button type="submit">Register</button>
        </form>
    )
}