const express=require("express");

const router=express.Router();

const db=require("../db");



router.post("/",(req,res)=>{


const {

customerName,

email,

category,

description

}=req.body;



const sql=

"INSERT INTO tickets(customerName,email,category,description) VALUES(?,?,?,?)";



db.query(sql,

[
customerName,
email,
category,
description
],

(err,result)=>{


if(err)

return res.status(500).json(err);



res.json({

message:"Ticket Created",

id:result.insertId

});


});


});





router.get("/",(req,res)=>{


db.query(

"SELECT * FROM tickets",

(err,result)=>{


if(err)

return res.status(500).json(err);



res.json(result);


});


});





router.put("/:id",(req,res)=>{


const {status}=req.body;


db.query(

"UPDATE tickets SET status=? WHERE id=?",

[
status,
req.params.id
],

(err)=>{


if(err)

return res.status(500).json(err);



res.json({

message:"Status Updated"

});


});


});



module.exports=router;