'use strict';
/* ================================================================
   STACKLY BIOTECHNOLOGY — app.js
   All bugs fixed: BUG-001 to BUG-012
================================================================ */

/* ── SPLASH ──────────────────────────────────────────────── */
(function(){
  var splash = document.getElementById('splash');
  if(!splash) return;
  document.body.style.overflow = 'hidden';
  var bar = document.getElementById('splash-bar');
  var start = null, dur = 1000;
  function step(ts){
    if(!start) start = ts;
    var p = Math.min((ts-start)/dur*100, 100);
    if(bar) bar.style.width = p+'%';
    if(p < 100) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
  var tid = setTimeout(hide, 1200);
  setTimeout(function(){
    var s = document.getElementById('splash');
    if(s && s.style.display !== 'none'){ clearTimeout(tid); hide(); }
  }, 1600);
  function hide(){
    splash.style.opacity = '0';
    splash.style.pointerEvents = 'none';
    document.body.style.overflow = '';
    setTimeout(function(){
      splash.style.display = 'none';
      runCounters();
    }, 420);
  }
}());

/* logo handled by unified handler below */

/* ── NAVBAR SCROLL + BUG-001 ACTIVE STATE ───────────────── */
(function(){
  var nav = document.getElementById('navbar');
  if(!nav) return;
  var links = Array.from(document.querySelectorAll('.nav-link'));
  var sections = Array.from(document.querySelectorAll('section[id]'));

  function tick(){
    /* scrolled style */
    nav.classList.toggle('scrolled', window.scrollY > 40);

    /* BUG-001: active nav highlight based on scroll position */
    var scrollY = window.scrollY + 90;
    var current = '';
    sections.forEach(function(sec){
      if(sec.offsetTop <= scrollY) current = sec.id;
    });
    links.forEach(function(l){
      var href = l.getAttribute('href');
      var secId = href ? href.replace('#','') : '';
      l.classList.toggle('active', secId === current);
    });
  }
  window.addEventListener('scroll', tick, {passive:true});
  tick();
}());

/* ── SMOOTH SCROLL ───────────────────────────────────────── */
document.addEventListener('click', function(e){
  var a = e.target.closest('a[href^="#"]');
  if(!a) return;
  var id = a.getAttribute('href').slice(1);
  var target = document.getElementById(id);
  if(!target) return;
  e.preventDefault();
  var top = target.getBoundingClientRect().top + window.scrollY - 70;
  window.scrollTo({top:top, behavior:'smooth'});
  closeMenu();
});

/* ── HAMBURGER ───────────────────────────────────────────── */
/* BUG-010: keyboard accessible hamburger */
(function(){
  var btn  = document.getElementById('hamburger');
  var list = document.getElementById('nav-list');
  if(!btn || !list) return;
  function toggle(open){
    list.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    var spans = btn.querySelectorAll('span');
    if(open){
      spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    } else {
      spans.forEach(function(s){ s.style.transform=''; s.style.opacity=''; });
    }
  }
  btn.addEventListener('click', function(){ toggle(!list.classList.contains('open')); });
  /* BUG-010: close on Escape key */
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && list.classList.contains('open')) toggle(false);
  });
  document.addEventListener('click', function(e){
    if(!btn.contains(e.target) && !list.contains(e.target)) toggle(false);
  });
}());

function closeMenu(){
  var list = document.getElementById('nav-list');
  var btn  = document.getElementById('hamburger');
  if(!list) return;
  list.classList.remove('open');
  if(btn){
    btn.setAttribute('aria-expanded','false');
    btn.querySelectorAll('span').forEach(function(s){ s.style.transform=''; s.style.opacity=''; });
  }
}

/* ── SCROLL-TO-TOP ───────────────────────────────────────── */
(function(){
  var btn = document.getElementById('stbtn');
  if(!btn) return;
  window.addEventListener('scroll', function(){
    btn.classList.toggle('show', window.scrollY > 400);
  }, {passive:true});
  btn.addEventListener('click', function(){
    window.scrollTo({top:0, behavior:'smooth'});
  });
  /* BUG-010: keyboard */
  btn.addEventListener('keydown', function(e){
    if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); window.scrollTo({top:0,behavior:'smooth'}); }
  });
}());

/* ── COUNTER ANIMATION ───────────────────────────────────── */
function runCounters(){
  document.querySelectorAll('.hn').forEach(function(el){
    var t = parseInt(el.getAttribute('data-t'), 10);
    if(isNaN(t)) return;
    var c = 0, step = Math.ceil(t/55);
    var timer = setInterval(function(){
      c = Math.min(c+step, t);
      el.textContent = c.toLocaleString();
      if(c >= t) clearInterval(timer);
    }, 28);
  });
}

