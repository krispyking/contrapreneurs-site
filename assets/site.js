(function(){
  // Mobile nav
  var btn=document.querySelector('.nav-toggle');
  var nav=document.getElementById('site-nav');
  if(btn&&nav){
    btn.addEventListener('click',function(){
      var open=nav.classList.toggle('open');
      btn.setAttribute('aria-expanded',open?'true':'false');
    });
    nav.addEventListener('click',function(e){
      if(e.target.tagName==='A'){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}
    });
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.focus();}
    });
  }
  // Footer year
  document.querySelectorAll('[data-year]').forEach(function(el){el.textContent=String(new Date().getFullYear());});
  // MTP intake form: builds a mailto draft (no backend, no stored data)
  var form=document.getElementById('mtp-form');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      if(!form.reportValidity())return;
      var fd=new FormData(form);
      var lines=[];
      lines.push('Name: '+(fd.get('name')||''));
      lines.push('Email: '+(fd.get('email')||''));
      lines.push('');
      for(var i=1;i<=5;i++){
        var v=fd.get('q'+i);
        if(v&&String(v).trim()){lines.push('Q'+i+': '+String(v).trim());lines.push('');}
      }
      var helped=fd.get('helped');
      if(helped&&String(helped).trim()){lines.push('What I would like to change: '+String(helped).trim());lines.push('');}
      if(fd.get('newsletter')){lines.push('Please add me to the launch list.');}
      var subject='My MTP discovery — '+(fd.get('name')||'Contrapreneurs');
      var href='mailto:contrapreneurs@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(lines.join('\n'));
      window.location.href=href;
      var msg=document.getElementById('form-status');
      if(msg){msg.textContent='Your email app should open with your answers. If it does not, email contrapreneurs@gmail.com directly.';msg.hidden=false;}
    });
  }
})();
