/* 2:47 Lab "Sunday email" signup (Dec 13 2026). Any <form data-signup="where"> with an email field posts to
   the Formspree form in config.js (subject "EMAIL SIGNUP: …"). Nothing is emailed to the runner automatically. */
(function(){[].forEach.call(document.querySelectorAll('form[data-signup]'),function(f){f.addEventListener('submit',function(e){e.preventDefault();
 var em=(f.querySelector('[type=email]')||{}).value||'',msg=f.querySelector('.sgm'),btn=f.querySelector('button');if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){if(msg)msg.textContent='Please check your email address.';return}
 var body={_subject:'EMAIL SIGNUP: '+em+' · '+f.dataset.signup,source:'email-signup',email:em,where:f.dataset.signup,_replyto:em};
 var lang=document.documentElement.lang||'en';body.language=lang;if(window.TWO47_CODE)body['Partner code']=window.TWO47_CODE;
 if(btn)btn.disabled=true;var F=window.TWO47_FORM_URL;
 if(!F){if(msg)msg.textContent='Signup is not open yet.';return}
 fetch(F,{method:'POST',headers:{'Accept':'application/json','Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){
  if(r.ok){f.innerHTML='<p class="sgok">You’re in. The first Sunday email is on its way soon. Unsubscribe anytime with one reply.</p>';try{localStorage.setItem('two47-email','1')}catch(x){}}
  else{if(btn)btn.disabled=false;if(msg)msg.textContent='That didn’t go through. Try again, or DM @two47lab.'}}).catch(function(){if(btn)btn.disabled=false;if(msg)msg.textContent='No connection. Try again in a moment.'})})})})();
