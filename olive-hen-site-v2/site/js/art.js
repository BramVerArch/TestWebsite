/* Drawn illustrations: chickens and eggs as inline SVG.
   Eggs: the centre point (30,44 in the egg's own 60×76 box) is always plain base colour,
   so automated screen checks can sample it. */
(function(){
  let uid = 0;
  function rng(seed){ let a = seed>>>0; return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}; }
  function hashStr(s){ let h=2166136261; for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);} return h>>>0; }

  const EGG_PATH = "M30 2 C46 2 58 30 58 48 C58 64 46 74 30 74 C14 74 2 64 2 48 C2 30 14 2 30 2Z";
  function eggSVG(hex, speckle=0, seed="egg", opts={}){
    const r = rng(hashStr(seed));
    let spots = "";
    const n = Math.round(speckle*14);
    for(let i=0;i<n;i++){
      let x,y,tries=0;
      do{ x=8+r()*44; y=10+r()*60; tries++; }
      while(((x-30)**2+(y-44)**2<144 || ((x-30)/26)**2+((y-42)/32)**2>1) && tries<30);
      const rad = 0.8+r()*2.2;
      spots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(1)}" fill="#4E2614" opacity="${(0.45+r()*0.45).toFixed(2)}"/>`;
    }
    const label = opts.label ? ` role="img" aria-label="${opts.label}"` : ` aria-hidden="true"`;
    const tid = opts.testid ? ` data-testid="${opts.testid}"` : "";
    return `<svg viewBox="0 0 60 76" xmlns="http://www.w3.org/2000/svg"${label}${tid} data-egg-color="${hex}">`+
      `<path d="${EGG_PATH}" fill="${hex}" stroke="rgba(60,40,20,.25)" stroke-width="1"/>`+
      spots+
      `<ellipse cx="19" cy="22" rx="6" ry="9" fill="#fff" opacity=".22" transform="rotate(-20 19 22)"/></svg>`;
  }

  function comb(type, rooster){
    const s = rooster?1.35:1;
    const c = "#C8322B";
    const T = (x,y)=>`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`;
    switch(type){
      case "pea": return `<g transform="${T(62,40)}"><circle cx="56" cy="40" r="3.2" fill="${c}"/><circle cx="62" cy="38.5" r="3.6" fill="${c}"/><circle cx="68" cy="40" r="3.2" fill="${c}"/></g>`;
      case "rose": return `<path transform="${T(62,40)}" d="M52 42 Q62 32 74 38 L80 36 L74 42 Z" fill="${c}"/>`;
      case "carnation": return `<g transform="${T(62,40)}"><path d="M50 42 L52 32 L56 38 L59 29 L62 37 L66 29 L68 38 L72 33 L73 42 Z" fill="${c}"/><path d="M73 40 L80 35 L76 41 L82 41 L74 44 Z" fill="${c}"/></g>`;
      default: return `<path transform="${T(62,40)}" d="M49 43 L51 33 L55 39 L58 30 L62 38 L66 30 L69 38 L73 32 L74 43 Z" fill="${c}"/>`;
    }
  }

  function chickenSVG(art, sex="hen", opts={}){
    const R = sex==="rooster";
    const id = "c"+(++uid);
    const fl = art.fluffy?6:0;
    const breast = R && (art.pattern==="partridge") ? "#1A1A1A" : art.breast;
    let tail = "";
    if(!art.rumpless){
      tail += `<path d="M140 100 L172 42 Q186 52 188 74 L156 116 Z" fill="${art.tail}"/>`;
      if(R){
        tail += `<path d="M140 98 Q170 30 196 70 Q200 100 182 128" fill="none" stroke="${art.tail}" stroke-width="9" stroke-linecap="round"/>`+
                `<path d="M140 104 Q168 50 190 90 Q194 112 176 136" fill="none" stroke="${art.tail}" stroke-width="7" stroke-linecap="round"/>`+
                `<path d="M138 108 Q160 70 178 104" fill="none" stroke="${art.hackle}" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
      }
    }
    const bx=110, by=115, brx=52+fl, bry=40+fl;
    let pattern = "";
    const clip = `<clipPath id="${id}b"><ellipse cx="${bx}" cy="${by}" rx="${brx}" ry="${bry}"/></clipPath>`;
    if(art.pattern==="barred"){
      for(let y=by-bry;y<by+bry;y+=7) pattern+=`<line x1="40" x2="180" y1="${y}" y2="${y+4}" stroke="#8C8576" stroke-width="2" opacity=".55"/>`;
    } else if(art.pattern==="laced"){
      for(let y=by-bry+6;y<by+bry;y+=11) for(let x=bx-brx+4;x<bx+brx;x+=12)
        pattern+=`<path d="M${x} ${y} a6 6 0 0 0 12 0" fill="none" stroke="#151515" stroke-width="2"/><path d="M${x+3} ${y-1} a3 3 0 0 0 6 0" fill="none" stroke="#151515" stroke-width="1.4"/>`;
    } else if(art.pattern==="partridge"){
      const r = rng(hashStr(id+art.body));
      for(let i=0;i<40;i++) pattern+=`<path d="M${(bx-brx+r()*brx*2).toFixed(0)} ${(by-bry+r()*bry*2).toFixed(0)} q3 -3 6 0" fill="none" stroke="#3A1E0E" stroke-width="1.5" opacity=".6"/>`;
    } else if(art.pattern==="mottled"){
      const r = rng(hashStr(id));
      for(let i=0;i<26;i++) pattern+=`<circle cx="${(bx-brx+r()*brx*2).toFixed(0)}" cy="${(by-bry+r()*bry*2).toFixed(0)}" r="2.2" fill="#F2E6D0" opacity=".7"/>`;
    } else if(art.pattern==="columbian"){
      pattern+=`<ellipse cx="150" cy="108" rx="14" ry="10" fill="#1A1A1A"/>`;
    }
    let hackleExtra = "";
    if(art.pattern==="columbian"){ for(let i=0;i<5;i++) hackleExtra+=`<line x1="${62+i*5}" y1="${66+i*2}" x2="${66+i*5}" y2="${100}" stroke="#1A1A1A" stroke-width="2"/>`; }
    const legY = 150+fl/2;
    let legs = `<g stroke="${art.legs}" stroke-width="4.5" stroke-linecap="round" fill="none">`+
      `<path d="M100 ${legY} L98 186 M98 186 L86 190 M98 186 L104 191"/><path d="M120 ${legY} L122 186 M122 186 L110 190 M122 186 L128 191"/></g>`;
    if(art.legFeathers) legs += `<g fill="${art.body}" opacity=".9"><ellipse cx="96" cy="170" rx="5" ry="9"/><ellipse cx="120" cy="170" rx="5" ry="9"/></g>`;
    if(R) legs += `<g stroke="${art.legs}" stroke-width="3" stroke-linecap="round"><line x1="99" y1="176" x2="106" y2="174"/><line x1="121" y1="176" x2="128" y2="174"/></g>`;
    const hackleRy = R?36:28;
    let head = `<ellipse cx="74" cy="${R?84:88}" rx="${R?24:20}" ry="${hackleRy}" fill="${art.hackle}"/>${hackleExtra}`+
      `<circle cx="62" cy="55" r="16" fill="${art.hackle}"/>`+ comb(art.comb, R)+
      `<path d="M47 51 L35 56 L47 61 Z" fill="#E0B54A"/>`+
      `<circle cx="57" cy="50" r="3.4" fill="#E08A2A"/><circle cx="57" cy="50" r="1.9" fill="#1E120A"/>`+
      `<ellipse cx="68" cy="60" rx="3.6" ry="4" fill="${art.earlobe}" stroke="rgba(0,0,0,.15)" stroke-width=".6"/>`;
    if(!art.muffs) head += `<ellipse cx="49" cy="${R?70:67}" rx="4" ry="${R?9:5.5}" fill="#C8322B"/>`;
    if(art.muffs) head += `<g fill="${art.hackle}" stroke="rgba(0,0,0,.12)" stroke-width=".6"><circle cx="50" cy="66" r="7"/><circle cx="60" cy="68" r="7"/><circle cx="70" cy="64" r="6"/></g>`;
    if(art.crest) head += `<g fill="${art.hackle}" stroke="rgba(0,0,0,.12)" stroke-width=".6"><circle cx="70" cy="40" r="7"/><circle cx="76" cy="45" r="6"/><circle cx="64" cy="37" r="5"/></g>`;
    if(art.tufts) head += `<path d="M70 58 Q82 54 84 64" fill="none" stroke="${art.hackle}" stroke-width="4"/>`;
    const title = opts.title ? `<title>${opts.title}</title>` : "";
    const aria = opts.title ? `role="img" aria-label="${opts.title}"` : `aria-hidden="true"`;
    return `<svg viewBox="20 18 182 180" xmlns="http://www.w3.org/2000/svg" ${aria}>${title}<defs>${clip}</defs>`+
      tail+ legs+
      `<ellipse cx="${bx}" cy="${by}" rx="${brx}" ry="${bry}" fill="${art.body}"/>`+
      `<g clip-path="url(#${id}b)">${pattern}</g>`+
      `<ellipse cx="80" cy="120" rx="${26+fl/2}" ry="${30+fl/2}" fill="${breast}"/>`+
      `<ellipse cx="120" cy="112" rx="32" ry="18" fill="#000" opacity=".12"/>`+
      head+`</svg>`;
  }

  function logoSVG(){
    return `<svg viewBox="0 0 60 76" aria-hidden="true"><path d="${EGG_PATH}" fill="#7F9A5F"/><path d="M18 40 Q30 28 42 40 Q30 52 18 40Z" fill="#4A5530" opacity=".5"/></svg>`;
  }
  window.Art = {eggSVG, chickenSVG, logoSVG, rng, hashStr};
})();
