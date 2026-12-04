/* Booking button press counter for the ad landing pages.
   Sends only the page name and which button was pressed (for example "emdr" + "top") to a
   tally on Cloudflare. No cookies, no identifiers, nothing about the visitor is stored.
   It never stops or delays the click: the SimplePractice booking window opens as usual. */
(function(){
  var ENDPOINT='https://flourish-clicks.pages.dev/c';
  var page=location.pathname.replace(/\/+$/,'').split('/').pop().replace(/\.html$/,'');
  var AREAS=[
    ['.page-hero .cta-row','top'],
    ['p.lp-cta','after-bio'],
    ['.cta-band','bottom'],
    ['#lp-sticky','phone-bar'],
    ['.nav-actions','header'],
    ['#drawer','menu'],
    ['footer.site','footer']
  ];
  function position(a){
    for(var i=0;i<AREAS.length;i++){if(a.closest(AREAS[i][0]))return AREAS[i][1];}
    return 'text-link';
  }
  function send(body){
    try{
      if(navigator.sendBeacon&&navigator.sendBeacon(ENDPOINT,new Blob([body],{type:'text/plain'})))return;
      if(window.fetch)fetch(ENDPOINT,{method:'POST',body:body,keepalive:true,mode:'no-cors',credentials:'omit'}).catch(function(){});
    }catch(e){}
  }
  document.addEventListener('click',function(e){
    try{
      var a=e.target&&e.target.closest&&e.target.closest('a[href*="clientsecure.me/request"]');
      if(a)send(JSON.stringify({p:page,b:position(a)}));
    }catch(err){}
  },true);
})();
