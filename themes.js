(function(){
  var TH=[
    {id:'redgold',name:'أحمر ذهبي'},
    {id:'nightsea',name:'بحر ليلي'},
    {id:'emerald',name:'زمردة'},
    {id:'neonrose',name:'وردة نيون'},
    {id:'dawn',name:'فجر'},
    {id:'matte',name:'رمادي مطفي'},
    {id:'sky',name:'سماء'}
  ];
  var KEY='mafia_th';
  var H=document.documentElement;
  function paintChrome(){
    if(!H.getAttribute('data-th')) return;
    var top=document.querySelector('header.topbar');
    var nav=document.getElementById('bottomNav');
    var comp=document.getElementById('composer');
    var mw=document.getElementById('micSeatsWrap');
    var ms=document.getElementById('micSeats');
    function skin(el,bg,fg){
      if(!el) return;
      el.style.setProperty('background','var('+bg+')','important');
      if(fg) el.style.setProperty('color','var('+fg+')','important');
    }
    skin(top,'--th-bar','--th-txt');
    skin(nav,'--th-bar','--th-txt');
    skin(comp,'--th-bar',null);
    skin(mw,'--th-bar2',null);
    skin(ms,'--th-bar2',null);
    var bm=document.getElementById('btnMe');
    if(bm){ bm.style.setProperty('background','var(--th-bar2)','important'); bm.style.setProperty('border','1px solid var(--th-acc)','important'); bm.style.setProperty('color','var(--th-txt)','important'); }
    [top,nav].forEach(function(el){ if(!el) return; el.querySelectorAll('*').forEach(function(c){ try{ c.style.setProperty('color','var(--th-txt)','important'); }catch(e){} }); });
  }
  function apply(id){
    if(!id){ H.removeAttribute('data-th'); try{localStorage.removeItem(KEY)}catch(e){} return; }
    H.setAttribute('data-th',id);
    try{localStorage.setItem(KEY,id)}catch(e){}
    paintChrome();
  }
  try{ var s=localStorage.getItem(KEY); if(s){ H.setAttribute('data-th',s); setTimeout(paintChrome,600); } }catch(e){}
  function previewStyle(id){
    var d=document.createElement('div');
    d.setAttribute('data-th',id);
    d.style.cssText='position:absolute;inset:0;background-image:linear-gradient(var(--th-scrim),var(--th-scrim)),var(--th-tex);background-size:cover';
    var bar=document.createElement('div');
    bar.style.cssText='position:absolute;left:0;right:0;bottom:0;height:26px;background:var(--th-bar);border-top:1px solid var(--th-line)';
    var b1=document.createElement('div');
    b1.style.cssText='position:absolute;right:10px;bottom:34px;width:58px;height:16px;border-radius:9px 9px 3px 9px;background:var(--th-bub2);border:1px solid var(--th-acc)';
    var b2=document.createElement('div');
    b2.style.cssText='position:absolute;right:74px;bottom:56px;width:44px;height:14px;border-radius:9px 9px 9px 3px;background:var(--th-bub);border:1px solid var(--th-line)';
    d.appendChild(bar); d.appendChild(b1); d.appendChild(b2);
    return d;
  }
  function sheet(){
    var old=document.getElementById('thSheet'); if(old){ old.remove(); return; }
    var w=document.createElement('div'); w.id='thSheet';
    w.style.cssText='position:fixed;inset:0;z-index:9997;background:rgba(4,3,6,.7);display:flex;align-items:flex-end;justify-content:center';
    var p=document.createElement('div');
    p.style.cssText='width:100%;max-width:520px;max-height:84vh;overflow:auto;background:var(--th-bar,#12101a);border:1px solid var(--th-line,#33294a);border-radius:18px 18px 0 0;padding:14px 14px 24px;color:var(--th-txt,#f4f0ff)';
    var head=document.createElement('div');
    head.style.cssText='display:flex;align-items:center;justify-content:space-between;margin-bottom:12px';
    var t=document.createElement('b'); t.textContent='الثيمات'; t.style.fontSize='15px';
    var x=document.createElement('button'); x.type='button'; x.textContent='✕';
    x.style.cssText='background:transparent;border:0;color:#b4abcd;font-size:16px';
    x.onclick=function(){ w.remove(); };
    head.appendChild(t); head.appendChild(x); p.appendChild(head);
    var grid=document.createElement('div');
    grid.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:10px';
    TH.forEach(function(th){
      var c=document.createElement('button'); c.type='button';
      var on=H.getAttribute('data-th')===th.id;
      c.style.cssText='position:relative;height:118px;padding:0;border-radius:14px;overflow:hidden;border:2px solid '+(on?'var(--th-acc,#d4af37)':'var(--th-line,#2b2340)')+';background:var(--th-bg,#0b0910);cursor:pointer';
      c.appendChild(previewStyle(th.id));
      if(th.id==='redgold'){ var im=document.createElement('img'); im.src='assets/themes/redgold.webp'; im.alt=''; im.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.95;z-index:2'; c.appendChild(im); }
      var lb=document.createElement('span');
      lb.textContent=th.name;
      lb.style.cssText='position:absolute;left:0;right:0;bottom:0;padding:6px 8px;background:linear-gradient(transparent,rgba(0,0,0,.82));color:#fff;font-size:12.5px;font-weight:800;text-align:right;z-index:3';
      c.appendChild(lb);
      c.onclick=function(){ apply(th.id); w.remove(); };
      grid.appendChild(c);
    });
    p.appendChild(grid);
    var off=document.createElement('button'); off.type='button'; off.textContent='رجوع للثيم الافتراضي';
    off.style.cssText='width:100%;margin-top:12px;padding:11px;border-radius:12px;border:1px solid var(--th-line,#33294a);background:var(--th-bar2,#1a1626);color:var(--th-txt,#d9d2ee);font-size:13px';
    off.onclick=function(){ apply(null); w.remove(); };
    p.appendChild(off);
    w.appendChild(p);
    w.addEventListener('click',function(ev){ if(ev.target===w) w.remove(); });
    document.body.appendChild(w);
  }
  function addTab(){
    if(document.getElementById('thTabBtn')) return;
    var btns=[].slice.call(document.querySelectorAll('button'));
    for(var i=0;i<btns.length;i++){
      var b=btns[i], t=(b.textContent||'').trim();
      if(t==='الهدايا'&&b.offsetParent!==null&&b.parentNode&&b.parentNode.children.length>3){
        var n=document.createElement('button'); n.id='thTabBtn'; n.type='button'; n.textContent='ثيمات'; n.className=(b.className||'').replace(/(^|\s)on(\s|$)/g,' ').trim();
        n.onclick=function(ev){ ev.preventDefault(); ev.stopPropagation(); sheet(); };
        b.parentNode.insertBefore(n,b.nextSibling); return;
      }
    }
  }
  setInterval(addTab,1500);
  setInterval(paintChrome,900);
  document.addEventListener('click',function(){ setTimeout(addTab,500); },true);
  window.__themes={apply:apply,list:TH};
})();
