const {S}=require('./schema');
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nl=s=>e(s).replace(/\n/g,'<br>');
const href=u=>{u=String(u||'').trim();return /^(https?:|mailto:|tel:|\/|#)/i.test(u)?e(u):u?'/'+e(u.replace(/^[\w+.-]*:/,'')):'#'};
const arrow='<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></i>';
const button=(s,c='')=>s.btn?`<a class="btn ${c}" href="${href(s.url)}"><span>${e(s.btn)}</span>${arrow}</a>`:'';
const im=(u,alt='',c='',lazy=1)=>u?`<img class="${c}" src="${e(u)}" alt="${e(alt)}"${lazy?' loading="lazy"':''}>`:`<div class="noimg ${c}"></div>`;
const h=(s,tag='h2')=>s.title?`<${tag}>${nl(s.title)}</${tag}>`:'';
const it=s=>Array.isArray(s.items)?s.items:[];
const pot='<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">';
const R={
 hero_mosaic:s=>`<div class="mosaic"><b class="p1 w"></b><b class="p2 o"></b>${im(s.image1,s.title,'m1',0)}<b class="p3 w"></b><b class="p4 o"></b>${im(s.image2,s.title,'m2',0)}
 <div class="mt">${h(s,'h1')}<div class="mr"><p>${nl(s.text)}</p>${button(s)}</div></div></div><div class="mosaic2">${im(s.image3,s.title,'m3')}<b class="p5 w"></b><b class="p6 o"></b></div>`,
 hero_image:s=>`<div class="himg"><b class="p1 w"></b><b class="p2 o"></b>${im(s.image,s.title,'m1',0)}<div class="mt">${h(s,'h1')}${s.text?`<p>${nl(s.text)}</p>`:''}${button(s)}</div></div>`,
 page_title:s=>`<div class="ptitle"><b></b><div class="col">${h(s,'h1')}</div></div>`,
 text:s=>`<div class="col ${s.width==='large'?'wide':''} ts-${e(s.titleSize||'grand')} ${s.italic?'ital':''}">${h(s)}${s.subtitle?`<h3>${nl(s.subtitle)}</h3>`:''}<div class="rt">${s.body||''}</div>${button(s,'big')}</div>`,
 text_image:s=>`<div class="ti ${s.side==='gauche'?'rev':''}"><div>${h(s)}<div class="rt">${s.body||''}</div>${button(s)}</div>${im(s.image,s.title,'sh-'+e(s.shape||'feuille'))}</div>`,
 projects:s=>`<div class="in right">${h(s)}</div><div class="projs">${it(s).map(x=>`<a class="proj" href="${href(x.url)}"><em></em><strong>${nl(x.title)}</strong><p>${nl(x.text)}</p><span class="btn mini">${arrow}</span></a>`).join('')}</div>`,
 axes:s=>`<div class="in mid">${s.kicker?`<h2 class="kick">${e(s.kicker)}</h2>`:''}${s.title?`<p class="h2">${nl(s.title)}</p>`:''}</div><div class="axes">${it(s).map(x=>`<div class="axe"><b style="background:${/^#[0-9a-f]{3,8}$/i.test(x.color)?x.color:'#EDA53B'}"></b><div><strong>${nl(x.title)}</strong><p>${nl(x.text)}</p></div></div>`).join('')}</div>`,
 stats:s=>`<div class="in right">${h(s)}</div><div class="stats">${im(s.image,s.title,'sbg')}<div class="sgrid">${it(s).map(x=>`<div class="stat"><strong>${nl(x.number)}</strong><p>${nl(x.label)}</p></div>`).join('')}</div>${button(s)}</div>`,
 team:s=>`<div class="in right">${h(s)}</div><div class="team">${it(s).map(x=>`<div class="mem">${im(x.image,x.name)}<strong>${e(x.name)}</strong><p>${nl(x.role)}</p></div>`).join('')}</div>`,
 cta:s=>`<div class="in cta"><div>${h(s)}${s.text?`<p>${nl(s.text)}</p>`:''}</div>${button(s,'large')}</div>`,
 logos:s=>`<div class="in">${h(s)}<div class="logos">${it(s).map(x=>{const g=im(x.image,x.name||'Partenaire');return x.url?`<a href="${href(x.url)}" rel="noopener" target="_blank">${g}</a>`:`<span>${g}</span>`}).join('')}</div></div>`,
 gallery:s=>`<div class="in">${h(s)}<div class="gal"><div class="track">${it(s).map(x=>`<button type="button" class="ph" data-full="${e(x.image)}" aria-label="Agrandir la photo">${im(x.image,x.alt)}</button>`).join('')}</div><button type="button" class="nav prev" aria-label="Précédent">‹</button><button type="button" class="nav next" aria-label="Suivant">›</button></div></div>`,
 images:s=>`<div class="in">${h(s)}<div class="imgs i-${e(s.shape||'rectangle')}">${it(s).map(x=>im(x.image,x.alt)).join('')}</div></div>`,
 features:s=>`<div class="in mid">${h(s)}<div class="feats">${it(s).map(x=>`<div class="feat">${x.image?im(x.image):''}<h3>${nl(x.title)}</h3><p>${nl(x.text)}</p></div>`).join('')}</div></div>`,
 accordion:s=>`<div class="col wide">${h(s)}<div class="acc">${it(s).map((x,i)=>`<details${i?'':' open'}><summary>${e(x.title)}</summary><div class="rt">${x.text||''}</div></details>`).join('')}</div></div>`,
 contact:s=>`<div class="col">${h(s)}${s.text?`<p class="lead">${nl(s.text)}</p>`:''}<form class="form" data-form="contact" data-thanks="${e(s.thanks||'Merci !')}">${pot}
 <label>Prénom *<input name="first" required maxlength="100" autocomplete="given-name"></label><label>Nom *<input name="last" required maxlength="100" autocomplete="family-name"></label>
 <label>Email *<input name="email" type="email" required maxlength="200" autocomplete="email"></label><label>Téléphone<input name="phone" type="tel" maxlength="40" autocomplete="tel"></label>
 <label class="full">L'objet de la prise de contact<select name="object"><option value=""></option>${String(s.objects||'').split('\n').filter(x=>x.trim()).map(x=>`<option>${e(x.trim())}</option>`).join('')}</select></label>
 <label class="full">Lien vers votre profil LinkedIn${s.linkedinReq!==false?' *':''}<input name="linkedin" maxlength="300"${s.linkedinReq!==false?' required':''}></label>
 <label class="full">Message *<textarea name="message" rows="4" required maxlength="5000"></textarea></label><button class="sub">${e(s.btn||'Envoyer')}</button><p class="msg" role="status"></p></form></div>`,
 donate:(s,c)=>!c.cmiOn&&!c.preview?'':`<div class="col">${h(s)}${!c.cmiOn?'<p class="warn">Aperçu seulement : cette section reste masquée tant que le CMI n’est pas activé.</p>':''}<p class="lead">${nl(s.text)}</p><form class="form" method="post" action="/don">${pot}<div class="full amts">${String(s.amounts||'').split(',').map(x=>parseInt(x)).filter(x=>x>0).map((a,i)=>`<label><input type="radio" name="amount" value="${a}"${i?'':' checked'}><span>${a} DH</span></label>`).join('')}<label><input type="radio" name="amount" value="autre"><span>Autre</span></label><input name="other" type="number" min="10" max="1000000" placeholder="Montant en DH"></div>
 <label>Prénom *<input name="first" required maxlength="100"></label><label>Nom *<input name="last" required maxlength="100"></label><label>Email *<input name="email" type="email" required maxlength="200"></label><label>Téléphone<input name="phone" maxlength="40"></label>
 <label class="full chk"><input type="checkbox" required><span>J’accepte les <a href="/conditions-generales-donation">Conditions Générales de Donation</a></span></label><button class="sub"${c.cmiOn?'':' disabled'}>${e(s.btn||'Faire un don')}</button></form></div>`,
 video:s=>{const u=String(s.video||''),y=u.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/),v=u.match(/vimeo\.com\/(\d+)/);return `<div class="in">${h(s)}<div class="vid">${y?`<iframe src="https://www.youtube-nocookie.com/embed/${y[1]}" allowfullscreen loading="lazy" title="Vidéo"></iframe>`:v?`<iframe src="https://player.vimeo.com/video/${v[1]}" allowfullscreen loading="lazy" title="Vidéo"></iframe>`:u?`<video src="${href(u)}" controls preload="metadata"></video>`:''}</div></div>`},
 html:s=>`<div class="in">${s.html||''}</div>`
};
const sections=(list,c)=>list.map((s,i)=>{if(!S[s.type]||(s.hidden&&!c.preview))return '';const b=R[s.type](s,c);return b&&`<section class="s s-${s.type} bg-${e(s.bg||'gris')}${s.hidden?' ishidden':''}"${s.anchor?` id="${e(s.anchor)}"`:''}${c.preview?` data-i="${i}"`:''}>${b}</section>`}).join('\n');
const links=(l,f=x=>x)=>(l||[]).map(x=>f(`<a href="${href(x.url)}"${/^https?:/.test(x.url||'')?' target="_blank" rel="noopener"':''}>${e(x.label)}</a>`)).join('');
function page(p,c){const g=c.site,path='/'+p.slug,url=c.base+path,px=/^\d{5,20}$/.test(c.pixel||'')?c.pixel:'';
return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(p.seo_title||p.title)}</title>
${p.seo_desc?`<meta name="description" content="${e(p.seo_desc)}">`:''}${c.noindex?'<meta name="robots" content="noindex,nofollow">':''}<link rel="canonical" href="${e(url)}"><meta property="og:title" content="${e(p.seo_title||p.title)}"><meta property="og:site_name" content="${e(g.name)}"><meta property="og:type" content="website"><meta property="og:url" content="${e(url)}">${p.seo_desc?`<meta property="og:description" content="${e(p.seo_desc)}">`:''}<meta property="og:image" content="${e(c.base+(p.og||g.logo||''))}">
<link rel="icon" href="${e(g.logo)}"><link rel="stylesheet" href="/assets/site.css?v=${c.v}"></head><body${px&&!c.preview?` data-pixel="${px}"`:''}>
<header><a class="brand" href="/">${im(g.logo,g.name,'',0)}<span>${e(g.name)}</span></a><nav id="nav">${(g.menu||[]).map(x=>`<a href="${href(x.url)}"${x.url===path?' class="on"':''}>${e(x.label)}</a>`).join('')}</nav><a class="btn dark" href="${href(g.ctaUrl)}"><span>${e(g.cta)}</span>${arrow}</a><button class="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav"><i></i></button></header>
<main>${sections(p.sections,c)}</main>
<footer><b class="f1 w"></b><b class="f2 o"></b><div class="ftop"><div class="fb">${im(g.logo,g.name)}<div><strong>${e(g.name)}</strong><a class="btn dark" href="${href(g.footBtnUrl)}"><span>${e(g.footBtn)}</span>${arrow}</a></div></div>
<form class="nl" data-form="newsletter" data-thanks="${e(g.nlThanks)}">${pot}<p>${e(g.nlText)}</p><label>${e(g.nlLabel)} *<input name="email" type="email" required maxlength="200"></label><label class="chk"><input type="checkbox" name="ok" required><span>${e(g.nlCheck)} *</span></label><button class="sub">${e(g.nlBtn)}</button><p class="msg" role="status"></p></form></div>
<div class="fcols"><div><h4>MENU</h4>${links(g.footMenu)}</div><div><h4>SOCIALS</h4>${links(g.socials)}</div><div><h4>CONTACT</h4><a href="mailto:${e(g.email)}">${e(g.email)}</a><a href="tel:${e(String(g.phone||'').replace(/[^+\d]/g,''))}">${e(g.phone)}</a><a href="${href(g.footBtnUrl)}">${e(g.msgLabel)}</a></div><div class="tag"><strong>${e(g.tagTitle)}</strong><p>${nl(g.tagText)}</p></div></div>
<div class="fbot"><div>${links(g.legal)}</div><p>${e(g.copyright)}<br>${e(g.creditText)} <a href="${href(g.creditUrl)}" target="_blank" rel="noopener">${e(g.creditName)}</a></p></div></footer>
<script src="/assets/site.js?v=${c.v}" defer></script></body></html>`}
module.exports={page,e};
