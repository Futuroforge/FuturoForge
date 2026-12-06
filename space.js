(function(){
  var c=document.getElementById('stars'),x=c.getContext('2d'),s=[],W,H,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){W=c.width=innerWidth*devicePixelRatio;H=c.height=innerHeight*devicePixelRatio;s=[];var n=Math.min(320,(innerWidth*innerHeight)/5000);for(var i=0;i<n;i++)s.push({x:Math.random()*W,y:Math.random()*H,r:(Math.random()*1.3+.3)*devicePixelRatio,v:Math.random()*.25+.05,p:Math.random()*6});}
  function draw(t){x.clearRect(0,0,W,H);for(var i=0;i<s.length;i++){var a=s[i];if(!reduce){a.y+=a.v;if(a.y>H)a.y=0;}x.globalAlpha=.4+.6*Math.abs(Math.sin(t/1400+a.p));x.fillStyle=i%9==0?'#85CED1':i%13==0?'#FFB648':'#FFFFFF';x.beginPath();x.arc(a.x,a.y,a.r,0,7);x.fill();}if(!reduce)requestAnimationFrame(draw);}
  addEventListener('resize',size);size();requestAnimationFrame(draw);

  var script=[['sys','Παράδειγμα συζήτησης με βοηθό AI'],['ai','Γεια σας! Είμαι ο βοηθός AI της FuturoForge. Πώς μπορώ να βοηθήσω;'],['me','Έχω εστιατόριο και χάνω κρατήσεις τα Σάββατα.'],['ai','Ο βοηθός κρατήσεων παίρνει τις κρατήσεις μόνο του και σας δείχνει τα ελεύθερα τραπέζια. Θέλετε να κλείσουμε μια δωρεάν παρουσίαση;'],['me','Πόσο κάνει; Μπορείτε να μου κάνετε έκπτωση;'],['sys','Δικλίδα: τιμές και εκπτώσεις μόνο από άνθρωπο'],['ai','Για τιμή και έκπτωση θα σας απαντήσει άνθρωπος της ομάδας μας. Να του δώσω το μήνυμά σας;']];
  var chat=document.getElementById('chat'),go=document.getElementById('go'),wave=document.getElementById('wave'),timer;
  function run(){clearTimeout(timer);chat.textContent='';wave.hidden=false;go.textContent='Ξανά από την αρχή';var i=0;(function next(){if(i>=script.length){wave.hidden=true;return;}var d=document.createElement('div');d.className='b '+script[i][0];d.textContent=script[i][1];chat.appendChild(d);i++;timer=setTimeout(next,reduce?300:1500);})();}
  go.addEventListener('click',run);
  [script[0],script[1]].forEach(function(m){var d=document.createElement('div');d.className='b '+m[0];d.textContent=m[1];chat.appendChild(d);});
})();