/* ── HERO PARTICLES ──────────────────────────────────────── */
(function(){
  var c = document.getElementById('ptc');
  if(!c) return;
  for(var i=0; i<18; i++){
    var d  = document.createElement('div');
    var sz = (Math.random()*3+2).toFixed(1);
    var col= Math.random()>.6 ? '#00c853' : Math.random()>.5 ? '#00bfa5' : '#00e676';
    var dur= (Math.random()*7+4).toFixed(1);
    d.style.cssText =
      'position:absolute;width:'+sz+'px;height:'+sz+'px;'+
      'left:'+(Math.random()*100).toFixed(0)+'%;'+
      'top:' +(Math.random()*100).toFixed(0)+'%;'+
      'border-radius:50%;background:'+col+';'+
      'opacity:'+(Math.random()*.18+.04).toFixed(2)+';'+
      'animation:nfpf '+dur+'s ease-in-out infinite alternate;';
    c.appendChild(d);
  }
}());

/* ── SCROLL REVEAL ───────────────────────────────────────── */
(function(){
  var sel = '.scard,.tmc,.tcard,.bcard,.rcard,.pcard,.cic,.pillar,.rfeat,.kcard,.dbcard,.chcard';
  var els = Array.from(document.querySelectorAll(sel));
  if(!els.length) return;
  var style = document.createElement('style');
  style.textContent = '.rv{opacity:0;transform:translateY(22px);transition:opacity .6s ease,transform .6s ease}.rv.in{opacity:1;transform:translateY(0)}';
  document.head.appendChild(style);
  els.forEach(function(el){ el.classList.add('rv'); });
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){ en.target.classList.add('in'); obs.unobserve(en.target); }
    });
  }, {threshold:0.08});
  els.forEach(function(el){ obs.observe(el); });
}());

/* ── BLOG FILTER & SEARCH ────────────────────────────────── */
(function(){
  var filters = Array.from(document.querySelectorAll('.bf'));
  var cards   = Array.from(document.querySelectorAll('.bcard'));
  var search  = document.getElementById('bq');
  var active  = 'all';
  function apply(){
    var q = search ? search.value.toLowerCase().trim() : '';
    cards.forEach(function(c){
      var mf = active === 'all' || c.getAttribute('data-c') === active;
      var mq = !q || c.textContent.toLowerCase().indexOf(q) !== -1;
      c.style.display = (mf && mq) ? '' : 'none';
    });
  }
  filters.forEach(function(btn){
    btn.addEventListener('click', function(){
      filters.forEach(function(b){ b.classList.remove('active'); });
      btn.classList.add('active');
      active = btn.getAttribute('data-fc');
      apply();
    });
  });
  if(search) search.addEventListener('input', apply);
}());

/* ── CONTACT FORM ────────────────────────────────────────── */
/* BUG-005: Prominent validation */
/* BUG-006: Strict email validation */
/* BUG-007: Disable button on submit */
(function(){
  var form = document.getElementById('cform');
  if(!form) return;

  function isValidEmail(email){
    /* BUG-006: reject abc, test@, gmail etc */
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return re.test(email.trim());
  }

  function setErr(inputId, errId, msg){
    var inp = document.getElementById(inputId);
    var err = document.getElementById(errId);
    if(inp) inp.classList.toggle('err', !!msg);
    if(err) err.textContent = msg || '';
    return !!msg;
  }

  function clearErr(inputId, errId){
    setErr(inputId, errId, '');
  }

  /* Live validation clear on input */
  var fields = [
    {inp:'cf-name',    err:'err-name'},
    {inp:'cf-email',   err:'err-email'},
    {inp:'cf-subject', err:'err-subject'},
    {inp:'cf-msg',     err:'err-msg'},
  ];
  fields.forEach(function(f){
    var el = document.getElementById(f.inp);
    if(el) el.addEventListener('input', function(){ clearErr(f.inp, f.err); });
  });

  form.addEventListener('submit', function(e){
    e.preventDefault();
    var hasErr = false;

    var name    = (document.getElementById('cf-name')    || {}).value || '';
    var email   = (document.getElementById('cf-email')   || {}).value || '';
    var subject = (document.getElementById('cf-subject') || {}).value || '';
    var msg     = (document.getElementById('cf-msg')     || {}).value || '';

    if(!name.trim())            hasErr = setErr('cf-name',    'err-name',    'Please enter your full name.')    || hasErr;
    if(!isValidEmail(email))    hasErr = setErr('cf-email',   'err-email',   'Please enter a valid email address (e.g. name@domain.com).') || hasErr;
    if(!subject)                hasErr = setErr('cf-subject', 'err-subject', 'Please select a subject.')        || hasErr;
    if(!msg.trim())             hasErr = setErr('cf-msg',     'err-msg',     'Please enter your message.')      || hasErr;

    if(hasErr){
      /* BUG-005: scroll to first error */
      var firstErr = form.querySelector('.err');
      if(firstErr) firstErr.scrollIntoView({behavior:'smooth', block:'center'});
      return;
    }

    /* BUG-007: disable button during submit */
    var btn  = document.getElementById('cfbtn');
    var orig = btn.innerHTML;
    btn.disabled  = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    setTimeout(function(){
      btn.disabled  = false;
      btn.innerHTML = orig;
      form.reset();
      fields.forEach(function(f){ clearErr(f.inp, f.err); });
      var success = document.getElementById('form-success');
      if(success){
        success.classList.remove('hidden');
        setTimeout(function(){ success.classList.add('hidden'); }, 5000);
      }
    }, 1800);
  });
}());

