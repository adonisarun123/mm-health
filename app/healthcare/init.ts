// @ts-nocheck
/**
 * Behaviour for /healthcare: the booking demo, campaign comparison, ward list, proposal message
 * builder and the feature list (areas, search). Plain DOM code, run once after the page mounts.
 */
export function init() {
  var root = document.getElementById("top");
  if (!root || root.dataset.ready) return;
  root.dataset.ready = "1";
(function(){
  var $=function(id){return document.getElementById(id)};
  var calm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Booking demo */
  var days=[].slice.call(document.querySelectorAll('.days button'));
  var times=[].slice.call(document.querySelectorAll('.times button'));
  function choose(list,btn){list.forEach(function(b){b.setAttribute('aria-pressed',b===btn?'true':'false')})}
  days.forEach(function(b){b.addEventListener('click',function(){choose(days,b)})});
  times.forEach(function(b){b.addEventListener('click',function(){choose(times,b)})});
  $('booking-send').addEventListener('click',function(){
    var d=days.filter(function(b){return b.getAttribute('aria-pressed')==='true'})[0];
    var t=times.filter(function(b){return b.getAttribute('aria-pressed')==='true'})[0];
    $('booking-when').textContent=d.getAttribute('data-day')+', '+t.textContent;
    $('booking-form').hidden=true;$('booking-done').hidden=false;$('booking-again').focus();
  });
  $('booking-again').addEventListener('click',function(){
    $('booking-done').hidden=true;$('booking-form').hidden=false;$('booking-send').focus();
  });

  /* Campaign comparison: same two campaigns, judged two ways */
  var views={
    enquiries:{a:{w:'100%',val:'60 enquiries',cost:'₹200',unit:'per enquiry'},b:{w:'66.7%',val:'40 enquiries',cost:'₹300',unit:'per enquiry'},best:'a',
      verdict:'Judged by enquiries, Campaign A looks stronger: 60 enquiries at ₹200 each, against 40 at ₹300. Now judge by bookings.'},
    bookings:{a:{w:'75%',val:'12 bookings',cost:'₹1,000',unit:'per booking'},b:{w:'100%',val:'16 bookings',cost:'₹750',unit:'per booking'},best:'b',
      verdict:'Campaign B brought in fewer enquiries but four more bookings. Each booking cost ₹250 less.'}
  };
  var segs=[].slice.call(document.querySelectorAll('#cmp .seg button')),touched=false;
  function show(name){
    var v=views[name];
    segs.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-view')===name?'true':'false')});
    ['a','b'].forEach(function(k){
      var row=document.querySelector('.cmp-row[data-c="'+k+'"]');
      row.querySelector('.cmp-bar').style.setProperty('--w',v[k].w);
      row.querySelector('.cmp-val').textContent=v[k].val;
      row.querySelector('.cmp-cost b').textContent=v[k].cost;
      row.querySelector('.cmp-cost span').textContent=v[k].unit;
      row.classList.toggle('best',v.best===k);
    });
    $('cmp-verdict').textContent=v.verdict;
  }
  segs.forEach(function(b){b.addEventListener('click',function(){touched=true;show(b.getAttribute('data-view'))})});

  /* Two small scroll moments: the comparison plays once, the clinic-day line draws once */
  if(!calm&&'IntersectionObserver' in window){
    var day=$('day');
    if(day.getBoundingClientRect().top>window.innerHeight){
      day.classList.add('wait');
      setTimeout(function(){day.classList.remove('wait')},9000);
    }
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting)return;io.unobserve(e.target);
      if(e.target===day){day.classList.remove('wait')}
      else if(!touched){show('enquiries');setTimeout(function(){if(!touched)show('bookings')},2600)}
    })},{threshold:.45});
    io.observe(day);io.observe($('cmp'));
  }

  /* Ward board */
  var boxes=[].slice.call(document.querySelectorAll('#ward input'));
  function ward(){
    var left=0;
    boxes.forEach(function(b){b.closest('tr').classList.toggle('done',b.checked);if(!b.checked)left++});
    $('ward-status').textContent=left===0?'All three tasks are done for this handover':left===1?'1 task still due':left+' tasks still due';
    $('ward-foot').classList.toggle('clear',left===0);
  }
  boxes.forEach(function(b){b.addEventListener('change',ward)});ward();

  /* Proposal request: write the message, keep the send links current */
  var form=$('proposal-form');
  function val(id){return $(id).value.trim()}
  function build(){
    var type=(form.querySelector('input[name="ptype"]:checked')||{}).value||'';
    var needs=[].slice.call(form.querySelectorAll('input[type="checkbox"]:checked')).map(function(c){return c.value});
    var lines=['Hello Arun, I’d like a proposal from Monk Mantra for my practice.'];
    if(type)lines.push('Practice type: '+type);
    if(needs.length)lines.push('Need help with: '+needs.join(', '));
    if(val('f-name'))lines.push('Name: '+val('f-name'));
    if(val('f-practice'))lines.push('Practice: '+val('f-practice'));
    if(val('f-website'))lines.push('Website: '+val('f-website'));
    if(val('f-spec'))lines.push('Specialities: '+val('f-spec'));
    if(val('f-loc'))lines.push('Locations: '+val('f-loc'));
    var text=lines.join('\n');
    $('msg').textContent=text;
    $('send-wa').href='https://wa.me/917090124000?text='+encodeURIComponent(text);
    $('send-mail').href='mailto:arun@monkmantra.com,hello@monkmantra.com?subject='+encodeURIComponent('Proposal request'+(val('f-practice')?' from '+val('f-practice'):''))+'&body='+encodeURIComponent(text);
    return text;
  }
  form.addEventListener('input',build);form.addEventListener('change',build);
  form.addEventListener('submit',function(e){e.preventDefault()});
  $('send-copy').addEventListener('click',function(){
    var label=$('send-copy-label'),text=build();
    function say(t){label.textContent=t;setTimeout(function(){label.textContent='Copy message'},2400)}
    try{navigator.clipboard.writeText(text).then(function(){say('Copied')},function(){pick()})}catch(err){pick()}
    function pick(){var r=document.createRange();r.selectNodeContents($('msg'));var s=getSelection();s.removeAllRanges();s.addRange(r);say('Selected. Now copy it')}
  });
  build();
})();
(function(){
  var $=function(id){return document.getElementById(id)};
  var all=function(sel,root){return [].slice.call((root||document).querySelectorAll(sel))};
  /* Feature list: one area at a time, or every match when searching */
  var fx=$('fx'),q=$('feat-q'),rows=all('.fr',fx),panels=all('.fx-panel',fx),rail=all('.fx-rail button',fx);
  var area='01',was=false,small=window.matchMedia&&window.matchMedia('(max-width:640px)').matches;
  rows.forEach(function(r){r._t=r.textContent.toLowerCase()});
  function fold(){if(small)panels.forEach(function(p){all('.fx-group',p).forEach(function(g,i){g.open=i===0})})}
  function draw(){
    var term=q.value.trim().toLowerCase(),searching=!!term,total=0;
    fx.classList.toggle('searching',searching);
    panels.forEach(function(p){
      var n=0,a=p.getAttribute('data-area');
      all('.fx-group',p).forEach(function(g){
        var gn=0;
        all('.fr',g).forEach(function(r){var ok=!searching||r._t.indexOf(term)>-1;r.hidden=!ok;if(ok)gn++});
        g.hidden=!gn;if(searching&&gn)g.open=true;n+=gn;
      });
      p.hidden=searching?!n:a!==area;
      if(searching)total+=n;
      var b=rail.filter(function(x){return x.getAttribute('data-area')===a})[0];
      b.querySelector('.c').textContent=searching?n:b.getAttribute('data-count');
      b.disabled=searching&&!n;
      b.setAttribute('aria-current',!searching&&a===area?'true':'false');
    });
    if(was&&!searching)fold();was=searching;
    $('feat-clear').hidden=!term;
    $('feat-empty').hidden=!(searching&&!total);
    $('feat-status').textContent=searching?(total===1?'1 feature matches':total+' features match')+' “'+q.value.trim()+'”':'';
  }
  q.addEventListener('input',draw);
  $('feat-clear').addEventListener('click',function(){q.value='';draw();q.focus()});
  $('feat-reset').addEventListener('click',function(){q.value='';draw();q.focus()});
  rail.forEach(function(b){b.addEventListener('click',function(){
    var a=b.getAttribute('data-area');
    if(fx.classList.contains('searching')){var p=panels.filter(function(x){return x.getAttribute('data-area')===a})[0];if(p&&!p.hidden)p.scrollIntoView({block:'start'});return}
    area=a;draw();
    var body=$('fx-body'),top=body.getBoundingClientRect().top;
    if(top<70||top>window.innerHeight*.7)body.scrollIntoView({block:'start'});
  })});
  all('[data-jump]',fx).forEach(function(b){b.addEventListener('click',function(){var g=$(b.getAttribute('data-jump'));g.open=true;g.scrollIntoView({block:'start'})})});
  fold();draw();
  /* Section menu on phones and tablets */
  var menu=$('menu');
  all('.menu-panel a').forEach(function(a){a.addEventListener('click',function(){menu.open=false})});
  document.addEventListener('click',function(ev){if(menu.open&&!menu.contains(ev.target))menu.open=false});
  document.addEventListener('keydown',function(ev){if(ev.key==='Escape')menu.open=false});
  /* "Ask for a demo" ticks the demo option in the proposal form */
  all('[data-need]').forEach(function(l){l.addEventListener('click',function(){var el=$(l.getAttribute('data-need'));if(el&&!el.checked){el.checked=true;el.dispatchEvent(new Event('change',{bubbles:true}))}})});
})();
}
