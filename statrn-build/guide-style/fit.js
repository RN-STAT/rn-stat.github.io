<script>
window.fitAll=function(){
 function shrink(root,f){root.querySelectorAll('*').forEach(function(e){var s=parseFloat(getComputedStyle(e).fontSize);e.dataset.fs=e.dataset.fs||s;});root.querySelectorAll('*').forEach(function(e){e.style.fontSize=(parseFloat(e.dataset.fs)*f)+'px'})}
 document.querySelectorAll('.pg').forEach(function(pg){
  var f=pg.querySelector('.foot'); if(!f) return;
  var g=pg.querySelector('.grid');
  function over(){
    if(g && g.scrollHeight>g.clientHeight+1) return true;
    var m=0;[].slice.call(pg.children).forEach(function(k){if(k!==f&&getComputedStyle(k).position!=='absolute')m=Math.max(m,k.getBoundingClientRect().bottom)});
    return m>f.getBoundingClientRect().top-6;
  }
  /* crowded topic page: tighten the spacing first, so the text can stay full size */
  if(pg.classList.contains('d')){ if(over()) pg.classList.add('t1'); if(over()) pg.classList.add('t2'); }
  var k=1; while(over()&&k>0.72){k-=0.02;[].slice.call(pg.children).forEach(function(c){if(c!==f)shrink(c,k)})}
  pg.dataset.fit=(pg.classList.contains('t2')?'t2 ':pg.classList.contains('t1')?'t1 ':'')+k.toFixed(2);
 });
};
</script>
