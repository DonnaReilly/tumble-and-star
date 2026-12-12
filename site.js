
(function(){
 var nav=document.querySelector('.nav'),bg=document.querySelector('.burger');
 if(nav&&bg){bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');bg.textContent=o?'✕':'☰'});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰';bg.focus()}});
  nav.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰'})});}
 window.xtoast=function(msg){var t=document.getElementById('xtoast');if(!t){t=document.createElement('div');t.id='xtoast';t.className='xtoast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},2600)};
 window.xvalidate=function(f){var ok=true,first=null;f.querySelectorAll('input,select,textarea').forEach(function(el){
   var old=el.parentNode.querySelector('.xerr');if(old)old.remove();el.removeAttribute('aria-invalid');
   var v=(el.value||'').trim(),msg='';
   if(el.required){if(el.type==='checkbox'){if(!el.checked)msg='Please tick this box to continue.'}else if(!v)msg='Please fill this in.'}
   if(!msg&&v&&el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))msg='That email doesn\'t look right. Try name@example.com.';
   if(!msg&&v&&el.type==='tel'&&!/^[+0-9 ()\-]{7,18}$/.test(v))msg='Enter a phone number with 7 to 15 digits.';
   if(!msg&&v&&el.type==='number'&&el.min!==''&&+v<+el.min)msg='Please enter '+el.min+' or more.';
   if(!msg&&v&&el.type==='date'&&el.min&&v<el.min)msg='Please pick a later date.';
   if(!msg&&v&&el.type==='date'&&el.max&&v>el.max)msg='That date is too far ahead.';
   if(!msg&&el.minLength>0&&v&&v.length<el.minLength)msg='Please write at least '+el.minLength+' characters.';
   if(msg){ok=false;el.setAttribute('aria-invalid','true');var s=document.createElement('span');s.className='xerr';s.setAttribute('role','alert');s.textContent=msg;(el.closest('.fld')||el.parentNode).appendChild(s);if(!first)first=el}});
   if(first)first.focus();return ok};
 document.querySelectorAll('form[data-success]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
   if(f.dataset.custom&&window[f.dataset.custom]&&!window[f.dataset.custom](f))return;
   if(!window.xvalidate(f))return;
   var d=document.createElement('div');d.className='fsuccess';d.setAttribute('role','status');d.tabIndex=-1;
   var msg=f.dataset.success.split('|');d.innerHTML='<b>'+msg[0]+'</b>'+(msg[1]||'');
   var again=document.createElement('button');again.type='button';again.className='btn';again.textContent='Send another';again.onclick=function(){f.reset();d.replaceWith(f);f.querySelectorAll('.fsuccess').forEach(function(x){x.remove()});f.querySelector('input,select,textarea').focus()};
   d.appendChild(again);f.replaceWith(d);d.focus();if(f.dataset.after&&window[f.dataset.after])window[f.dataset.after](f)})});
 window.xfilter=function(opts){var chips=document.querySelectorAll(opts.chips),items=document.querySelectorAll(opts.items),out=opts.count&&document.querySelector(opts.count);
   function run(k){chips.forEach(function(c){c.setAttribute('aria-pressed',c.dataset.f===k)});var n=0;items.forEach(function(it){var cats=(it.dataset.cat||'').split(' ');var show=k==='all'||cats.indexOf(k)>-1;it.classList.toggle('xhide',!show);if(show)n++});if(out)out.textContent=n+' '+(n===1?opts.one:opts.many)+' shown'}
   chips.forEach(function(c){c.addEventListener('click',function(){run(c.dataset.f)})});run('all')};
})();

 window.d2step=function(root,cb){(root||document).querySelectorAll('.stp-c').forEach(function(c){var o=c.querySelector('output'),mn=+o.dataset.min,mx=+o.dataset.max;
   function upd(){var v=+o.textContent;c.querySelector('.qm').disabled=v<=mn;c.querySelector('.qp').disabled=v>=mx}
   c.querySelector('.qp').onclick=function(){var v=+o.textContent;if(v<mx){o.textContent=v+1;upd();cb&&cb()}};
   c.querySelector('.qm').onclick=function(){var v=+o.textContent;if(v>mn){o.textContent=v-1;upd();cb&&cb()}};upd()})};
 window.d2val=function(id){var e=document.getElementById(id);return e?+e.textContent:0};
 window.d2euro=function(n){return '€'+(Math.round(n*100)/100).toFixed(2).replace('.00','')};
 window.d2min=function(){var d=new Date();d.setDate(d.getDate()+1);return d.toISOString().slice(0,10)};
 document.querySelectorAll('input[type=date][data-future]').forEach(function(i){i.min=window.d2min()});
