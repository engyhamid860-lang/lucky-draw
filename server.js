const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const DB = path.join(__dirname, "database.json");

/* قراءة */
function readDB(){
    return JSON.parse(fs.readFileSync(DB,"utf8"));
}

/* حفظ */
function saveDB(data){
    fs.writeFileSync(DB, JSON.stringify(data,null,2));
}

/* API الجوائز */
app.get("/api",(req,res)=>{
    const db = readDB();
    res.json(db.prize);
});

/* شراء نقاط */
app.post("/buy",(req,res)=>{

    const { name, points, prizeId } = req.body;

    if(!name || !points || !prizeId)
        return res.json({ok:false});

    let db = readDB();

    const prize = db.prize.prizes.find(p=>p.id == prizeId);
    if(!prize) return res.json({ok:false});

    prize.points += Number(points);
    prize.players.push(name);

    /* عند الاكتمال */
    if(prize.points >= prize.goal){

        const winner =
        prize.players[Math.floor(Math.random()*prize.players.length)];

        prize.points = 0;
        prize.players = [];

        saveDB(db);
        return res.json({winner,prize:prize.name});
    }

    saveDB(db);
    res.json({ok:true});
});

app.listen(3000,()=>{
    console.log("Server running http://localhost:3000");
});
