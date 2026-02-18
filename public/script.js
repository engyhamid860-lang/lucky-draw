async function loadPrizes(){

    try{

        const res = await fetch("/api");
        const data = await res.json();

        const container = document.getElementById("prizes");
        container.innerHTML="";

        data.prizes.forEach(p=>{

            const percent = Math.min(100,(p.points/p.goal)*100);

            container.innerHTML += `
            <div class="card">
                <h2>${p.name}</h2>

                <div class="bar">
                    <div class="fill" style="width:${percent}%"></div>
                </div>

                <div>${p.points} / ${p.goal}</div>

                <input id="name-${p.id}" placeholder="اسمك">
                <input id="points-${p.id}" type="number" placeholder="عدد النقاط">

                <br>
                <button onclick="buy(${p.id})">شراء نقاط</button>
            </div>`;
        });

    }catch(e){
        document.body.innerHTML="<h2>❌ فشل تحميل البيانات</h2>";
    }
}

async function buy(id){

    const name = document.getElementById(`name-${id}`).value;
    const points = document.getElementById(`points-${id}`).value;

    if(!name || !points){
        alert("اكتب الاسم وعدد النقاط");
        return;
    }

    const res = await fetch("/buy",{
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body:JSON.stringify({name,points,prizeId:id})
    });

    const data = await res.json();

    if(data.winner){
        alert(`🎉 الفائز هو ${data.winner}\nالجائزة: ${data.prize}`);
    }

    loadPrizes();
}

loadPrizes();

