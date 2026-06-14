const mysql=require("mysql2");

require("dotenv").config();


const db=mysql.createConnection({

host:"localhost",

user:"root",

password:"",

database:"support_system"

});


db.connect((err)=>{

if(err){

console.log(err);

}

else{

console.log("MySQL Connected");

}

});


module.exports=db;