/* ── NEWSLETTER ──────────────────────────────────────────── */
(function(){
  var form = document.getElementById('nlf');
  if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var btn  = form.querySelector('button');
    var orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i>';
    btn.style.background = '#009624';
    form.reset();
    setTimeout(function(){ btn.innerHTML=orig; btn.style.background=''; }, 3000);
  });
}());

/* nfpf keyframe injected for particles */
(function(){
  var s = document.createElement('style');
  s.textContent = '@keyframes nfpf{from{transform:translate(0,0);opacity:.1}to{transform:translate(14px,-22px);opacity:.32}}';
  document.head.appendChild(s);
}());

/* ── LOGO CLICK → SPLASH 1s → RELOAD/HOME (all pages) ──── */
(function(){
  function doSplash(afterFn){
    var splash = document.getElementById('splash');
    if(!splash){ afterFn(); return; }
    splash.style.display  = 'flex';
    splash.style.opacity  = '1';
    splash.style.pointerEvents = 'all';
    document.body.style.overflow = 'hidden';
    var bar = document.getElementById('splash-bar');
    if(bar){ bar.style.width='0'; void bar.offsetWidth; }
    var start = null;
    function step(ts){
      if(!start) start=ts;
      var p = Math.min((ts-start)/1000*100,100);
      if(bar) bar.style.width=p+'%';
      if(p<100) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    setTimeout(afterFn, 1200);
  }

  /* Handle all logo elements: nav-logo (index), flogo (footer), auth-logo (other pages) */
  var logoIds = ['nav-logo','flogo','auth-logo'];
  logoIds.forEach(function(id){
    var logo = document.getElementById(id);
    if(!logo) return;
    logo.addEventListener('click', function(e){
      e.preventDefault();
      var isHome = window.location.pathname.indexOf('index.html') !== -1
                || window.location.pathname === '/'
                || window.location.pathname.endsWith('/');
      doSplash(function(){
        if(isHome){
          window.location.reload();
        } else {
          window.location.href = 'index.html';
        }
      });
    });
  });

  /* Go Back button on 404 page */
  var goBack = document.getElementById('go-back-btn');
  if(goBack){
    goBack.addEventListener('click', function(e){
      e.preventDefault();
      if(window.history.length > 1){
        window.history.back();
      } else {
        window.location.href = 'index.html';
      }
    });
  }
}());

/* ── LOGIN PAGE ─────────────────────────────────────────── */
(function(){
  var lr = document.getElementById('lr');
  var lp = document.getElementById('lp');
  var lrole = document.getElementById('lrole');
  if(!lr && !lp) return; /* not login page */

  function setRole(r){
    if(lrole) lrole.value = r;
    if(lr) lr.classList.toggle('active', r==='researcher');
    if(lp) lp.classList.toggle('active', r==='patient');
  }
  if(lr) lr.addEventListener('click', function(){ setRole('researcher'); });
  if(lp) lp.addEventListener('click', function(){ setRole('patient'); });

  /* eye toggle */
  var leye = document.getElementById('leye');
  var lpw  = document.getElementById('lpw');
  if(leye && lpw){
    leye.addEventListener('click', function(){
      var show = lpw.type==='password';
      lpw.type = show ? 'text' : 'password';
      leye.querySelector('i').className = show ? 'fas fa-eye-slash' : 'fas fa-eye';
    });
  }

  /* submit */
  var form = document.getElementById('lform');
  var lerr = document.getElementById('lerr');
  var lbtn = document.getElementById('lbtn');
  if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var email = (document.getElementById('lemail')||{}).value||'';
    var pw    = (document.getElementById('lpw')||{}).value||'';
    if(!email.trim() || !pw){
      if(lerr) lerr.classList.remove('hidden'); return;
    }
    if(lerr) lerr.classList.add('hidden');
    lbtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
    lbtn.disabled  = true;
    setTimeout(function(){
      var role = lrole ? lrole.value : 'researcher';
      sessionStorage.setItem('sl_role',  role);
      sessionStorage.setItem('sl_email', email.trim());
      lbtn.innerHTML = '<i class="fas fa-sign-in-alt"></i>Sign In';
      lbtn.disabled  = false;
      window.location.href = role==='patient' ? 'dashboard-patient.html' : 'dashboard-researcher.html';
    }, 1200);
  });
}());

