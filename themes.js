(function(){
  var TH=[
    {id:'redgold',name:'أحمر ذهبي',art:'assets/themes/redgold.webp',price:0,ownerFree:1}
  ];
  var KEY='mafia_theme';
  function html(){ return document.documentElement; }
  function apply(id){
    if(!id){ html().removeAttribute('data-th'); try{localStorage.removeItem(KEY)}catch(e){} return; }
    html().setAttribute('data-th',id);
    try{localStorage.setItem(KEY,id)}catch(e){}
  }
  try{ var saved=localStorage.getItem(KEY); if(saved) apply(saved); }catch(e){}
  function sheet(){
    var old=document.getElementById('thSheet'); if(old){ old.remove(); return; }
    var w=document.createElement('div');
    w.id='thSheet';
    w.style.cssText='position:fixed;inset:0;z-index:9997;background:rgba(6,4,8,.82);backdrop-filter:blur(6px);display:flex;align-items:flex-end;justify-content:center';
    var p=document.createElement('div');
    p.style.cssText='width:100%;max-width:520px;max-height:82vh;overflow:auto;background:#14101c;border:1px solid #3a2b52;border-radius:18px 18px 0 0;padding:14px 14px 22px;color:#f4f0ff;font-family:inherit';
    var head=document.createElement('div');
    head.style.cssText='display:flex;align-items:center;justify-content:space-between;margin-bottom:12px';
    head.innerHTML='<b style="font-size:15px">الثيمات</b>';
    var x=document.createElement('button');
    x.type='button'; x.textContent='✕';
    x.style.cssText='background:transparent;border:0;color:#b4abcd;font-size:16px';
    x.onclick=function(){ w.remove(); };
    head.appendChild(x); p.appendChild(head);
    var grid=document.createElement('div');
    grid.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:10px';
    TH.forEach(function(t){
      var c=document.createElement('button');
      c.type='button';
      c.style.cssText='position:relative;padding:0;border:2px solid '+(html().getAttribute('data-th')===t.id?'#d4af37':'#2f2744')+';border-radius:14px;overflow:hidden;background:#0d0b14;height:132px;cursor:pointer';
      c.innerHTML='<img src="'+t.art+'" alt="" style="width:100%;height:100%;object-fit:cover;display:block">'+
        '<span style="position:absolute;inset:auto 0 0 0;padding:7px 8px;background:linear-gradient(transparent,rgba(0,0,0,.85));color:#f6e6c8;font-size:12.5px;font-weight:800;text-align:right">'+t.name+'</span>';
      c.onclick=function(){ apply(t.id); w.remove(); };
      grid.appendChild(c);
    });
    p.appendChild(grid);
    var off=document.createElement('button');
    off.type='button'; off.textContent='رجوع للثيم الافتراضي';
    off.style.cssText='width:100%;margin-top:12px;padding:11px;border-radius:12px;border:1px solid #3a2b52;background:#1b1626;color:#d9d2ee;font-size:13px';
    off.onclick=function(){ apply(null); w.remove(); };
    p.appendChild(off);
    w.appendChild(p);
    w.addEventListener('click',function(ev){ if(ev.target===w) w.remove(); });
    document.body.appendChild(w);
  }
  function addTab(){
    if(document.getElementById('thTabBtn')) return true;
    var btns=[].slice.call(document.querySelectorAll('button'));
    var anchor=null;
    for(var i=0;i<btns.length;i++){
      var t=(btns[i].textContent||'').trim();
      if(t==='الهدايا'&&btns[i].offsetParent!==null&&btns[i].parentNode&&btns[i].parentNode.children.length>3){ anchor=btns[i]; break; }
    }
    if(!anchor) return false;
    var b=document.createElement('button');
    b.id='thTabBtn'; b.type='button'; b.textContent='ثيمات';
    b.className=anchor.className;
    b.onclick=function(ev){ ev.preventDefault(); ev.stopPropagation(); sheet(); };
    anchor.parentNode.insertBefore(b,anchor.nextSibling);
    return true;
  }
  var iv=setInterval(function(){ addTab(); },1500);
  document.addEventListener('click',function(){ setTimeout(addTab,400); },true);
})();
