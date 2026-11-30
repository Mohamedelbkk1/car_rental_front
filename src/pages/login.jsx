    import { useState } from "react";
    import { useNavigate } from "react-router-dom";
    import api from "../api";

    export default function Login(){
    const[email,setemail]=useState('')
    const[password,setpassword]=useState('')
    const [error,seterror]=useState('')
    const navigate=useNavigate()

    const handlesubmit=async (e)=>{
        e.preventDefault();
        try{
            const{data}=await api.post('/login',{email,password});
            localStorage.setItem('token',data.token);
            navigate('/cars');
        }catch(err){
            seterror(err.response?.data?.message || 'erreur de connexion')
        }
    };

    return(
        <form onSubmit={handlesubmit}>
            <h1>connexion</h1>
            {error && <p>{error}</p>}
            <input type="email" placeholder="Entre l'email " value={email} onChange={e=>setemail(e.target.value)}></input>
            <input type="password" placeholder="Entrer mot de pass " value={password} onChange={e=>setpassword(e.target.value)}></input>
            <button type="submit">se connecter</button>
        </form>
    )
    }