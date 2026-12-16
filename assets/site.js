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
  // MTP intake form: builds a mailto draft (no backend; answers may be saved locally)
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
      var statement=fd.get('statement');
      if(statement&&String(statement).trim()){lines.push('My Purpose Statement: '+String(statement).trim());lines.push('');}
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

  // MTP wizard (progressive enhancement; no JS = all questions visible)
  var wizard=form?form.querySelector('.wizard'):null;
  if(wizard){
    var steps=Array.prototype.slice.call(wizard.querySelectorAll('.wizard-step'));
    var backBtn=wizard.querySelector('[data-wizard-back]');
    var nextBtn=wizard.querySelector('[data-wizard-next]');
    var submitBtn=wizard.querySelector('[data-wizard-submit]');
    var stepLabel=wizard.querySelector('.wizard-step-label');
    var bar=wizard.querySelector('.wizard-progress-bar');
    var summary=wizard.querySelector('[data-summary]');
    var summaryList=wizard.querySelector('[data-summary-list]');
    var statementInput=document.getElementById('statement');
    var copyBtn=wizard.querySelector('[data-copy]');
    var copyStatus=wizard.querySelector('[data-copy-status]');
    var note=wizard.querySelector('[data-wizard-submit-note]');
    var labels=[
      'What breaks your heart about the world',
      'What I would still do if money were solved',
      'What I loved doing before anyone paid me',
      'Who would be worse off without this work',
      'Does the long horizon excite or exhaust me'
    ];
    function qval(n){var el=form.querySelector('[name="q'+n+'"]');return el?String(el.value||'').trim():'';}
    function currentIdx(){for(var i=0;i<steps.length;i++){if(steps[i].classList.contains('is-active'))return i;}return 0;}
    function clean(s){return String(s||'').replace(/[.,;:\s]+$/,'').trim();}
    function renderSummary(){
      if(!summaryList)return;
      summaryList.innerHTML='';
      for(var i=1;i<=5;i++){
        var li=document.createElement('li');
        var strong=document.createElement('strong');
        strong.textContent='Q'+i+' — '+labels[i-1];
        li.appendChild(strong);
        li.appendChild(document.createTextNode(qval(i)||'—'));
        summaryList.appendChild(li);
      }
      if(statementInput&&!statementInput.dataset.touched){
        var q1=clean(qval(1)),q3=clean(qval(3)),q4=clean(qval(4));
        if(q1||q3||q4){
          statementInput.value='My Massive Transformative Purpose: '+(q3||'[what you love doing]')+' — for '+(q4||'[who benefits]')+'. Start with '+(q1||'[the problem you care about]')+'.';
        }
      }
    }
    function show(n,focus){
      var idx=Math.max(0,Math.min(steps.length-1,n));
      steps.forEach(function(s,i){s.classList.toggle('is-active',i===idx);});
      if(stepLabel){stepLabel.textContent=idx<5?('Question '+(idx+1)+' of 5'):'Your details';}
      if(bar){bar.style.width=((idx+1)/steps.length*100)+'%';}
      if(backBtn){backBtn.hidden=idx===0;}
      if(nextBtn){nextBtn.hidden=idx===steps.length-1;}
      if(submitBtn){submitBtn.hidden=idx!==steps.length-1;}
      if(summary){summary.hidden=idx!==steps.length-1;}
      if(note){note.hidden=idx!==steps.length-1;}
      if(idx===steps.length-1){renderSummary();}
      if(focus){
        var active=steps[idx];
        var focusEl=active.querySelector('textarea,input,button');
        if(focusEl){try{focusEl.focus({preventScroll:true});}catch(e){focusEl.focus();}}
      }
    }
    if(backBtn){backBtn.addEventListener('click',function(){show(currentIdx()-1,true);});}
    if(nextBtn){nextBtn.addEventListener('click',function(){show(currentIdx()+1,true);});}
    if(statementInput){statementInput.addEventListener('input',function(){statementInput.dataset.touched='1';});}
    if(copyBtn){
      copyBtn.addEventListener('click',function(){
        var text='My MTP discovery\n\n';
        for(var i=1;i<=5;i++){
          text+='Q'+i+' — '+labels[i-1]+':\n'+(qval(i)||'—')+'\n\n';
        }
        if(statementInput&&statementInput.value.trim()){text+='My Purpose Statement:\n'+statementInput.value.trim()+'\n';}
        if(navigator.clipboard&&navigator.clipboard.writeText){
          navigator.clipboard.writeText(text).then(function(){if(copyStatus){copyStatus.textContent='Copied.';}},function(){if(copyStatus){copyStatus.textContent='Copy failed — select the text instead.';}});
        }else if(copyStatus){copyStatus.textContent='Copy not supported — select the text instead.';}
      });
    }
    // Local-only persistence: save the five answers, purpose statement, helped note and launch-list preference.
    var STORAGE_KEY='contrapreneurs.mtp.v1';
    var clearBtn=wizard.querySelector('[data-clear-saved]');
    function saveAnswers(){
      try{
        var data={};
        for(var i=1;i<=5;i++){var el=form.querySelector('[name="q'+i+'"]');data['q'+i]=el?el.value:'';}
        var st=form.querySelector('[name="statement"]');data.statement=st?st.value:'';
        var hp=form.querySelector('[name="helped"]');data.helped=hp?hp.value:'';
        var nl=form.querySelector('[name="newsletter"]');data.newsletter=nl?nl.checked:true;
        window.localStorage.setItem(STORAGE_KEY,JSON.stringify(data));
      }catch(e){}
    }
    function restoreAnswers(){
      try{
        var raw=window.localStorage.getItem(STORAGE_KEY);
        if(!raw)return;
        var data=JSON.parse(raw);
        for(var i=1;i<=5;i++){var el=form.querySelector('[name="q'+i+'"]');if(el&&typeof data['q'+i]==='string'){el.value=data['q'+i];}}
        if(statementInput&&typeof data.statement==='string'&&data.statement){statementInput.value=data.statement;statementInput.dataset.touched='1';}
        var hp=form.querySelector('[name="helped"]');if(hp&&typeof data.helped==='string'){hp.value=data.helped;}
        var nl=form.querySelector('[name="newsletter"]');if(nl&&typeof data.newsletter==='boolean'){nl.checked=data.newsletter;}
      }catch(e){}
    }
    form.addEventListener('input',saveAnswers);
    form.addEventListener('change',saveAnswers);
    if(clearBtn){
      clearBtn.addEventListener('click',function(){
        try{window.localStorage.removeItem(STORAGE_KEY);}catch(e){}
        form.reset();
        if(statementInput){statementInput.dataset.touched='';}
        var msg=document.getElementById('form-status');if(msg){msg.hidden=true;}
        show(0,false);
      });
    }
    restoreAnswers();
    show(0,false);
  }
})();
