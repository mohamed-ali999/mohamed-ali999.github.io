(function(){
  var DBURL='https://www.gstatic.com/firebasejs/11.6.0/firebase-database.js';
  var dbm=null;
  import(DBURL).then(function(m){ dbm=m; }).catch(function(){});
  function app(){ return window.__app||null; }
  function myUid(){ var a=app(); return a&&a.user&&a.user.uid?a.user.uid:null; }
  function toast_(t){ try{ if(typeof toast==='function'){ toast(t); return; } }catch(e){}
    var d=document.createElement('div'); d.textContent=t;
    d.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#241b3a;color:#fff;padding:10px 16px;border-radius:12px;z-index:99999;font-size:13px;border:1px solid #6a4bd0';
    document.body.appendChild(d); setTimeout(function(){ d.remove(); },2600);
  }
  function del(key,row){
    var ap=app(); if(!ap||!ap.db) return toast_('مش قادر أمسح الرسالة');
    var go=function(){
      try{
        dbm.remove(dbm.ref(ap.db,'rooms/'+ap.room+'/messages/'+key)).then(function(){
          if(row&&row.parentNode) row.remove();
          toast_('اتمسحت رسالتك');
        }).catch(function(e){ toast_('مش قادر أمسح الرسالة'); });
      }catch(e){ toast_('مش قادر أمسح الرسالة'); }
    };
    if(dbm) go(); else import(DBURL).then(function(m){ dbm=m; go(); }).catch(function(){ toast_('مش قادر أمسح الرسالة'); });
  }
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
      Promise.resolve(ask).then(function(ok){ if(ok===false) return; del(key,row); });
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
