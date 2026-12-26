(() => {
  'use strict';
  const data = window.WEDDING_DATA || {};
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const setText = (id, value) => { const el = document.getElementById(id); if (el && value !== undefined && value !== null) el.textContent = value; };
  const guest = new URLSearchParams(location.search).get('to');
  const groom = data.groom || {}, bride = data.bride || {}, wedding = data.wedding || {};
  const couple = `${groom.first || 'Groom'} & ${bride.first || 'Bride'}`;
  document.title = `${couple} — Wedding Invitation`;
  setText('heroBrideGroom', groom.first); setText('heroBride', bride.first);
  setText('introGroom', groom.first); setText('introBride', bride.first); setText('footerNames', couple);
  setText('heroDate', wedding.displayDate || '');
  const dateObj = new Date(wedding.date || '2026-12-31T00:00:00');
  const weekdayDate = dateObj.toLocaleDateString('en-IN',{weekday:'long',day:'2-digit',month:'long',year:'numeric'});
  setText('introDate', weekdayDate.toUpperCase());
  setText('muhurthamDate', `${weekdayDate} · ${wedding.muhurtham || ''}`);
  setText('venueDate', `${weekdayDate} · ${wedding.muhurtham || ''}`);
  setText('groomFull', groom.full); setText('groomParents', groom.parents); setText('brideFull', bride.full); setText('brideParents', bride.parents);

  const safeMapUrl = value => {
    try { const u = new URL(value || '', location.href); return /^https?:$/.test(u.protocol) ? u.href : '#venue'; }
    catch { return '#venue'; }
  };
  const venueLink = safeMapUrl(wedding.venueUrl);
  const venueButton = $('.venue-map-button');
  if (venueButton) { venueButton.href = venueLink; venueButton.target = '_blank'; venueButton.rel = 'noopener noreferrer'; }
  if (guest && guest !== 'Guest') {
    const welcome = document.createElement('p'); welcome.className='guest-greeting';
    welcome.textContent=`A special invitation for ${guest}`;
    $('.hero-inner')?.insertBefore(welcome, $('.hero-inner .eyebrow'));
  }

  // Keep the invitation locked on the cover until the guest opens it.
  document.body.classList.add('invitation-locked');
  const audio=$('#weddingAudio');
  if(audio && data.musicFile) { audio.src=data.musicFile; audio.load(); }
  const setMusicState = playing => {
    setText('musicLabel', playing ? 'Music on' : 'Music off');
    $('#musicToggle')?.classList.toggle('playing', playing);
  };
  const startMusic = async () => {
    if(!audio || !data.musicFile) return;
    try { await audio.play(); setMusicState(true); }
    catch { setText('musicLabel','Tap for music'); }
  };
  $('#openInvitation')?.addEventListener('click', async () => {
    if (document.body.classList.contains('invitation-open')) return;
    document.body.classList.remove('invitation-locked');
    document.body.classList.add('invitation-open');
    // Open the invitation directly at the next section instead of leaving guests
    // on the cover screen with a large empty hero area.
    const nextPage = document.getElementById('couple');
    if (nextPage) {
      history.replaceState(null, '', '#couple');
      requestAnimationFrame(() => nextPage.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }
    await startMusic();
  });
  window.addEventListener('load', () => setTimeout(() => $('#preloader')?.classList.add('loaded'), 300));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), {threshold:.12});
    $$('.reveal').forEach(el => observer.observe(el));
  } else $$('.reveal').forEach(el => el.classList.add('visible'));

  $$('.desktop-nav a').forEach(a => a.addEventListener('click', () => {
    $$('.desktop-nav a').forEach(x => x.classList.toggle('active', x===a));
    $('#primaryNav')?.classList.remove('mobile-open');
    $('#mobileNavToggle')?.setAttribute('aria-expanded','false');
  }));
  const mobileToggle=$('#mobileNavToggle'), primaryNav=$('#primaryNav');
  mobileToggle?.addEventListener('click',()=>{
    const opened=primaryNav?.classList.toggle('mobile-open') || false;
    mobileToggle.setAttribute('aria-expanded',String(opened));
    mobileToggle.setAttribute('aria-label',opened?'Close navigation':'Open navigation');
    mobileToggle.textContent=opened?'×':'☰';
  });

  // Date-only countdown: no unprovided ceremony time is assumed.
  const target = new Date(`${(wedding.date || '2026-12-31T00:00:00').slice(0,10)}T00:00:00`).getTime();
  function tick(){
    let diff=Math.max(0,target-Date.now());
    const days=Math.floor(diff/86400000); diff%=86400000;
    const hours=Math.floor(diff/3600000); diff%=3600000;
    const mins=Math.floor(diff/60000); const secs=Math.floor((diff%60000)/1000);
    setText('days',String(days).padStart(2,'0')); setText('hours',String(hours).padStart(2,'0'));
    setText('minutes',String(mins).padStart(2,'0')); setText('seconds',String(secs).padStart(2,'0'));
  }
  tick(); setInterval(tick,1000);

  const grid = $('#eventGrid');
  if (grid && Array.isArray(data.events)) {
    grid.innerHTML = data.events.map((e,i)=>{
      const map=safeMapUrl(e.map || wedding.venueUrl);
      const title=String(e.title || 'Wedding celebration');
      const image=String(e.image || '');
      return `<article class="event-card"><div class="event-image"><img src="${image}" alt="${title}" loading="lazy"></div><div class="event-content"><span class="event-number">${e.label || `0${i+1} / CELEBRATION`}</span><h3>${title}</h3><p class="event-date">${e.displayDate || e.date || ''}</p><p class="event-time">${e.time || ''}</p><p class="event-place">${e.venue || ''}</p><a target="_blank" rel="noopener noreferrer" href="${map}">View venue location ↗</a></div></article>`;
    }).join('');
  }
  const galleryGrid = $('.gallery-grid');
  if (galleryGrid && Array.isArray(data.gallery)) {
    galleryGrid.innerHTML = data.gallery.map((src,i)=>`<button class="gallery-item ${i===0?'tall':''}" data-full="${src}" aria-label="Open wedding photograph ${i+1}"><img src="${src}" alt="Wedding memory ${i+1}" loading="lazy"></button>`).join('');
  }
  galleryGrid?.addEventListener('click', e => {
    const item=e.target.closest('.gallery-item'); if(!item)return;
    $('#lightboxImage').src=item.dataset.full; $('#lightbox').classList.add('open'); $('#lightbox').setAttribute('aria-hidden','false');
  });
  const closeLightbox=()=>{ $('#lightbox')?.classList.remove('open'); $('#lightbox')?.setAttribute('aria-hidden','true'); };
  $('#lightboxClose')?.addEventListener('click',closeLightbox);
  $('#lightbox')?.addEventListener('click',e=>{if(e.target.id==='lightbox')closeLightbox();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});

  $('#musicToggle')?.addEventListener('click', async()=>{
    if(!audio)return;
    try { if(audio.paused){ await audio.play(); setMusicState(true); } else { audio.pause(); setMusicState(false); } }
    catch { setText('musicLabel','Music unavailable'); }
  });

  $('#rsvpForm')?.addEventListener('submit',e=>{
    e.preventDefault();
    const form=e.currentTarget;
    if(!form.reportValidity()) return;
    const payload={
      name:$('#guestName').value.trim(), phone:$('#guestPhone').value.trim(),
      attendance:$('input[name="attendance"]:checked')?.value||'',
      guestCount:Number($('#guestCount').value||1), message:$('#guestMessage').value.trim(),
      wedding:couple, submittedAt:new Date().toISOString()
    };
    const phone=String(data.rsvpNotificationPhone || '916302667395').replace(/\D/g,'');
    const message=[
      'Wedding RSVP — Manoj & Niharika',
      `Guest: ${payload.name}`,
      `Mobile: ${payload.phone || 'Not provided'}`,
      `Response: ${payload.attendance}`,
      `Guests: ${payload.guestCount}`,
      `Wishes: ${payload.message || 'None'}`,
      `Submitted: ${new Date(payload.submittedAt).toLocaleString('en-IN')}`
    ].join('\n');
    // Save a local copy as a fallback, then open a pre-filled WhatsApp message.
    try {
      const key='manoj-niharika-wedding-rsvp';
      const list=JSON.parse(localStorage.getItem(key)||'[]');
      list.push(payload); localStorage.setItem(key,JSON.stringify(list));
    } catch { /* WhatsApp hand-off still works if local storage is unavailable. */ }
    if (phone.length >= 10) {
      const waUrl=`https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
      const opened=window.open(waUrl,'_blank');
      if (opened) opened.opener=null;
      if (!opened) setText('formStatus','Your RSVP is ready. Please allow pop-ups or open WhatsApp to send it.');
      else setText('formStatus',`Thank you, ${payload.name}! WhatsApp opened with your RSVP. Tap Send to notify the family.`);
    } else {
      setText('formStatus','Please check the RSVP notification number in config/wedding-data.js.');
    }
    form.reset();
  });

  const inviteUrl=()=>location.href;
  $('#whatsappShare')?.addEventListener('click',()=>{
    const who=guest&&guest!=='Guest'?guest:'Dear family and friends';
    const msg=`${who}, you are warmly invited to the wedding of ${couple} on ${wedding.displayDate||''}. Please join us and bless the couple. Venue: ${venueLink} ${inviteUrl()}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`,'_blank','noopener');
  });
  $('#copyLink')?.addEventListener('click',async()=>{
    try { await navigator.clipboard.writeText(inviteUrl()); setText('copyLink','Link copied ✓'); }
    catch { setText('copyLink','Copy unavailable'); }
  });
  $('#calendarDownload')?.addEventListener('click',()=>{
    const start=new Date(`${(wedding.date||'2026-12-31').slice(0,10)}T00:00:00`);
    const end=new Date(start.getFullYear(),start.getMonth(),start.getDate()+1);
    const dateOnly=d=>`${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`;
    const stamp=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
    const ics=`BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Wedding Invitation//EN\nBEGIN:VEVENT\nUID:${Date.now()}@wedding-invitation\nDTSTAMP:${stamp(new Date())}\nDTSTART;VALUE=DATE:${dateOnly(start)}\nDTEND;VALUE=DATE:${dateOnly(end)}\nSUMMARY:${couple} — Wedding Ceremony\nLOCATION:${venueLink}\nEND:VEVENT\nEND:VCALENDAR`;
    const blob=new Blob([ics],{type:'text/calendar'}); const a=document.createElement('a');
    a.href=URL.createObjectURL(blob); a.download='manoj-niharika-wedding.ics'; a.click(); URL.revokeObjectURL(a.href);
  });

  const petalHost=$('#petals');
  if(petalHost && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    for(let i=0;i<13;i++){
      const p=document.createElement('i'); p.className='petal'; p.style.left=`${Math.random()*100}%`;
      p.style.animationDelay=`${Math.random()*18}s`; p.style.animationDuration=`${16+Math.random()*14}s`;
      petalHost.appendChild(p);
    }
  }
})();
