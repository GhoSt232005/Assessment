import api from "../api";


export const createTicket=(data)=>{
return api.post("/tickets",data);
}


export const getTickets=()=>{
return api.get("/tickets");
}


export const updateStatus=(id,status)=>{
return api.put(`/tickets/${id}`,{status});
}