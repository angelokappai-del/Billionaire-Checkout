const people = [
 {id:'musk',name:'Elon Musk',role:'Tech & innovation',fortune:450_000_000_000,photo:'https://commons.wikimedia.org/wiki/Special:FilePath/Elon_Musk.jpg',position:'center 25%',credit:'Brian Solis / Wikimedia Commons'},
 {id:'trump',name:'Donald Trump',role:'Business & real estate',fortune:7_000_000_000,photo:'https://commons.wikimedia.org/wiki/Special:FilePath/Official_Portrait_of_President_Donald_Trump.jpg',position:'center 20%',credit:'The White House / Wikimedia Commons'},
 {id:'jobs',name:'Steve Jobs',role:'Apple co-founder · storico',fortune:10_200_000_000,photo:'https://commons.wikimedia.org/wiki/Special:FilePath/Steve_Jobs.jpg',position:'center 20%',credit:'Matthew Yohe / Wikimedia Commons'}
];
const products=[
 ['tech','🛰️','Satellite personale','Un satellite tutto tuo in orbita.',55000000,'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=85'],
 ['tech','🚀','Viaggio spaziale privato','Un’esperienza fuori dal pianeta.',250000000,'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=900&q=85'],
 ['tech','🤖','Robot maggiordomo in oro','Ti porta anche il telecomando.',850000,'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=85'],
 ['tech','🖥️','Supercomputer personale','Potenza di calcolo esagerata.',12000000,'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85'],
 ['luxury','🏝️','Isola privata','Con spiaggia, pontile e nome a scelta.',180000000,'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=900&q=85'],
 ['luxury','🛥️','Superyacht da 150 metri','Con piscina e cinema a bordo.',650000000,'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=900&q=85'],
 ['luxury','🏰','Castello medievale','Con fossato e sala del trono.',42000000,'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=85'],
 ['luxury','🚘','Hypercar esclusiva','Un esemplare unico al mondo.',5000000,'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85'],
 ['absurd','🦖','Dinosauro robot gigante','Per fare un ingresso memorabile.',7500000,'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=85'],
 ['absurd','🌋','Vulcano artificiale','Solo scenografico, per il giardino.',900000000,'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=85'],
 ['absurd','🧀','Formaggio da collezione','Una forma con certificato e teca.',250000,'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=900&q=85'],
 ['absurd','🛸','UFO personale (finto)','Include effetti speciali e parcheggio.',999999999,'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=900&q=85'],
 ['absurd','🐧','Pinguino mascotte animatronico','Con papillon e assistente dedicato.',45000,'https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?auto=format&fit=crop&w=900&q=85'],
 ['absurd','🎢','Montagne russe in giardino','Con biglietto VIP per gli amici.',125000000,'https://images.unsplash.com/photo-1513883049090-d0b7439799bf?auto=format&fit=crop&w=900&q=85'],
 ['everyday','☕','Caffè da collezione','Una tazzina preparata da un barista top.',250,'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85'],
 ['everyday','🍕','Pizza extra-lusso','Ingredienti ricercati e consegna speciale.',25000,'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85'],
 ['everyday','🧦','Calzini firmati','Per non perdere mai lo stile.',800,'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=85'],
 ['everyday','🚲','Bicicletta premium','Edizione speciale.',18000,'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=85'],
 ['absurd','🌕','La Luna (fantasia)','Nel gioco puoi perfino comprarla.',700000000000,'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=900&q=85'],
 ['absurd','🏟️','Stadio personale','Con maxischermo e tribuna privata.',2200000000,'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=900&q=85'],
 ['luxury','🏙️','Grattacielo personale','Un edificio intero in centro città.',1300000000,'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85'],
 ['absurd','💎','Carta di credito diamantata','Non aumenta il plafond, solo lo stile.',10000000,'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=85']
].map((p,id)=>({id,cat:p[0],emoji:p[1],name:p[2],desc:p[3],price:p[4],image:p[5]}));
let selected='musk',category='all',cart={},confirmedSpent=0;
const money=n=>new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n);
const currentPerson=()=>people.find(p=>p.id===selected);
const cartTotal=()=>Object.entries(cart).reduce((sum,[id,q])=>sum+products[id].price*q,0);
const totalSpent=()=>confirmedSpent+cartTotal();
function renderPeople(){
 document.getElementById('people').innerHTML=people.map(p=>`<button class="person-card ${p.id===selected?'selected':''}" data-person="${p.id}" aria-pressed="${p.id===selected}">
 <div class="person-photo"><img src="${p.photo}" alt="Fotografia di ${p.name}" style="object-position:${p.position}" loading="lazy" onerror="this.style.display='none';this.parentElement.style.background='linear-gradient(135deg,#27354c,#111827)';"><span class="selected-label">✓ SELEZIONATO</span></div>
 <div class="person-info"><span class="person-role">${p.role}</span><div class="person-name">${p.name}</div><div class="person-fortune"><strong>${money(p.fortune)}</strong> patrimonio simulato</div></div></button>`).join('');
 document.querySelectorAll('[data-person]').forEach(b=>b.onclick=()=>{selected=b.dataset.person;cart={};confirmedSpent=0;renderPeople();update()});
}
const categories=[['all','Tutti gli articoli'],['tech','Tecnologia'],['luxury','Lusso'],['absurd','Assurdità'],['everyday','Quotidiano']];
function renderCategories(){document.getElementById('categories').innerHTML=categories.map(([id,label])=>`<button class="chip ${category===id?'active':''}" data-cat="${id}">${label}</button>`).join('');document.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{category=b.dataset.cat;renderCategories();renderProducts()})}
function renderProducts(){
 let items=products.filter(p=>category==='all'||p.cat===category),sort=document.getElementById('sort').value;
 if(sort==='asc')items.sort((a,b)=>a.price-b.price);if(sort==='desc')items.sort((a,b)=>b.price-a.price);
 const labels={tech:'TECH',luxury:'LUXURY',absurd:'JUST ABSURD',everyday:'EVERYDAY'};
 document.getElementById('products').innerHTML=items.map(p=>`<article class="product"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none';this.parentElement.classList.add('image-fallback')"><span class="product-image-emoji">${p.emoji}</span><span class="product-category">${labels[p.cat]}</span></div><div class="product-content"><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="product-price">${money(p.price)}</span><button class="add-button" data-add="${p.id}">AGGIUNGI +</button></div></div></article>`).join('');
 document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{const id=Number(b.dataset.add);cart[id]=(cart[id]||0)+1;update()});
}
function renderCart(){
 const entries=Object.entries(cart).filter(([,q])=>q>0);
 document.getElementById('cartCount').textContent=entries.reduce((s,[,q])=>s+q,0);
 document.getElementById('cart').innerHTML=entries.length?entries.map(([id,q])=>{const p=products[id];return `<div class="cart-row"><div><strong>${p.emoji} ${p.name}</strong><small>${money(p.price)} cad. · ${money(p.price*q)}</small></div><div class="qty-controls"><button data-dec="${id}" aria-label="Diminuisci">−</button><b>${q}</b><button data-inc="${id}" aria-label="Aumenta">+</button></div></div>`}).join(''):'<div class="empty-cart"><span>🛍️</span><strong>Il carrello è vuoto</strong><p>Il tuo impero dello shopping ti aspetta.</p></div>';
 document.querySelectorAll('[data-inc]').forEach(b=>b.onclick=()=>{cart[b.dataset.inc]++;update()});
 document.querySelectorAll('[data-dec]').forEach(b=>b.onclick=()=>{let id=b.dataset.dec;cart[id]--;if(cart[id]<=0)delete cart[id];update()});
}
function drawChart(initial,spent,remaining){
 const canvas=document.getElementById('chart'),ctx=canvas.getContext('2d'),dpr=window.devicePixelRatio||1,w=canvas.clientWidth,h=165;
 canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);ctx.clearRect(0,0,w,h);
 const vals=[Math.min(spent,initial),Math.max(0,remaining)],labels=['SPESO','RIMANENTE'],colors=['#a48bff','#b7f36b'],base=h-27,bw=Math.min(110,w/4),gap=(w-2*bw)/3;
 vals.forEach((v,i)=>{const bh=Math.max(2,(v/Math.max(initial,1))*(h-62)),x=gap+i*(bw+gap),y=base-bh;ctx.fillStyle=colors[i];ctx.beginPath();ctx.roundRect(x,y,bw,bh,7);ctx.fill();ctx.textAlign='center';ctx.fillStyle='#eaf0fa';ctx.font='bold 10px DM Sans';ctx.fillText(labels[i],x+bw/2,h-8);ctx.fillStyle='#9aa8bd';ctx.font='10px DM Sans';ctx.fillText((v/Math.max(initial,1)*100).toFixed(2)+'%',x+bw/2,Math.max(12,y-8))});
}
function update(){
 const initial=currentPerson().fortune,spent=totalSpent(),remaining=initial-spent,percent=spent/initial*100;
 document.getElementById('initial').textContent=money(initial);document.getElementById('spent').textContent=money(spent);document.getElementById('remaining').textContent=money(remaining);document.getElementById('total').textContent=money(spent);
 document.getElementById('percent').textContent=percent.toFixed(5)+'%';document.getElementById('bar').style.width=Math.min(100,Math.max(0,percent))+'%';
 document.getElementById('progressText').textContent=remaining>=0?`Hai utilizzato ${percent.toFixed(5)}% del patrimonio di ${currentPerson().name}.`:`Hai superato il patrimonio di ${money(-remaining)}.`;
 document.getElementById('challenge').textContent=remaining>0?`A ${currentPerson().name} restano ${money(remaining)}.`:`Hai speso tutto il patrimonio e hai superato il budget di ${money(-remaining)}!`;
 const message=document.getElementById('messageText');
 const panel=document.getElementById('purchaseMessage');
 panel.classList.toggle('broke',remaining<=0);
 if(remaining<=0) message.textContent=remaining===0
   ? 'GENIO! Hai speso fino all’ultimo euro. Il conto è ufficialmente a ZERO!'
   : `Complimenti, fenomeno: hai speso tutto e pure ${money(-remaining)} in più. Il patrimonio è evaporato!`;
 else if(spent>0) message.textContent=`Grande! Hai ancora ${money(remaining)} da spendere. Non fermarti proprio adesso!`;
 else message.textContent='Pronto a fare shopping? Il patrimonio ti aspetta.';
 renderCart();drawChart(initial,spent,remaining);
}
document.getElementById('sort').onchange=renderProducts;
document.getElementById('clear').onclick=()=>{cart={};update()};
document.getElementById('checkout').onclick=()=>{
 const amount=cartTotal();
 if(amount<=0)return;
 confirmedSpent+=amount;
 cart={};
 update();
};
document.getElementById('random').onclick=()=>{const p=products[Math.floor(Math.random()*products.length)];cart[p.id]=(cart[p.id]||0)+Math.floor(Math.random()*100)+1;update()};
document.getElementById('apply').onclick=()=>{const value=Number(document.getElementById('custom').value);if(value>0){currentPerson().fortune=value;renderPeople();update()}};
document.getElementById('export').onclick=()=>{const rows=[`BILLIONAIRE CHECKOUT - ${currentPerson().name}`,`Capitale: ${money(currentPerson().fortune)}`,`Speso: ${money(totalSpent())}`,`Rimanente: ${money(currentPerson().fortune-totalSpent())}`,'','ACQUISTI NEL CARRELLO',...Object.entries(cart).map(([id,q])=>`${products[id].name} x${q} = ${money(products[id].price*q)}`)];const blob=new Blob([rows.join('\n')],{type:'text/plain'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='riepilogo-billionaire-checkout.txt';a.click();URL.revokeObjectURL(url)};
window.addEventListener('resize',()=>drawChart(currentPerson().fortune,totalSpent(),currentPerson().fortune-totalSpent()));
renderPeople();renderCategories();renderProducts();update();
