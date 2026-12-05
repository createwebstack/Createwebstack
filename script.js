(function(){
var intro=document.querySelector('.intro');
if(intro){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var upd=function(){
    var p=1;
    if(!reduce){var t=intro.offsetHeight-innerHeight;p=Math.min(1,Math.max(0,-intro.getBoundingClientRect().top/t));}
    var q=Math.min(1,p/.75);q=1-Math.pow(1-q,3);
    intro.style.setProperty('--p',p.toFixed(3));intro.style.setProperty('--q',q.toFixed(3));
  };
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
}
var box=document.getElementById('contactBox');
if(box){
  var btn=document.getElementById('openForm');
  var open=function(pack){
    box.classList.add('open');btn.setAttribute('aria-expanded','true');
    if(pack){var s=document.getElementById('pack');if(s)s.value=pack;}
    setTimeout(function(){document.getElementById('name').focus({preventScroll:true})},350);
  };
  btn.addEventListener('click',function(){open()});
  var params=new URLSearchParams(location.search);
  if(location.hash==='#demo'||params.get('pack')){open(params.get('pack'))}
  document.getElementById('enquiry').addEventListener('submit',function(e){
    e.preventDefault();
    var v=function(i){return document.getElementById(i).value.trim()};
    var t='Hi, I want a free website demo.\nName: '+v('name')+'\nBusiness: '+v('biz')+'\nPhone: '+v('phone')+'\nPackage: '+v('pack')+(v('msg')?'\nNote: '+v('msg'):'');
    window.open('https://wa.me/919703591860?text='+encodeURIComponent(t),'_blank');
  });
}
})();
