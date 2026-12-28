/* Egg colour model (simplified, for teaching and testing).
   1. Blue gene (oocyan, O): autosomal dominant. Each parent passes it with chance copies/2.
      One copy = lighter blue base, two copies = deeper blue base.
   2. Brown coating: polygenic. Part of it is thought to sit on the Z sex chromosome.
      Hens are ZW and get their only Z from their father, so the rooster weighs more:
      daughter brown = 0.6 × rooster + 0.4 × hen.
   3. Speckles: genetics poorly understood; modelled as the average of both parents. */
(function(){
  const STOPS = {
    0:[[0,"#F6F1E8"],[2,"#EFDDC2"],[4,"#D9AE80"],[6,"#B47A4E"],[8,"#8A4F2E"],[10,"#5E3220"]],
    1:[[0,"#CFE6E2"],[2,"#C2D9B8"],[4,"#A9BC86"],[6,"#8E9A5E"],[8,"#737B45"],[10,"#5C5F36"]],
    2:[[0,"#B4DCDD"],[2,"#A9D3B9"],[4,"#97B98A"],[6,"#7F9A5F"],[8,"#687E46"],[10,"#545F34"]]
  };
  const hex2rgb = h => [1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  const rgb2hex = a => "#"+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,"0")).join("").toUpperCase();

  function eggHex(blue, brown){
    const s = STOPS[Math.max(0,Math.min(2,blue))];
    const b = Math.max(0,Math.min(10,brown));
    for(let i=0;i<s.length-1;i++){
      const [x0,c0]=s[i],[x1,c1]=s[i+1];
      if(b<=x1){ const t=(b-x0)/(x1-x0); const A=hex2rgb(c0),B=hex2rgb(c1); return rgb2hex(A.map((v,k)=>v+(B[k]-v)*t)); }
    }
    return s[s.length-1][1];
  }
  function colorName(blue, brown){
    if(blue>0){
      if(brown<1) return blue===2?"Blue":"Pale blue";
      if(brown<2) return "Mint green";
      if(brown<3) return "Green";
      if(brown<4.5) return "Sage green";
      if(brown<6.5) return "Olive";
      return "Dark olive";
    }
    if(brown<0.5) return "White";
    if(brown<1.6) return "Cream";
    if(brown<2.8) return "Tinted";
    if(brown<4) return "Light brown";
    if(brown<6) return "Brown";
    if(brown<8) return "Dark brown";
    return "Dark chocolate";
  }
  function label(n, sp){ return window.I18N ? I18N.colorLabel(n, sp) : (sp?"Speckled "+n.toLowerCase():n); }
  function speckleName(s){ return s<0.5?"None":s<1.5?"Light":s<2.25?"Moderate":"Heavy"; }

  function cross(rooster, hen, opts={}){
    const pr = rooster.blue/2, ph = hen.blue/2;
    const dist = [ (1-pr)*(1-ph), pr*(1-ph)+ph*(1-pr), pr*ph ];
    const bugs = opts.bugs;
    // BUG B3 (bug mode): sex-linked weighting taken from the wrong parent
    const wr = bugs ? 0.4 : 0.6, wh = 1-wr;
    const brown = Math.round((wr*rooster.brown + wh*hen.brown)*10)/10;
    const speckle = Math.round(((rooster.speckle+hen.speckle)/2)*10)/10;
    const outcomes = [];
    [2,1,0].forEach(c=>{
      if(dist[c] > 0.0001){
        outcomes.push({blueCopies:c, probability:Math.round(dist[c]*1000)/10, brown, speckle,
          hex:eggHex(c,brown), name:label(colorName(c,brown), speckle>=1.5),
          baseName:colorName(c,brown), lighter:eggHex(c,Math.max(0,brown-1.2)), darker:eggHex(c,Math.min(10,brown+1.2))});
      }
    });
    return {rooster, hen, brown, speckle, speckleLevel:speckleName(speckle), dist, outcomes,
      greenShare: Math.round((dist[1]+dist[2])*1000)/10};
  }
  window.Genetics = {eggHex, colorName, speckleName, cross, STOPS, label};
})();
