import { useState,useEffect } from "react";
import { useParams,useNavigate} from "react-router-dom";
import api from "../api";

export default function CarDetail(){
    const{id}=useParams();
    const navigate=useNavigate();
    const [car,setcar]=useState(null)
    const [startdate,setstartdate]=useState('')
    const [enddate,setenddate]=useState('')
    const [error,seterror]=useState('')

    useEffect(()=>{
        api.get(`/cars/${id}`).then(res=>setcar(res.data))
    },[id])

    const handlesubmit= async(e)=>{
        e.preventDefault()
        seterror('');
        try{
            await api.post('/reservations',{
                car_id:id,
                start_date:startdate,
                end_date:enddate
            });
            navigate('/my-reservations')
        }catch(err){
            seterror(err.response?.data?.message || "erreur")
        }
    }
    if(!car){return <p>changement....</p>}

    return(
        <form onSubmit={handlesubmit}>
            <h1>{car.brand}-{car.model}</h1>
            <p>{car.price_per_day}MAD</p>
            {error && <p>{error}</p>}
            <input type='date' value={startdate} onChange={e=>setstartdate(e.target.value)}/>
            <input type="date" value={enddate} onChange={e=>setenddate(e.target.value)}/>
            <button type="submit">Confimer</button>
        </form>
    )

}