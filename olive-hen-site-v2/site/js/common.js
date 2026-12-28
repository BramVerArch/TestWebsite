/* Shared site code: header, footer, basket, fake login, bug mode, helpers. */
(function(){
  const qs = new URLSearchParams(location.search);
  const LS = {
    get(k,d){ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v);}catch(e){return d;} },
    set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} },
    del(k){ try{ localStorage.removeItem(k);}catch(e){} }
  };
  const SS = {
    get(k,d){ try{ const v=sessionStorage.getItem(k); return v==null?d:JSON.parse(v);}catch(e){return d;} },
    set(k,v){ try{ sessionStorage.setItem(k,JSON.stringify(v)); }catch(e){} },
    del(k){ try{ sessionStorage.removeItem(k);}catch(e){} }
  };

  /* ---------- Bug mode (planted defects for testers) ---------- */
  if(qs.has("bugs")) LS.set("oh_bugs", qs.get("bugs")==="on");
  const Bugs = { on: !!LS.get("oh_bugs", false), set(v){ LS.set("oh_bugs",!!v); this.on=!!v; } };

  /* ---------- Catalogue ---------- */
  const t = (s,v)=>I18N.t(s,v);
  const breedById = id => BREEDS.find(b=>b.id===id) || CROSS_EXTRAS.find(b=>b.id===id);
  function products(){
    const list = BREEDS.map(b=>({id:b.id, name:t("{name} eggs",{name:I18N.breed(b,"name")}), breed:b, blue:b.blue, brown:b.brown, speckle:b.speckle,
      price:b.price, family:b.speckle>=1.5?"speckled":b.family, desc:I18N.breed(b,"eggColor")}));
    EXTRA_PRODUCTS.forEach(p=>list.push({...p, name:t(p.name), desc:t(p.desc)}));
    list.forEach(p=>{ p.hex = Genetics.eggHex(p.blue,p.brown); p.colorName = I18N.color(Genetics.colorName(p.blue,p.brown)); });
    return list;
  }
  const productById = id => products().find(p=>p.id===id);

  /* ---------- Money (cents) ---------- */
  const money = c => I18N.money(c);

  /* ---------- Basket ---------- */
  const Basket = {
    items(){ return LS.get("oh_basket", []); },
    save(items){ LS.set("oh_basket", items); renderCount(); },
    add(id, qty){
      qty = Math.max(1, Math.min(48, parseInt(qty,10)||1));
      const items = this.items(); const f = items.find(i=>i.id===id);
      if(f) f.qty = Math.min(48, f.qty+qty); else items.push({id, qty});
      this.save(items);
    },
    setQty(id, qty){ qty=parseInt(qty,10)||0; let items=this.items();
      if(qty<=0) items=items.filter(i=>i.id!==id); else items.forEach(i=>{ if(i.id===id) i.qty=Math.min(48,qty); });
      this.save(items); },
    remove(id){ this.save(this.items().filter(i=>i.id!==id)); },
    clear(){ this.save([]); LS.del("oh_coupons"); },
    count(){ return this.items().reduce((s,i)=>s+i.qty,0); },
    coupons(){ return LS.get("oh_coupons", []); },
    applyCoupon(code){
      code = String(code||"").trim().toUpperCase();
      if(code!=="OLIVE10") return {ok:false, msg:t("This code is not valid.")};
      const c = this.coupons();
      if(c.includes(code) && !Bugs.on) return {ok:false, msg:t("This code is already applied.")};
      c.push(code); LS.set("oh_coupons", c);   // BUG B2: in bug mode the code stacks
      return {ok:true, msg:t("Code OLIVE10 applied: 10% off your eggs.")};
    },
    totals(delivery="standard"){
      const lines = this.items().map(i=>{
        const p = productById(i.id); if(!p) return null;
        let unit = p.price;
        if(Bugs.on && p.id==="penedesenca") unit = 205;           // BUG B7
        let qty = i.qty;
        const billed = (Bugs.on && qty>=10) ? qty+1 : qty;          // BUG B4
        return {id:i.id, p, qty, unit, line: unit*billed};
      }).filter(Boolean);
      const subtotal = lines.reduce((s,l)=>s+l.line,0);
      const nCoupons = this.coupons().length;
      let discount = 0; for(let k=0;k<nCoupons;k++) discount += Math.round((subtotal-discount)*0.10);
      const afterDisc = subtotal - discount;
      const shipping = lines.length===0 ? 0 : (delivery==="pickup" ? 0 : (afterDisc>=2500 ? 0 : 495));
      let total = afterDisc + shipping;
      let vat = Math.round(total - total/1.06);                      // prices include 6% VAT
      let vatLabel = t("incl. 6% VAT");
      if(Bugs.on){ vat = Math.round(total*0.21); total = total + vat; vatLabel = t("incl. 6% VAT"); } // BUG B1
      return {lines, subtotal, discount, shipping, total, vat, vatLabel, coupons:nCoupons};
    }
  };

  /* ---------- Fake login ---------- */
  const USERS = [
    {email:"tester@olivehen.test", password:"Olive2027!", name:"Toon Tester", locked:false},
    {email:"breeder@olivehen.test", password:"Marans#9", name:"Bea Breeder", locked:false},
    {email:"locked@olivehen.test", password:"Locked123!", name:"Lou Locked", locked:true}
  ];
  const Auth = {
    user(){ return SS.get("oh_user", null); },
    login(email, password){
      const now = Date.now(); const lock = LS.get("oh_lock", {fails:0, until:0});
      if(lock.until > now) return {ok:false, code:"throttled", msg:t("Too many attempts. Try again in {s} seconds.",{s:Math.ceil((lock.until-now)/1000)})};
      email = String(email||"").trim().toLowerCase();
      const u = USERS.find(x=>x.email===email);
      const pwOk = u && (Bugs.on ? u.password.toLowerCase()===String(password).toLowerCase() : u.password===password); // BUG B5
      if(!u || !pwOk){
        lock.fails++; if(lock.fails>=3){ lock.until = now+30000; lock.fails=0; }
        LS.set("oh_lock", lock);
        return {ok:false, code:"invalid", msg:t("Email or password is incorrect.")};
      }
      if(u.locked) return {ok:false, code:"locked", msg:t("This account is locked. Please contact support.")};
      LS.set("oh_lock", {fails:0, until:0});
      SS.set("oh_user", {email:u.email, name:u.name});
      return {ok:true};
    },
    logout(){ SS.del("oh_user"); },
    require(next){ if(!this.user()){ location.href = "login.html?next="+encodeURIComponent(next||location.pathname.split("/").pop()); return false; } return true; }
  };

  /* ---------- Orders ---------- */
  const Orders = {
    all(){ return LS.get("oh_orders", []); },
    mine(){ const u=Auth.user(); return u ? this.all().filter(o=>o.email===u.email) : []; },
    add(o){ const a=this.all(); a.unshift(o); LS.set("oh_orders", a); }
  };

  /* ---------- Layout ---------- */
  const NAV = [["index.html","Home"],["wiki.html","Egg wiki"],["cross.html","Egg colour tool"],["quiz.html","Egg quiz movie"],["shop.html","Shop"]];
  function header(){
    const page = location.pathname.split("/").pop() || "index.html";
    const u = Auth.user();
    const el = document.createElement("header"); el.className="site-header";
    el.innerHTML = (Bugs.on?`<div class="bug-banner" data-testid="bug-banner">${t("Bug mode is on: this site contains planted defects for testing.")}</div>`:"")+
    `<div class="wrap"><a class="brand" href="index.html" data-testid="brand">${Art.logoSVG()}<span>The Olive Hen</span></a>
     <nav class="nav" aria-label="Main">${NAV.map(([h,l])=>`<a href="${h}" ${page===h||(h==="wiki.html"&&page==="breed.html")?'aria-current="page"':''} data-testid="nav-${h.replace('.html','')}">${t(l)}</a>`).join("")}</nav>
     <div class="header-tools">
       <label class="lang"><span class="sr-only">${t("Language")}</span><select id="lang-select" data-testid="lang-select" aria-label="${t("Language")}">${Object.entries(I18N.LANGS).map(([k,v])=>`<option value="${k}" ${k===I18N.lang?"selected":""} lang="${k}">${v}</option>`).join("")}</select></label>
       ${u?`<a class="user-chip" href="account.html" data-testid="user-chip">${t("Hi, {name}",{name:u.name.split(" ")[0]})}</a>`:`<a href="login.html" class="user-chip" data-testid="login-link">${t("Log in")}</a>`}
       <a class="basket-link" href="basket.html" data-testid="basket-link">${t("Basket")}<span class="basket-count" data-testid="basket-count">0</span></a>
     </div></div>`;
    document.body.prepend(el);
    el.querySelector("#lang-select").addEventListener("change",e=>I18N.setLang(e.target.value));
    const skip = document.createElement("a"); skip.href="#main"; skip.className="skip"; skip.textContent=t("Skip to content"); document.body.prepend(skip);
    renderCount();
  }
  function footer(){
    const f = document.createElement("footer");
    f.innerHTML = `<div class="wrap"><div>${t("The Olive Hen is a fictional test website for practising test automation. Nothing here is for sale and no real payment is processed.")}</div>
      <div><a href="lab.html" data-testid="lab-link">${t("Test lab")}</a> · <a href="wiki.html#sources">${t("Sources")}</a></div></div>`;
    document.body.append(f);
  }
  function renderCount(){ const el=document.querySelector("[data-testid=basket-count]"); if(el) el.textContent = Basket.count(); }
  function toast(msg){
    let t=document.querySelector(".toast"); if(!t){ t=document.createElement("div"); t.className="toast"; t.setAttribute("role","status"); t.setAttribute("aria-live","polite"); t.dataset.testid="toast"; document.body.append(t);}
    t.textContent=msg; t.classList.add("show"); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove("show"),2200);
  }

  /* ---------- Wikimedia Commons photos (loaded live, with credits) ---------- */
  async function commonsPhoto(query){
    const key = "oh_photo_"+query; const cached = SS.get(key, null); if(cached) return cached;
    const url = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=6"+
      "&gsrsearch="+encodeURIComponent("filetype:bitmap "+query)+"&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=640";
    const res = await fetch(url); if(!res.ok) throw new Error("photo fetch failed");
    const data = await res.json();
    const pages = Object.values((data.query||{}).pages||{}).sort((a,b)=>(a.index||0)-(b.index||0));
    const pick = pages.find(p=>p.imageinfo && /\.(jpe?g|png)$/i.test(p.title));
    if(!pick) throw new Error("no photo");
    const ii = pick.imageinfo[0], md = ii.extmetadata||{};
    const strip = s => String(s||"").replace(/<[^>]+>/g,"").trim();
    const out = {src:ii.thumburl||ii.url, page:ii.descriptionurl, artist:strip(md.Artist&&md.Artist.value)||"Unknown author",
      license:strip(md.LicenseShortName&&md.LicenseShortName.value)||"see file page", title:pick.title.replace(/^File:/,"")};
    SS.set(key,out); return out;
  }

  function esc(s){ return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }

  window.OH = {qs, LS, SS, Bugs, breedById, products, productById, money, Basket, Auth, Orders, toast, commonsPhoto, esc, USERS};
  document.addEventListener("DOMContentLoaded", ()=>{
    header(); footer(); I18N.apply();
    const parts = document.title.split(" · "); if(parts.length===2) document.title = t(parts[0])+" · The Olive Hen";
  });
})();
