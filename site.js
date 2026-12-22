{
  // Mobile menu
  const menu=document.getElementById('menu'),nav=document.getElementById('nav');
  if(menu&&nav){
    const set=on=>{nav.classList.toggle('on',on);menu.setAttribute('aria-expanded',on);menu.textContent=on?'✕':'☰'};
    menu.addEventListener('click',()=>set(!nav.classList.contains('on')));
    nav.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
  }

  // Social links (edit here once, used on every page)
  const SOC={
    linkedin:['LinkedIn','Professional','https://www.linkedin.com/in/sakila-sb1129/'],
    github:['GitHub','Code & ML','https://github.com/sakilaapokharel'],
    dribbble:['Dribbble','Design shots','https://dribbble.com/sakila_creates'],
    medium:['Medium','Writing','https://medium.com/@sakila.work'],
    igc:['Instagram','@sakila.creates','https://www.instagram.com/sakila.creates/'],
    igp:['Instagram','@sakilaapokharel','https://www.instagram.com/sakilaapokharel/']
  };
  const soc=document.getElementById('soc');
  if(soc){
    const keys=(soc.dataset.show||'linkedin github dribbble medium igc igp').split(' ');
    soc.innerHTML=keys.map(k=>{const[n,s,u]=SOC[k];return `<a href="${u}" target="_blank" rel="noopener"><span>${n}<small>${s}</small></span><span aria-hidden="true">↗</span></a>`}).join('');
  }

  // Medium articles
  const POSTS=[
    ['Dec 2024','My first time teaching UX design: a 4-day journey with bright young minds','design'],
    ['Aug 2024','A perfect chatbot for improving employee experience: UX case study','design ai'],
    ['Jul 2024','Is the traditional design process enough to meet modern demands?','design'],
    ['May 2024','Crafting the perfect vertical rhythm: mastering line heights in design','design'],
    ['Apr 2024','Designing a human-centered AI product in an era of privacy concerns','design ai']
  ];
  const posts=document.getElementById('posts');
  if(posts){
    const f=posts.dataset.topic;
    posts.innerHTML=POSTS.filter(p=>!f||p[2].includes(f)).map(([d,t])=>`<li><a href="https://medium.com/@sakila.work" target="_blank" rel="noopener"><time>${d}</time><h3>${t}</h3><span aria-hidden="true">↗</span></a></li>`).join('');
  }

  const yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();

  // Figma-style cursor: mouse/trackpad only; "Welcome!" tag on the home page's first screen
  if(matchMedia('(pointer:fine)').matches){
    const c=document.createElement('div');c.id='cur';c.setAttribute('aria-hidden','true');
    c.innerHTML='<svg viewBox="0 0 22 26"><path d="M2 2v19l5.2-5 3.6 8.3 3.4-1.5-3.6-8.1H18z" fill="#f35330" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><span>Welcome!</span>';
    document.body.append(c);document.documentElement.classList.add('cur');
    const welcome=document.body.hasAttribute('data-welcome'),tag=c.querySelector('span');
    let over=null;
    const label=()=>{
      if(over){tag.textContent=over;c.classList.remove('bare')}
      else{tag.textContent='Welcome!';c.classList.toggle('bare',!welcome||scrollY>innerHeight*.5)}
    };
    label();addEventListener('scroll',label,{passive:true});
    addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse')return;
      c.style.transform=`translate(${e.clientX-2}px,${e.clientY-2}px)`;c.classList.add('on');
      const h=e.target.closest?.('[data-cur]'),n=h?h.dataset.cur:null;
      if(n!==over){over=n;label()}
    },{passive:true});
    document.addEventListener('pointerleave',()=>c.classList.remove('on'));
  }
}
