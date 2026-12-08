/* Podcast page link counter (12/07). Same tally as the ad-page booking counter: it sends only
   "podcasts" plus which kind of link was pressed (for example "guide-ep2" or "spotify").
   No cookies, no identifiers, nothing about the visitor is stored. It never stops or delays
   the click: links open exactly as before. */
(function(){
  var ENDPOINT='https://flourish-clicks.pages.dev/c';
  function label(a){
    var h=a.getAttribute('href')||'';
    var m=h.match(/sexology-explained-0?(\d+)-guide/);
    if(m)return 'guide-ep'+m[1];
    if(h.indexOf('open.spotify.com')>-1)return 'spotify';
    if(h.indexOf('instagram.com')>-1)return 'instagram';
    if(h.indexOf('linkedin.com')>-1)return 'linkedin';
    if(h.indexOf('docs.google.com/forms')>-1)return 'question-form';
    if(a.classList.contains('subscribe-show'))return 'subscribe';
    return '';
  }
  function send(body){
    try{
      if(navigator.sendBeacon&&navigator.sendBeacon(ENDPOINT,new Blob([body],{type:'text/plain'})))return;
      if(window.fetch)fetch(ENDPOINT,{method:'POST',body:body,keepalive:true,mode:'no-cors',credentials:'omit'}).catch(function(){});
    }catch(e){}
  }
  document.addEventListener('click',function(e){
    try{
      var a=e.target&&e.target.closest&&e.target.closest('a');
      if(!a)return;
      var b=label(a);
      if(b)send(JSON.stringify({p:'podcasts',b:b}));
    }catch(err){}
  },true);
})();
