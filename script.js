const rooms=[
 {name:"Sea View Double (Sample)",guests:2,price:12000,note:"Balcony, breakfast included in sample rate."},
 {name:"Family Garden Room (Sample)",guests:4,price:18000,note:"Two beds, garden access, kids stay sample."},
 {name:"Executive Suite (Sample)",guests:3,price:26000,note:"Lounge area and late checkout sample."},
 {name:"Budget Twin (Sample)",guests:2,price:8000,note:"Simple twin room for short stays."},
 {name:"Honeymoon Suite (Sample)",guests:2,price:32000,note:"Sea-facing suite with sample perks."},
 {name:"Group Family Suite (Sample)",guests:6,price:30000,note:"Two connected rooms for larger groups."}
];
const grid=document.getElementById("roomGrid"),roomSelect=document.getElementById("room");
roomSelect.innerHTML=rooms.map((r,i)=>`<option value="${i}">${r.name} — PKR ${r.price.toLocaleString()}/night</option>`).join("");
function render(){
 const q=document.getElementById("search").value.toLowerCase(),g=+document.getElementById("guests").value,sort=document.getElementById("sort").value;
 let list=rooms.filter(r=>(r.name+" "+r.note).toLowerCase().includes(q)&&r.guests>=g);
 list.sort((a,b)=>sort==="low"?a.price-b.price:b.price-a.price);
 grid.innerHTML=list.map(r=>`<article class="card"><h3>${r.name}</h3><p>${r.note}</p><p>Sleeps ${r.guests}</p><p class="price">PKR ${r.price.toLocaleString()} / night</p></article>`).join("");
 document.getElementById("noResult").hidden=list.length>0;
}
["search","guests","sort"].forEach(id=>document.getElementById(id).addEventListener("input",render));render();
function nights(){
 const a=new Date(document.getElementById("checkin").value),b=new Date(document.getElementById("checkout").value);
 return Math.round((b-a)/86400000);
}
function updateTotal(){
 const n=nights(),out=document.getElementById("total");
 if(!n||n<1){out.textContent="Select valid check-in and check-out dates to see the sample total.";return 0;}
 const subtotal=rooms[+roomSelect.value].price*n,total=Math.round(subtotal*1.05);
 out.textContent=n+" night(s): PKR "+subtotal.toLocaleString()+" + 5% sample fee = PKR "+total.toLocaleString();
 return total;
}
["room","checkin","checkout"].forEach(id=>document.getElementById(id).addEventListener("change",updateTotal));updateTotal();
document.querySelectorAll(".faq button").forEach(b=>b.addEventListener("click",()=>b.parentElement.classList.toggle("open")));
document.getElementById("form").addEventListener("submit",e=>{
 e.preventDefault();const out=document.getElementById("formMsg");
 const name=document.getElementById("name").value.trim(),email=document.getElementById("email").value.trim();
 if(nights()<1){out.textContent="Check-out must be after check-in.";return;}
 if(!name||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){out.textContent="Please add your name and a valid email.";return;}
 out.textContent="Thanks, "+name+". Sample request noted — this practice site does not reserve rooms or send data.";
});
