import {useState} from "react";
import {createTicket} from "../services/ticketService";
import {getTickets} from "../services/ticketService";


function TicketForm({tickets,setTickets}){

const [ticket,setTicket]=useState({
customerName:"",
email:"",
category:"Payment",
description:""
});


const change=(e)=>{
setTicket({...ticket,[e.target.name]:e.target.value});
}


const submit=(e)=>{
e.preventDefault();

createTicket(ticket)
.then(()=>{
alert("Ticket Created");

setTicket({
customerName:"",
email:"",
category:"Payment",
description:""
});
getTickets()
.then(res=>setTickets(res.data));

});

}


return(

<div className="form-box">

<h2>Create Ticket</h2>

<form className="ticket-form" onSubmit={submit}>


<div>
<label>Customer Name *</label>

<input
name="customerName"
placeholder="Enter customer name"
value={ticket.customerName}
onChange={change}
required
/>

</div>



<div>

<label>Email *</label>

<input
name="email"
placeholder="Enter email"
value={ticket.email}
onChange={change}
required
/>

</div>



<div>

<label>Issue Category *</label>

<select
name="category"
value={ticket.category}
onChange={change}
>

<option>Payment</option>
<option>Technical</option>
<option>General</option>

</select>

</div>




<div>

<label>Issue Description *</label>

<textarea

name="description"

placeholder="Describe the issue"

value={ticket.description}

onChange={change}

required

/>

</div>



<button>
Submit Ticket
</button>


</form>


</div>

)

}

export default TicketForm;