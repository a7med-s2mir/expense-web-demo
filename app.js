(function(){
var K='expense-demo-v1',tx=JSON.parse(localStorage.getItem(K)||'null')||[{id:1,d:'Salary',a:1500,k:'income',c:'Salary'},{id:2,d:'Groceries',a:120.5,k:'expense',c:'Food'},{id:3,d:'Metro card',a:30,k:'expense',c:'Transport'},{id:4,d:'Internet',a:45,k:'expense',c:'Bills'},{id:5,d:'Cinema',a:22,k:'expense',c:'Fun'}];
function m(n){return '$'+n.toFixed(2)}
function render(){var inc=0,exp=0,cat={};tx.forEach(function(t){if(t.k==='income')inc+=t.a;else{exp+=t.a;cat[t.c]=(cat[t.c]||0)+t.a}});
bal.textContent=m(inc-exp);document.getElementById('inc').textContent=m(inc);document.getElementById('exp').textContent=m(exp);
var mx=Math.max.apply(null,Object.values(cat).concat([1]));bars.innerHTML='';
Object.keys(cat).forEach(function(c){var d=document.createElement('div');d.className='bar';d.textContent=c+' - '+m(cat[c]);var i=document.createElement('i');i.style.width=(cat[c]/mx*100)+'%';d.appendChild(i);bars.appendChild(d)});
list.innerHTML='';tx.forEach(function(t){var li=document.createElement('li');var e=document.createElement('em');e.textContent=t.d;var s=document.createElement('small');s.textContent=t.c;var a=document.createElement('b');a.className=t.k==='income'?'g':'r';a.textContent=(t.k==='income'?'+':'-')+m(t.a);var x=document.createElement('button');x.textContent='\u2715';x.onclick=function(){tx=tx.filter(function(o){return o!==t});save()};li.append(e,s,a,x);list.appendChild(li)})}
function save(){localStorage.setItem(K,JSON.stringify(tx));render()}
f.onsubmit=function(e){e.preventDefault();var a=parseFloat(document.getElementById('a').value);if(!(a>0))return;tx.unshift({id:Date.now(),d:d.value.trim(),a:a,k:k.value,c:c.value});f.reset();save()};
render()})();