(function(){
 if(document.getElementById('cl-grid'))xfilter({chips:'[data-f]',items:'.cl',count:'#cl-count',one:'class',many:'classes'});
 var C=[{"k": "juggle", "n": "Juggling", "e": "\ud83e\udd39", "d": "Learn to juggle scarves, balls and clubs.", "p": 12, "c": "circus", "a": ["5\u20138", "9\u201312", "13+", "adult"]}, {"k": "trapeze", "n": "Flying trapeze", "e": "\ud83c\udfaa", "d": "Swing, catch and fly with safety lines.", "p": 20, "c": "aerial", "a": ["9\u201312", "13+", "adult"]}, {"k": "silk", "n": "Aerial silks", "e": "\ud83c\udf97\ufe0f", "d": "Climb, wrap and drop gracefully on silks.", "p": 18, "c": "aerial", "a": ["9\u201312", "13+", "adult"]}, {"k": "hoop", "n": "Aerial hoop", "e": "\u2b55", "d": "Spin and pose on a hanging hoop.", "p": 18, "c": "aerial", "a": ["13+", "adult"]}, {"k": "uni", "n": "Unicycle", "e": "\ud83d\udede", "d": "Balance and ride on one wheel.", "p": 14, "c": "circus", "a": ["9\u201312", "13+", "adult"]}, {"k": "clown", "n": "Clown skills", "e": "\ud83e\udd21", "d": "Comedy, mime and making people laugh.", "p": 10, "c": "perform", "a": ["5\u20138", "9\u201312"]}, {"k": "balance", "n": "Tightrope & balance", "e": "\ud83e\udea2", "d": "Balance on a low wire and wobble boards.", "p": 12, "c": "circus", "a": ["5\u20138", "9\u201312", "13+"]}, {"k": "acrobat", "n": "Acrobatics", "e": "\ud83e\udd38", "d": "Rolls, balances and partner tricks.", "p": 12, "c": "circus", "a": ["5\u20138", "9\u201312", "13+", "adult"]}, {"k": "stilts", "n": "Stilt walking", "e": "\ud83e\udd92", "d": "Walk tall on colourful stilts.", "p": 14, "c": "perform", "a": ["9\u201312", "13+", "adult"]}];
 var out=document.getElementById('f-out');
 if(out){function find(){var age=document.querySelector('[name=age]:checked').value,kind=document.querySelector('[name=kind]:checked').value,lvl=document.querySelector('[name=level]:checked').value;
   var m=C.filter(function(c){return c.a.indexOf(age)>-1&&(kind==='any'||c.c===kind)});
   var h='';if(!m.length){h='<p style="margin-top:10px">No exact match, but our team can help. Try “Any skill”.</p>'}
   m.forEach(function(c){h+='<article><h3>'+c.e+' '+c.n+'</h3><p>'+c.d+'</p><p style="margin-top:6px"><span class="pill">€'+c.p+' per class</span></p></article>'});
   var tip={beginner:'🌱 Beginners start with the basics and lots of games.',some:'⭐ You’ve got a head start, we’ll build on what you know.',advanced:'🏆 Ask about our advanced and performance squads.'}[lvl];
   out.innerHTML='<div class="fres">'+(m.length?'<p>'+m.length+' matching class'+(m.length===1?'':'es')+'</p>':'')+h+'</div><p style="margin-top:12px;font-weight:700">'+tip+'</p><p style="margin-top:14px"><a class="btn" href="#taster">Book a free taster</a></p>'}
  document.querySelectorAll('[name=age],[name=kind],[name=level]').forEach(function(i){i.addEventListener('change',find)});find()}
 var tabs=document.querySelectorAll('.dtab');
 if(tabs.length){function day(d){tabs.forEach(function(t){t.setAttribute('aria-pressed',t.dataset.d===d)});var n=0;document.querySelectorAll('.trow').forEach(function(r){var s=r.dataset.day===d;r.classList.toggle('xhide',!s);if(s)n++});document.getElementById('tt-count').textContent=n+(n===1?' class on ':' classes on ')+d}
  tabs.forEach(function(t){t.onclick=function(){day(t.dataset.d)}});var dd=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date().getDay()];day(dd==='Sun'?'Sat':dd)}
 var ptl=document.getElementById('pt-lines');
 if(ptl){d2step(document,price);
  function price(){var pk=document.querySelector('[name=pack]:checked').value,kids=d2val('p-kids');var pp={mini:12,big:16,star:22}[pk],nm={mini:'Mini circus',big:'Big top bash',star:'Star performer'}[pk];
   var t=pp*kids,h='<li><span>'+kids+' children × '+nm+' (€'+pp+')</span><b>'+d2euro(t)+'</b></li>';
   document.querySelectorAll('[name=extra]:checked').forEach(function(x){var p=+x.value*(x.dataset.per==='1'?kids:1);t+=p;h+='<li><span>'+x.dataset.n+(x.dataset.per==='1'?' × '+kids:'')+'</span><b>'+d2euro(p)+'</b></li>'});
   var disc=0;if(kids>=20){disc=t*0.1;t-=disc;h+='<li><span>Big party discount (20+ children, 10%)</span><b>−'+d2euro(disc)+'</b></li>'}
   ptl.innerHTML=h;document.getElementById('pt-total').textContent=d2euro(t);
   document.getElementById('pt-note').textContent=disc?'🎉 Big party discount applied!':'Parties from 6 to 30 children. 20 or more get 10% off.'}
  document.querySelectorAll('[name=pack],[name=extra]').forEach(function(i){i.addEventListener('change',price)});price()}
})();