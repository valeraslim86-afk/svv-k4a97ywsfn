/* Общие функции лендингов: видео по прокрутке, формы, модалка, квиз, калькулятор, таймер */
(function(){
// Видео: само запускается без звука, когда видно на экране; бегунок перемотки; по кругу; пауза вне экрана
var vids=document.querySelectorAll('video[data-auto]');
vids.forEach(function(v){v.muted=true;v.loop=true;v.playsInline=true;v.controls=true;v.preload='metadata';});
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){
  var v=e.target;
  if(e.isIntersecting&&e.intersectionRatio>=.45){var p=v.play();if(p&&p.catch)p.catch(function(){});}
  else v.pause();
 });},{threshold:[0,.45,1]});
 vids.forEach(function(v){io.observe(v)});
}
// Модалка заявки
var modal=document.getElementById('modal');
document.querySelectorAll('[data-open]').forEach(function(b){b.addEventListener('click',function(e){
 e.preventDefault();if(!modal)return;var t=b.getAttribute('data-open');
 var h=modal.querySelector('h3');if(h&&t)h.textContent=t;modal.classList.add('on');});});
if(modal){modal.addEventListener('click',function(e){if(e.target===modal||e.target.classList.contains('x'))modal.classList.remove('on');});}
// Формы-заглушки: показать «спасибо»
document.querySelectorAll('form.form').forEach(function(f){f.addEventListener('submit',function(e){
 e.preventDefault();var ok=f.parentNode.querySelector('.ok');f.style.display='none';if(ok)ok.style.display='block';});});
// Таймер до даты
document.querySelectorAll('[data-deadline]').forEach(function(el){
 var end=new Date(el.getAttribute('data-deadline')).getTime();
 function tick(){var d=Math.max(0,end-Date.now());
  var dd=Math.floor(d/864e5),hh=Math.floor(d%864e5/36e5),mm=Math.floor(d%36e5/6e4),ss=Math.floor(d%6e4/1e3);
  el.innerHTML='<div><b>'+dd+'</b><span>дней</span></div><div><b>'+hh+'</b><span>часов</span></div><div><b>'+mm+'</b><span>минут</span></div><div><b>'+ss+'</b><span>секунд</span></div>';}
 tick();setInterval(tick,1000);});
// Выбор камня
document.querySelectorAll('[data-stone]').forEach(function(c){c.addEventListener('click',function(){
 document.querySelectorAll('[data-stone]').forEach(function(x){x.classList.toggle('on',x===c)});
 var img=document.getElementById('stoneImg');if(img)img.src=c.getAttribute('data-stone');});});
// Сегменты калькулятора
document.querySelectorAll('.seg').forEach(function(s){s.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){
 s.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});s.dispatchEvent(new Event('change'));});});});
window.fmt=function(n){return Math.round(n).toLocaleString('ru-RU')};
})();

/* Квиз: шаги с вариантами, итог - вилка цены и форма */
function initQuiz(root,steps,calc){
 var i=0,ans={};var box=root.querySelector('.qbody'),bar=root.querySelector('.bar i'),num=root.querySelector('.qnum');
 var back=root.querySelector('.qback'),next=root.querySelector('.qnext'),res=root.querySelector('.qres');
 function draw(){
  var s=steps[i];bar.style.width=(i/steps.length*100)+'%';num.textContent='Вопрос '+(i+1)+' из '+steps.length;
  var h='<h3>'+s.q+'</h3><div class="opts">';
  s.o.forEach(function(o,k){var on=ans[s.k]===k?' on':'';h+='<button type="button" class="opt'+on+'" data-k="'+k+'">'+(o.img?'<img src="'+o.img+'" alt="">':'')+'<span>'+o.t+'</span></button>';});
  box.innerHTML=h+'</div>';back.style.visibility=i?'visible':'hidden';next.disabled=ans[s.k]===undefined;
  box.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){ans[s.k]=+b.dataset.k;draw();setTimeout(go,250);};});
 }
 function go(){if(ans[steps[i].k]===undefined)return;if(i<steps.length-1){i++;draw();}else finish();}
 function finish(){bar.style.width='100%';box.style.display='none';root.querySelector('.qnav').style.display='none';num.textContent='Готово';
  res.style.display='block';var r=calc(ans,steps);res.querySelector('.sum').textContent=r.sum;res.querySelector('.det').innerHTML=r.det;}
 next.onclick=go;back.onclick=function(){if(i>0){i--;draw();}};draw();
}
