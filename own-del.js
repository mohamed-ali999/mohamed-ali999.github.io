(function(){
  function app(){ return window.__app||null; }
  function myUid(){ var a=app(); return a&&a.user&&a.user.uid?a.user.uid:null; }
  function add(row){
    if(row.querySelector('.owndel')) return;
    var a=app(); if(!a||!a.msgs) return;
    var key=row.getAttribute('data-key')||(row.id&&row.id.indexOf('m-')===0?row.id.slice(2):''); if(!key) return;
    var m=a.msgs[key]; if(!m||!m.uid) return;
    if(m.type==='sys') return;
    var u=myUid(); if(!u||m.uid!==u) return;
    var b=document.createElement('button');
    b.className='owndel'; b.type='button'; b.title='حذف رسالتي'; b.textContent='✕';
    b.addEventListener('click',function(ev){
      ev.stopPropagation(); ev.preventDefault();
      var ask=(typeof dlgOpen==='function')
        ? dlgOpen({title:'حذف الرسالة',body:'الرسالة هتتشال من عند كل الأعضاء. متأكد؟',ok:'احذف',cancel:'إلغاء'})
        : Promise.resolve(true);
      Promise.resolve(ask).then(function(ok){
        if(ok===false) return;
        var ap=app(); if(!ap||!ap.db) return;
        ap.db.ref('rooms/'+ap.room+'/messages/'+key).remove().then(function(){
          row.remove();
          if(typeof toast==='function') toast('اتمسحت رسالتك');
        }).catch(function(e){ if(typeof toast==='function') toast('مش قادر أمسح الرسالة'); });
      });
    });
    row.appendChild(b);
  }
  function scan(){ var box=document.getElementById('msgList'); if(!box) return; box.querySelectorAll('.m').forEach(add); }
  var mo=new MutationObserver(function(){ scan(); });
  function start(){
    var box=document.getElementById('msgList');
    if(box){ mo.observe(box,{childList:true,subtree:true}); scan(); }
    else setTimeout(start,700);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
  setInterval(scan,2500);
})();
