const express= require("express");

const app=express();

app.use("/test",(req,res)=>{

    res.send("hello mouli vignesh");

});

app.listen(3000,()=>{
    console.log("server listening in port 3000")
});