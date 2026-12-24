const $ = s => document.querySelector(s);
const fa = n => n.toLocaleString("fa-IR");
const UNITS = ["۱۰۰ گرم","۲۵۰ گرم","۵۰۰ گرم"];
const IMAGES = ["saffron","turmeric","black-pepper","red-pepper","cinnamon","cardamom","black-cumin","sumac","thyme","rice","blend","curry"];
const cart = new Map();
let category="همه";
const normalized=s=>s.replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/\u200c/g," ").trim();
function filter(){const q=normalized($("#search").value);let count=0;document.querySelectorAll(".list li").forEach(li=>{li.hidden=(category!=="همه"&&li.dataset.cat!==category)||!normalized(li.dataset.search).includes(q);if(!li.hidden)count++});$(".empty-results").hidden=count>0}
const cats = ["همه", ...new Set(PRODUCTS.map(p=>p.cat))];
cats.forEach((c,i)=>{const b=document.createElement("button");b.textContent=c;b.setAttribute("aria-pressed",!i);b.onclick=()=>{category=c;document.querySelectorAll(".filters button").forEach(x=>x.setAttribute("aria-pressed",x===b));filter()};$(".filters").append(b)});
PRODUCTS.forEach((p,i)=>{
  const li=document.createElement("li");li.dataset.cat=p.cat;li.dataset.search=p.name+" "+p.about+" "+p.cat;
  const caption=i===9?"نمونه کاربرد غذایی":i===10?"تصویر مرجع ترکیب":"تصویر مرجع";
  li.innerHTML=`<div class="product-photo"><img src="images/${IMAGES[i]}.webp" alt="${p.name}؛ ${caption}" loading="lazy" width="700" height="700"><span class="product-tag">${p.cat}</span><span class="photo-caption">${caption}</span></div><div class="product-info"><h3>${p.name}</h3><p>${p.about}</p><p class="price">${p.price ? (p.unit?"هر گرم ":"هر ۱۰۰ گرم ")+fa(p.price)+" تومان" : "استعلام قیمت روز"}</p><div class="row"><select aria-label="وزن ${p.name}">${(p.unit||UNITS).map(u=>`<option>${u}</option>`).join("")}</select><button aria-label="افزودن ${p.name}">افزودن</button></div></div>`;
  const b=li.querySelector("button");b.onclick=()=>{const k=p.name+"، "+li.querySelector("select").value;cart.set(k,(cart.get(k)||0)+1);b.textContent="اضافه شد";clearTimeout(b.timer);b.timer=setTimeout(()=>b.textContent="افزودن",900);draw()};$(".list").append(li)
});
function draw(){
  const n=[...cart.values()].reduce((a,b)=>a+b,0);$(".cart-count").textContent=fa(n);$(".cartbar").hidden=!n;$(".cartbar").textContent=`دیدن سبد سفارش · ${fa(n)} قلم`;$(".cart-empty").hidden=!!n;
  $(".items").replaceChildren(...[...cart].map(([k,q])=>{const li=document.createElement("li"),t=document.createElement("span"),controls=document.createElement("div");t.textContent=k;controls.className="quantity";const minus=document.createElement("button"),plus=document.createElement("button"),num=document.createElement("span");minus.textContent="−";plus.textContent="+";num.textContent=fa(q);minus.setAttribute("aria-label","کاهش "+k);plus.setAttribute("aria-label","افزایش "+k);minus.onclick=()=>{q>1?cart.set(k,q-1):cart.delete(k);draw()};plus.onclick=()=>{cart.set(k,q+1);draw()};controls.append(minus,num,plus);li.append(t,controls);return li}));
  const msg=["سلام چاشنی طلا، این سفارش را دارم:", ...[...cart].map(([k,q])=>`• ${k} × ${fa(q)}`), `نام: ${$("#name").value}`, `شهر: ${$("#city").value}`].join("\n");const a=$("#send");if(PHONE&&n){a.href=`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;a.setAttribute("aria-disabled","false")}else{a.removeAttribute("href");a.setAttribute("aria-disabled","true")}
}
$("#name").oninput=$("#city").oninput=draw;$("#search").oninput=filter;
$(".cartbar").onclick=$(".top-cart").onclick=()=>$("#cart").showModal();$(".close").onclick=$(".close-x").onclick=()=>$("#cart").close();draw();
