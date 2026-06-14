import Header from "./components/Header";
import TicketForm from "./components/TicketForm";
import TicketList from "./components/TicketList";
import {useState,useEffect} from "react";
import {getTickets} from "./services/ticketService";
import "./App.css";


function App(){

    const [tickets,setTickets]=useState([]);
    
    
    const load=()=>{
    
    getTickets()
    .then(res=>setTickets(res.data));
    
    }
    
    
    useEffect(()=>{
    load();
    },[]);


return(

<div className="container">


<Header/>


<TicketForm tickets={tickets} setTickets={setTickets}/>


<TicketList tickets={tickets} setTickets={setTickets}/>


</div>


)

}


export default App;