(function(){
  var c=document.getElementById('stars'),x=c.getContext('2d'),s=[],W,H,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){W=c.width=innerWidth*devicePixelRatio;H=c.height=innerHeight*devicePixelRatio;s=[];var n=Math.min(320,(innerWidth*innerHeight)/5000);for(var i=0;i<n;i++)s.push({x:Math.random()*W,y:Math.random()*H,r:(Math.random()*1.3+.3)*devicePixelRatio,v:Math.random()*.25+.05,p:Math.random()*6});}
  function draw(t){x.clearRect(0,0,W,H);for(var i=0;i<s.length;i++){var a=s[i];if(!reduce){a.y+=a.v;if(a.y>H)a.y=0;}x.globalAlpha=.4+.6*Math.abs(Math.sin(t/1400+a.p));x.fillStyle=i%9==0?'#85CED1':i%13==0?'#FFB648':'#FFFFFF';x.beginPath();x.arc(a.x,a.y,a.r,0,7);x.fill();}if(!reduce)requestAnimationFrame(draw);}
  addEventListener('resize',size);size();requestAnimationFrame(draw);

})();
