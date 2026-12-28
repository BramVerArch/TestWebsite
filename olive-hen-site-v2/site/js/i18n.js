/* Language support: English (source), Dutch (nl-BE), French (fr-BE).
   - In HTML, mark translatable elements with data-t; their English inner HTML is the key.
   - In scripts, wrap English text in I18N.t("…", {vars}).
   - Translations live in js/i18n-ui.js (interface) and js/i18n-breeds.js (breed content).
   Missing translations fall back to English and are listed in window.I18N.missing. */
(function(){
  const LANGS = {en:"English", nl:"Nederlands", fr:"Français"};
  const qs = new URLSearchParams(location.search);
  let lang = null;
  try{
    if(qs.get("lang") && LANGS[qs.get("lang")]) localStorage.setItem("oh_lang", qs.get("lang"));
    lang = localStorage.getItem("oh_lang");
  }catch(e){ lang = qs.get("lang"); }
  if(!LANGS[lang]) lang = "en";
  const norm = s => String(s).replace(/\s+/g," ").trim();
  const missing = new Set();
  function t(s, vars){
    const k = norm(s);
    let out = k;
    if(lang!=="en"){
      const d = (window.I18N_UI||{})[lang]||{};
      if(d[k]!=null) out = d[k]; else missing.add(k);
    }
    if(vars) out = out.replace(/\{(\w+)\}/g,(m,v)=> vars[v]!=null ? vars[v] : m);
    return out;
  }
  function apply(root){
    (root||document).querySelectorAll("[data-t]").forEach(el=>{
      if(!el.dataset.tSrc) el.dataset.tSrc = norm(el.innerHTML);
      el.innerHTML = t(el.dataset.tSrc);
    });
    (root||document).querySelectorAll("[data-t-attr]").forEach(el=>{
      el.dataset.tAttr.split(",").forEach(a=>{ a=a.trim(); const key="tSrc"+a.replace(/[^a-z]/gi,"");
        if(!el.dataset[key]) el.dataset[key]=el.getAttribute(a)||""; el.setAttribute(a, t(el.dataset[key])); });
    });
  }
  function setLang(l){ if(!LANGS[l]) return; try{ localStorage.setItem("oh_lang", l); }catch(e){}
    const u = new URL(location.href); u.searchParams.delete("lang"); location.href = u.toString(); }

  function money(c){
    const v = (c/100).toFixed(2);
    if(lang==="nl") return "€ "+v.replace(".",",");
    if(lang==="fr") return v.replace(".",",")+" €";
    return "€"+v;
  }
  function num(x){ return lang==="en" ? String(x) : String(x).replace(".",","); }

  const COLORS = {
    nl:{"White":"Wit","Cream":"Crème","Tinted":"Getint","Light brown":"Lichtbruin","Brown":"Bruin","Dark brown":"Donkerbruin","Dark chocolate":"Donker chocoladebruin",
        "Pale blue":"Lichtblauw","Blue":"Blauw","Mint green":"Mintgroen","Green":"Groen","Sage green":"Saliegroen","Olive":"Olijfgroen","Dark olive":"Donker olijfgroen"},
    fr:{"White":"Blanc","Cream":"Crème","Tinted":"Teinté","Light brown":"Brun clair","Brown":"Brun","Dark brown":"Brun foncé","Dark chocolate":"Chocolat foncé",
        "Pale blue":"Bleu pâle","Blue":"Bleu","Mint green":"Vert menthe","Green":"Vert","Sage green":"Vert sauge","Olive":"Olive","Dark olive":"Olive foncé"}
  };
  function color(name){ return lang==="en" ? name : ((COLORS[lang]||{})[name]||name); }
  function colorLabel(name, speckled){
    if(!speckled) return color(name);
    if(lang==="nl") return color(name)+", gespikkeld";
    if(lang==="fr") return color(name)+", moucheté";
    return "Speckled "+name.toLowerCase();
  }
  function lower(s){ return lang==="en" ? s.toLowerCase() : s.charAt(0).toLowerCase()+s.slice(1); }

  /* Breed content: English from data.js, translations from i18n-breeds.js */
  function breed(b, field){
    if(lang!=="en"){
      const tr = ((window.I18N_BREEDS||{})[lang]||{})[b.id];
      if(tr && tr[field]!=null) return tr[field];
      if(b[field]!=null && typeof b[field]==="string") missing.add("breed:"+b.id+"."+field);
    }
    return b[field];
  }

  document.documentElement.lang = lang==="nl" ? "nl-BE" : lang==="fr" ? "fr-BE" : "en";
  window.I18N = {lang, LANGS, t, apply, setLang, money, num, color, colorLabel, lower, breed, missing, norm};
})();
