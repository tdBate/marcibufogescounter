import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import fs from "node:fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename)

//basic functions
function numberRead() {
    return fs.readFileSync(path.join(__dirname,"src","bufogescount.txt")).toString();
}

//express
const app = express();

app.use(express.static(path.join(__dirname,"..","client","dist")));

app.get("/bufogescount.txt",(req,res)=>{
    res.send(numberRead());
});

app.get("/add",(req,res)=>{
    fs.writeFileSync(path.join(__dirname,"src","bufogescount.txt"), (parseInt(numberRead())+1).toString());
    res.sendStatus(200);
})

app.use((req,res)=>{
    res.sendFile(path.join(__dirname,"..","client","dist","index.html"));
})

app.listen(3000,()=>{console.log("Listening")});

