(function(){
  function myUid(){ try{ if(window.S&&S.uid) return S.uid; var a=firebase.auth().currentUser; return a?a.uid:null; }catch(e){ return null; } }
  function add(row){
    if(row.querySelector('.owndel')) return;
    var key=row.getAttribute('data-key')||(row.id&&row.id.indexOf('m-')===0?row.id.slice(2):''); if(!key) return;
    var m=(window.S&&S.msgs&&S.msgs[key])||null; if(!m||!m.uid) return;
    var u=myUid(); if(!u||m.uid!==u) return;
    if(m.type==='sys') return;
    var b=document.createElement('button');
    b.className='owndel'; b.type='button'; b.title='حذف رسالتي'; b.textContent='✕';
    b.addEventListener('click',function(ev){
      ev.stopPropagation(); ev.preventDefault();
      var ask=(typeof dlgOpen==='function')
        ? dlgOpen({title:'حذف الرسالة',body:'الرسالة هتتشال من عند كل الأعضاء. متأكد؟',ok:'احذف',cancel:'إلغاء'})
        : Promise.resolve(true);
      Promise.resolve(ask).then(function(ok){
        if(ok===false) return;
        var d=null; try{ d=firebase.database(); }catch(e){}
        if(!d) return;
        d.ref('rooms/'+((window.S&&S.room)||'')+'/messages/'+key).remove().then(function(){
          row.remove();
          if(typeof toast==='function') toast('اتمسحت رسالتك');
        }).catch(function(){ if(typeof toast==='function') toast('مش قادر أمسح الرسالة'); });
      });
    });
    row.appendChild(b);
  }
  function scan(){ var box=document.getElementById('msgList'); if(!box) return; box.querySelectorAll('.m').forEach(add); }
  var mo=new MutationObserver(function(){ scan(); });
  function start(){
    var box=document.getElementById('msgList');
    if(box){ mo.observe(box,{childList:true,subtree:true}); scan(); }
    else setTimeout(start,800);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