/* ── SIGNUP PAGE ────────────────────────────────────────── */
(function(){
  var sr = document.getElementById('sr');
  var sp = document.getElementById('sp');
  var srole = document.getElementById('srole');
  if(!sr && !sp) return; /* not signup page */

  function setRole(r){
    if(srole) srole.value = r;
    if(sr) sr.classList.toggle('active', r==='researcher');
    if(sp) sp.classList.toggle('active', r==='patient');
  }
  if(sr) sr.addEventListener('click', function(){ setRole('researcher'); });
  if(sp) sp.addEventListener('click', function(){ setRole('patient'); });

  /* eye toggle */
  var seye = document.getElementById('seye');
  var spw  = document.getElementById('spw');
  if(seye && spw){
    seye.addEventListener('click', function(){
      var show = spw.type==='password';
      spw.type = show ? 'text' : 'password';
      seye.querySelector('i').className = show ? 'fas fa-eye-slash' : 'fas fa-eye';
    });
  }

  /* password strength */
  var pfill = document.getElementById('pwfill');
  var plbl  = document.getElementById('pwlbl');
  if(spw){
    spw.addEventListener('input', function(){
      var v=spw.value, sc=0;
      if(v.length>=8) sc++;
      if(/[A-Z]/.test(v)) sc++;
      if(/[0-9]/.test(v)) sc++;
      if(/[^A-Za-z0-9]/.test(v)) sc++;
      var lv=[
        {w:'0%',  c:'#ef4444',t:'Too weak'},
        {w:'25%', c:'#ef4444',t:'Weak'},
        {w:'50%', c:'#f59e0b',t:'Fair'},
        {w:'75%', c:'#3b82f6',t:'Good'},
        {w:'100%',c:'#00c853',t:'Strong'}
      ][sc];
      if(pfill){ pfill.style.width=lv.w; pfill.style.background=lv.c; }
      if(plbl)  plbl.textContent=lv.t;
    });
  }

  /* submit */
  var form = document.getElementById('sform');
  if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var p1=(document.getElementById('spw') ||{}).value||'';
    var p2=(document.getElementById('scpw')||{}).value||'';
    if(p1!==p2){ alert('Passwords do not match. Please try again.'); return; }
    var btn  = form.querySelector('[type=submit]');
    var orig = btn.innerHTML;
    btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Creating Account...';
    btn.disabled=true;
    setTimeout(function(){
      var role = srole ? srole.value : 'researcher';
      sessionStorage.setItem('sl_role', role);
      btn.innerHTML=orig; btn.disabled=false;
      window.location.href = role==='patient' ? 'dashboard-patient.html' : 'dashboard-researcher.html';
    }, 1300);
  });
}());

/* ── DASHBOARD TAB SWITCHING ─────────────────────────────── */
(function(){
  ['rtabs','ptabs'].forEach(function(tabsId){
    var tabs = document.getElementById(tabsId);
    if(!tabs) return;
    tabs.querySelectorAll('.dbt').forEach(function(tab){
      tab.addEventListener('click', function(e){
        e.preventDefault();
        tabs.querySelectorAll('.dbt').forEach(function(t){ t.classList.remove('active'); });
        tab.classList.add('active');
      });
    });
  });
  /* Logout buttons */
  ['rlo','plo','chlo'].forEach(function(id){
    var btn = document.getElementById(id);
    if(!btn) return;
    btn.addEventListener('click', function(){
      sessionStorage.clear();
      window.location.href = 'index.html';
    });
  });
}());