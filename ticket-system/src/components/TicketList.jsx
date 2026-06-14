import {useEffect,useState} from "react";
import {getTickets,updateStatus} from "../services/ticketService";


function TicketList({tickets,setTickets}){

const update=(id,status)=>{

updateStatus(id,status)
.then(()=>load());

}



return(

<div className="list-box">

<h2>All Tickets</h2>


<table>


<thead>

<tr>

<th>Ticket ID</th>

<th>Customer Name</th>

<th>Issue Category</th>

<th>Status</th>

<th>Created Date</th>

<th>Actions</th>


</tr>


</thead>


<tbody>


{

tickets.map(t=>(


<tr key={t.id}>


<td>{t.id}</td>

<td>{t.customerName}</td>

<td>{t.category}</td>


<td>

<span className="status">

{t.status}

</span>

</td>


<td>

{new Date(t.createdAt).toLocaleString()}

</td>



<td>


<button 
className="progress"
onClick={()=>update(t.id,"In Progress")}
>

In Progress

</button>



<button
className="resolved"
onClick={()=>update(t.id,"Resolved")}
>

Resolved

</button>


</td>


</tr>


))


}


</tbody>


</table>


</div>


)


}


export default TicketList;