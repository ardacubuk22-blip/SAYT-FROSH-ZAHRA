const $ = s => document.querySelector(s);
const fa = n => n.toLocaleString("fa-IR");
const UNITS = ["۱۰۰ گرم","۲۵۰ گرم","۵۰۰ گرم"];
const cart = new Map();

// کپه‌ی ادویه روی ظرف
function mound(cv, color, seed) {
  const w = cv.width = 300, h = cv.height = 220, g = cv.getContext("2d");
  let s = seed * 9973 + 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const shape = () => { g.beginPath(); g.moveTo(30,170); g.bezierCurveTo(90,150,115,35,150,32); g.bezierCurveTo(188,35,212,150,270,170); g.quadraticCurveTo(150,196,30,170); };
  g.fillStyle = "#c9b48f"; g.beginPath(); g.ellipse(150,172,142,26,0,0,7); g.fill();
  g.save(); shape(); g.fillStyle = color; g.fill(); g.clip();
  const l = g.createLinearGradient(40,0,260,0); l.addColorStop(0,"#0005"); l.addColorStop(.55,"#fff2"); l.addColorStop(1,"#0004");
  g.fillStyle = l; g.fillRect(0,0,w,h);
  for (let i=0;i<2600;i++){ g.fillStyle = r()<.5 ? "#ffffff2e" : "#0000003a"; g.fillRect(r()*w, r()*h, 1+r()*2.5, 1+r()*2.5); }
  g.restore();
}
document.querySelectorAll(".sacks canvas").forEach((c,i)=>mound(c,c.dataset.c,i+1));

const cats = ["همه", ...new Set(PRODUCTS.map(p=>p.cat))];
cats.forEach((c,i)=>{ const b=document.createElement("button"); b.textContent=c; b.setAttribute("aria-pressed",!i);
  b.onclick=()=>{ document.querySelectorAll(".filters button").forEach(x=>x.setAttribute("aria-pressed",x===b));
    document.querySelectorAll(".list li").forEach(li=>li.hidden = c!=="همه" && li.dataset.cat!==c); };
  $(".filters").append(b); });

PRODUCTS.forEach((p,i)=>{
  const li=document.createElement("li"); li.dataset.cat=p.cat;
  li.innerHTML=`<canvas aria-hidden="true"></canvas><h3>${p.name}</h3><p>${p.about}</p>
  <p class="price">${p.price ? (p.unit?"هر گرم ":"هر ۱۰۰ گرم ")+fa(p.price)+" تومان" : "قیمت در واتساپ"}</p>
  <div class="row"><select aria-label="وزن ${p.name}">${(p.unit||UNITS).map(u=>`<option>${u}</option>`).join("")}</select><button>افزودن</button></div>`;
  mound(li.querySelector("canvas"), p.color, i+4);
  const b=li.querySelector("button");
  b.onclick=()=>{ const k=p.name+"، "+li.querySelector("select").value; cart.set(k,(cart.get(k)||0)+1); b.textContent="اضافه شد"; setTimeout(()=>b.textContent="افزودن",900); draw(); };
  $(".list").append(li);
});

function draw(){
  const n=[...cart.values()].reduce((a,b)=>a+b,0);
  $(".cartbar").hidden=!n; $(".cartbar").textContent=`دیدن سبد (${fa(n)} قلم)`;
  $(".items").replaceChildren(...[...cart].map(([k,q])=>{ const li=document.createElement("li"), t=document.createElement("span"), x=document.createElement("button");
    t.textContent=`${k} × ${fa(q)}`; x.textContent="حذف"; x.onclick=()=>{cart.delete(k);draw();}; li.append(t,x); return li; }));
  const msg=["سلام، این سفارش را دارم:", ...[...cart].map(([k,q])=>`• ${k} × ${fa(q)}`), `نام: ${$("#name").value}`, `شهر: ${$("#city").value}`].join("\n");
  const a=$("#send"); if(PHONE && n) a.href=`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`; else a.removeAttribute("href");
  $("#nophone").hidden=!!PHONE;
}
$("#name").oninput=$("#city").oninput=draw;
$(".cartbar").onclick=()=>$("#cart").showModal();
$(".close").onclick=()=>$("#cart").close();
draw();
