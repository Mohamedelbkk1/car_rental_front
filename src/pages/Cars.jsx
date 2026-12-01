import { useEffect,useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function Cars(){
    const[cars,setcars]=useState([])
    const[brand,setbrand]=useState("")
    useEffect(()=>{
        api.get('/cars',{params:{brand}}).then(res=>setcars(res.data));
    },[brand])
    return (
        <div>
            <input type="text" placeholder="Marque" value={brand} onChange={e=>setbrand(e.target.value)}></input>
            {cars.map(c=>(
                <div key={c.id}>
                    <h3>{c.brand}</h3>
                    <p>{c.price_per_day}</p>
                    <Link to={`/cars/${c.id}`}>Reserver</Link>
                </div>
            ))}
        </div>
    )
}