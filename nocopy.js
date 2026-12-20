/* text on the site is not copyable; fields still type, select and paste */
(function(){
  var FIELDS='input,textarea,select,[contenteditable=""],[contenteditable="true"],[contenteditable="plaintext-only"],.allow-copy';
  function inField(t){ try{ return !!(t&&t.closest&&t.closest(FIELDS)) }catch(e){ return false } }
  function block(e){ if(!inField(e.target)){ e.preventDefault(); return false } }
  ["copy","cut","selectstart","dragstart"].forEach(function(ev){
    document.addEventListener(ev,block,true);
  });
  document.addEventListener("contextmenu",function(e){
    if(inField(e.target))return;
    e.preventDefault();
    return false;
  },true);
  try{
    new MutationObserver(function(){
      [].forEach.call(document.querySelectorAll("img,video"),function(el){ el.setAttribute("draggable","false") });
    }).observe(document.documentElement,{childList:true,subtree:true});
  }catch(e){}
})();
