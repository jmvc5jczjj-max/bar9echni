const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
const auth=(r,e)=>(!!e.BAR9ECHNI_ADMIN_PASSWORD && r.headers.get("Authorization")===`Bearer ${e.BAR9ECHNI_ADMIN_PASSWORD}`);
export default {async fetch(request,env){
 const u=new URL(request.url);
 if(u.pathname==="/api/orders"&&request.method==="POST"){
  try{const b=await request.json();if(!b.customer_name||!b.phone||!b.city||!b.address||!Array.isArray(b.items)||!b.items.length)return json({error:"Informations manquantes"},400);
   const total=Number(b.total);if(!Number.isFinite(total)||total<0)return json({error:"Total invalide"},400);
   const q=await env.DB.prepare("INSERT INTO orders(customer_name,phone,city,address,items_json,total,status,created_at) VALUES(?,?,?,?,?,?,'Nouvelle',datetime('now'))").bind(String(b.customer_name).slice(0,120),String(b.phone).slice(0,40),String(b.city).slice(0,120),String(b.address).slice(0,500),JSON.stringify(b.items),total).run();
   return json({ok:true,id:q.meta.last_row_id},201);
  }catch(e){return json({error:"Base D1 non configurée ou erreur serveur"},500)}
 }
 if(u.pathname==="/api/admin/orders"&&request.method==="GET"){
  if(!auth(request,env))return json({error:"Mot de passe incorrect"},401);
  const r=await env.DB.prepare("SELECT * FROM orders ORDER BY id DESC LIMIT 300").all();return json({orders:r.results||[]});
 }
 const m=u.pathname.match(/^\/api\/admin\/orders\/(\d+)$/);
 if(m&&request.method==="PATCH"){
  if(!auth(request,env))return json({error:"Mot de passe incorrect"},401);
  const b=await request.json(),ok=["Nouvelle","Confirmée","En préparation","Livrée"];
  if(!ok.includes(b.status))return json({error:"Statut invalide"},400);
  await env.DB.prepare("UPDATE orders SET status=? WHERE id=?").bind(b.status,Number(m[1])).run();return json({ok:true});
 }
 if(u.pathname==="/admin"||u.pathname==="/admin/")return new Response(ADMIN,{headers:{"content-type":"text/html;charset=utf-8","cache-control":"no-store"}});
 return env.ASSETS.fetch(request);
}};
const ADMIN=`<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>BAR9ECHNI Admin</title><style>body{font:15px Arial;background:#111;color:#eee;padding:20px}main{max-width:1000px;margin:auto}h1{color:#ff7417}input,button,select{padding:11px;margin:4px;background:#222;color:white;border:1px solid #555;border-radius:6px}button{background:#ff7417;color:#111;font-weight:bold}article{background:#202020;padding:15px;margin:12px 0;border-radius:8px}.items{white-space:pre-wrap}</style><main><h1>BAR9ECHNI — Commandes</h1><input id="pw" type="password" placeholder="Mot de passe admin"><button onclick="loadOrders()">Connexion / Actualiser</button><p id="msg"></p><div id="list"></div></main><script>
async function loadOrders(){let p=pw.value;sessionStorage.setItem('bar9pw',p);let r=await fetch('/api/admin/orders',{headers:{Authorization:'Bearer '+p}}),d=await r.json();if(!r.ok){msg.textContent=d.error;return}msg.textContent=d.orders.length+' commande(s)';list.innerHTML=d.orders.map(o=>{let it=[];try{it=JSON.parse(o.items_json)}catch(e){}return '<article><b>#'+o.id+' — '+esc(o.customer_name)+'</b><p>'+esc(o.phone)+' · '+esc(o.city)+' · '+esc(o.address)+'</p><div class="items">'+it.map(x=>esc(x.name)+' × '+x.quantity+' — '+(x.unit_price*x.quantity).toFixed(2)+' DT').join('\\n')+'</div><p>Total: '+Number(o.total).toFixed(2)+' DT · '+esc(o.created_at)+'</p><select id="s'+o.id+'">'+['Nouvelle','Confirmée','En préparation','Livrée'].map(s=>'<option '+(s===o.status?'selected':'')+'>'+s+'</option>').join('')+'</select><button onclick="save('+o.id+')">Enregistrer</button></article>'}).join('')||'Aucune commande.'}
async function save(id){let r=await fetch('/api/admin/orders/'+id,{method:'PATCH',headers:{Authorization:'Bearer '+sessionStorage.getItem('bar9pw'),'Content-Type':'application/json'},body:JSON.stringify({status:document.getElementById('s'+id).value})});alert(r.ok?'Statut mis à jour':'Erreur')}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
</script></main></html>`;
