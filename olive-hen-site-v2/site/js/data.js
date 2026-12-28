/* The Olive Hen — breed data.
   Genetic values are a simplified teaching model:
   blue   = copies of the dominant blue-egg (oocyan) gene the breed normally carries (0, 1 or 2)
   brown  = brown coating strength on a 0–10 scale (0 = none, 10 = darkest chocolate)
   speckle= speckle tendency on a 0–3 scale
   Prices are in euro cents per egg. */
window.BREEDS = [
{
  id:"araucana", name:"Araucana", family:"blue", blue:2, brown:0, speckle:0, price:200,
  origin:"Chile (Mapuche fowl), developed further in the UK and the USA", developed:"1930s standardised",
  eggsPerYear:[150,180], eggSize:"Medium (50–55 g)", eggColor:"Clear sky blue, the same colour right through the shell",
  weightHen:"2.2–2.7 kg", weightRooster:"2.7–3.2 kg", comb:"Pea", earlobes:"Red",
  temperament:"Alert, active, friendly once settled", broody:"Sometimes", hardiness:"Hardy in cold and wet climates",
  varieties:"Lavender, Black, Blue, Crele, Silver Quail, White and more",
  summary:"The original blue-egg chicken. Every blue and olive egg in this shop can be traced back to blue-egg fowl kept by the Mapuche people of Chile.",
  history:"Spanish and later European travellers described chickens in southern Chile that laid blue-green eggs. The Mapuche kept several local types, and in the early 20th century birds reached Europe and North America. Reginald Punnett showed in 1933 that the blue egg came from a single dominant factor, which he called oocyan. The British Araucana is crested and has a tail, while the American Araucana is rumpless (no tail) with ear tufts.",
  appearance:"A medium-sized, upright bird with a pea comb. British birds wear a neat crest on the head; American birds have feather tufts sprouting from the ears and no tail at all. The lavender variety is especially popular.",
  eggs:"Araucana eggs are a true blue, because the blue pigment biliverdin is laid into the whole shell, not painted on the outside. Crack one open and the inside of the shell is blue too. Pure Araucanas carry two copies of the blue gene, so they give their blue gene to every chick. That makes them a top choice for making olive eggers: crossed with a dark brown layer, almost all daughters lay green to olive eggs.",
  care:"Active foragers that like space. The tufted American type carries a lethal gene combination, so breeders avoid pairing two tufted birds.",
  funFact:"Some American Araucana chicks never hatch because the tuft gene is lethal in a double dose.",
  art:{body:"#9D93A8",tail:"#7E748A",breast:"#B4ABBE",hackle:"#B4ABBE",comb:"pea",crest:true,tufts:false,rumpless:false,muffs:false,legs:"#C9B66A",legFeathers:false,earlobe:"#C33",pattern:"solid"},
  photo:{hen:"Araucana hen",rooster:"Araucana rooster"}
},
{
  id:"ameraucana", name:"Ameraucana", family:"blue", blue:2, brown:0.5, speckle:0, price:180,
  origin:"United States", developed:"1970s; recognised by the American Poultry Association in 1984",
  eggsPerYear:[180,250], eggSize:"Medium to large (55–60 g)", eggColor:"Pale blue, often with a slight green tint",
  weightHen:"2.5 kg", weightRooster:"2.9 kg", comb:"Pea", earlobes:"Red",
  temperament:"Calm, curious and usually easy to handle", broody:"Rarely", hardiness:"Very cold hardy thanks to the beard and muffs",
  varieties:"Black, Blue, Blue Wheaten, Brown Red, Buff, Lavender, Silver, Wheaten, White",
  summary:"An American breed made from Araucana stock without the lethal tuft gene. It has a fluffy beard and muffs and lays blue eggs.",
  history:"American breeders wanted a blue-egg layer without the tuft and rumpless problems of the Araucana. In the 1970s they selected a bearded, tailed bird that bred true and laid blue eggs. It was accepted into the American Standard of Perfection in 1984.",
  appearance:"A beard and muffs around the face, a pea comb, a full tail and slate-blue legs. The face is almost hidden by fluff.",
  eggs:"Ameraucanas lay pale blue eggs. Many lines carry a little brown coating, which gives a faint green tint. Like the Araucana, a purebred Ameraucana normally has two copies of the blue gene, so every chick inherits blue. Beware: hatchery birds sold as Ameraucana are often Easter Eggers with only one copy.",
  care:"Easy to keep. Keep the beard dry and clean in wet weather.",
  funFact:"Many chickens sold in shops as Ameraucana are really Easter Eggers.",
  art:{body:"#2E2E36",tail:"#1F1F26",breast:"#3A3A44",hackle:"#3A3A44",comb:"pea",crest:false,tufts:false,rumpless:false,muffs:true,legs:"#5E6A78",legFeathers:false,earlobe:"#C33",pattern:"solid"},
  photo:{hen:"Ameraucana hen",rooster:"Ameraucana rooster"}
},
{
  id:"cream-legbar", name:"Cream Legbar", family:"blue", blue:2, brown:0.8, speckle:0, price:190,
  origin:"Cambridge, England", developed:"1930s–1947, by Michael Pease and Reginald Punnett",
  eggsPerYear:[180,200], eggSize:"Medium to large (55–60 g)", eggColor:"Sky blue to light blue-green",
  weightHen:"2.0–2.7 kg", weightRooster:"2.7–3.4 kg", comb:"Single", earlobes:"White",
  temperament:"Lively and alert, can be flighty", broody:"Rarely", hardiness:"Hardy, good forager",
  varieties:"Cream (crested)",
  summary:"An autosexing, crested breed: you can tell male and female chicks apart on the day they hatch, and the hens lay sky-blue eggs.",
  history:"Created at the Cambridge Genetical Institute from Leghorns, Barred Plymouth Rocks and Araucanas. The aim was a good layer whose chicks could be sexed at hatch by their down pattern. The Cream Legbar was standardised in 1947.",
  appearance:"A small crest behind a single comb, cream and grey barred plumage, and a striking chestnut stripe down the back of female chicks.",
  eggs:"Cream Legbars lay sky-blue to light blue-green eggs. Good lines carry two blue gene copies. A little brown coating in some lines turns the shell slightly green. Hatcheries often use a Cream Legbar rooster over Welsummer hens to produce speckled olive eggers.",
  care:"Active birds that do well free-ranging. They can fly well, so plan for fencing.",
  funFact:"The breed was designed by geneticists. Punnett, who described the blue egg gene, helped make it.",
  art:{body:"#D9CDB2",tail:"#BDB39C",breast:"#E2C6A0",hackle:"#E8DCBF",comb:"single",crest:true,tufts:false,rumpless:false,muffs:false,legs:"#E0C766",legFeathers:false,earlobe:"#F4F1EA",pattern:"barred"},
  photo:{hen:"Cream Legbar hen",rooster:"Cream Legbar cockerel"}
},
{
  id:"easter-egger", name:"Easter Egger", family:"mixed", blue:1, brown:2, speckle:0, price:150,
  origin:"United States (hatchery cross)", developed:"Not a breed: a cross with blue-egg ancestry",
  eggsPerYear:[200,280], eggSize:"Medium to large (55–62 g)", eggColor:"Anything from pale blue and mint to green, sometimes pinkish-tan",
  weightHen:"1.8–2.3 kg", weightRooster:"2.3–2.7 kg", comb:"Pea or single", earlobes:"Red",
  temperament:"Friendly, hardy and easy-going", broody:"Sometimes", hardiness:"Very hardy",
  varieties:"Any colour: no standard",
  summary:"A colourful mixed bird with Araucana or Ameraucana ancestry. Each hen lays her own shade, and you only find out which when she starts laying.",
  history:"US hatcheries crossed blue-egg breeds with all kinds of layers to sell cheap 'rainbow' chickens. Because they are crosses, they are not a recognised breed and do not breed true.",
  appearance:"No standard look. Many have muffs, a beard and a pea comb, inherited from the Ameraucana side.",
  eggs:"Most Easter Eggers carry only one copy of the blue gene, so about half of their chicks inherit blue. A hen with blue gene plus some brown coating lays green eggs, and one without the blue gene lays cream to tan eggs. In this site's model an Easter Egger has one blue copy and light brown coating.",
  care:"Easy to keep, good for beginners.",
  funFact:"Two Easter Eggers can produce chicks that lay white, tan, blue and green eggs, all in one hatch.",
  art:{body:"#A0703F",tail:"#3A2A1C",breast:"#C69A63",hackle:"#D9A866",comb:"pea",crest:false,tufts:false,rumpless:false,muffs:true,legs:"#7C8A6A",legFeathers:false,earlobe:"#C33",pattern:"mottled"},
  photo:{hen:"Easter Egger chicken hen",rooster:"Easter Egger rooster"}
},
{
  id:"marans", name:"Marans (Black Copper)", family:"brown", blue:0, brown:9, speckle:0, price:225,
  origin:"Marans, western France", developed:"Late 19th – early 20th century; standardised 1931",
  eggsPerYear:[150,200], eggSize:"Large (60–65 g)", eggColor:"Very dark reddish chocolate (4–9 on the Marans egg scale)",
  weightHen:"2.6–3.2 kg", weightRooster:"3.5–4.0 kg", comb:"Single", earlobes:"Red",
  temperament:"Calm, quiet and docile", broody:"Sometimes", hardiness:"Hardy, copes with wet weather",
  varieties:"Black Copper, Blue Copper, Cuckoo, Wheaten, Silver Cuckoo, White and more",
  summary:"The classic dark-chocolate egg layer and the most popular brown parent for olive eggers.",
  history:"Developed in the marshy region around the town of Marans by crossing local fowl with game birds brought by sailors. Marans eggs became famous in France; the French standard of 1931 includes feathered shanks.",
  appearance:"A sturdy bird with a single comb, orange eyes and, in the French type, lightly feathered legs. Black Copper roosters have a glossy black body with copper hackles.",
  eggs:"Marans eggs are among the darkest of any breed. The brown is a coating of protoporphyrin applied in the last hours before laying, so you can rub off a little colour on a wet egg. Breeders score the colour on a 1–9 Marans egg chart; good birds lay 4 or higher. Eggs are darkest at the start of each laying season and get lighter as the season goes on. A hen occasionally lays a lightly speckled egg, but plain eggs are the norm.",
  care:"Gentle, good in mixed flocks. Keep feathered legs clean and dry.",
  funFact:"Marans eggs are so dark that they are sometimes called 'chocolate eggs'.",
  art:{body:"#1E1E1E",tail:"#111111",breast:"#2A2A2A",hackle:"#B5652B",comb:"single",crest:false,tufts:false,rumpless:false,muffs:false,legs:"#D9D3C3",legFeathers:true,earlobe:"#C33",pattern:"solid"},
  photo:{hen:"Black Copper Marans hen",rooster:"Black Copper Marans rooster"}
},
{
  id:"welsummer", name:"Welsummer", family:"brown", blue:0, brown:7.5, speckle:3, price:175,
  origin:"Welsum, Netherlands", developed:"Early 20th century; reached the UK in 1928",
  eggsPerYear:[160,200], eggSize:"Large (60–70 g)", eggColor:"Dark terracotta, usually with darker brown speckles",
  weightHen:"2.0–2.5 kg", weightRooster:"2.7–3.2 kg", comb:"Single", earlobes:"Red",
  temperament:"Friendly, intelligent and active", broody:"Rarely", hardiness:"Cold and heat hardy",
  varieties:"Red Partridge, Silver Duckwing, Gold Duckwing",
  summary:"The Dutch breed of the speckled terracotta egg, and the rooster on the old Kellogg's Corn Flakes box.",
  history:"Bred around the village of Welsum from local partridge-coloured fowl, Cochins, Wyandottes, Leghorns, Barnevelders and Rhode Island Reds. It was bred for large, dark eggs, and exported to the UK in 1928.",
  appearance:"Partridge colouring: hens are a warm brown with salmon breast and fine pencilling; roosters have red-gold hackles, a black breast and a green-black tail.",
  eggs:"Welsummer eggs are a dark terracotta brown, and many are covered in darker speckles. The amount of speckling varies from hen to hen, and from egg to egg. Speckles are thought to form when pigment and calcium are laid down unevenly at the end of shell formation; their genetics are not well understood. Breeders report that speckling can pass on from either parent. Crossed with a blue-egg breed, Welsummers produce speckled olive eggs, which is extra complexity for the egg-colour tool.",
  care:"Great foragers, best with outdoor space.",
  funFact:"A Welsummer rooster was the model for the cockerel on Kellogg's Corn Flakes boxes.",
  art:{body:"#8C4A26",tail:"#1E2A22",breast:"#C07A4A",hackle:"#D98A3A",comb:"single",crest:false,tufts:false,rumpless:false,muffs:false,legs:"#E0C766",legFeathers:false,earlobe:"#C33",pattern:"partridge"},
  photo:{hen:"Welsummer hen",rooster:"Welsummer rooster"}
},
{
  id:"barnevelder", name:"Barnevelder", family:"brown", blue:0, brown:7, speckle:0, price:160,
  origin:"Barneveld, Netherlands", developed:"Around 1900; standardised 1921",
  eggsPerYear:[170,200], eggSize:"Medium to large (55–62 g)", eggColor:"Dark brown, often with a matt bloom",
  weightHen:"2.3–2.7 kg", weightRooster:"2.7–3.6 kg", comb:"Single", earlobes:"Red",
  temperament:"Calm, gentle, rarely flies", broody:"Rarely", hardiness:"Very hardy, lays through winter",
  varieties:"Double-laced, Blue double-laced, Black, White, Silver",
  summary:"A beautiful double-laced Dutch hen that keeps laying dark brown eggs through the winter.",
  history:"Farmers around Barneveld crossed local hens with Asian breeds such as Cochins and Langshans to get winter layers of dark eggs. The town was a major egg market, and the breed was standardised in 1921.",
  appearance:"Each feather has two rings of black lacing on a red-brown ground, which gives a scalloped look.",
  eggs:"Barnevelders lay dark brown eggs, often with a matt, slightly powdery bloom. Egg colour varies a lot between lines: good lines rival the Welsummer, while many hatchery lines are much lighter. In crosses with blue-egg breeds they give mid to dark olive eggs.",
  care:"Easy, calm birds. Ideal for gardens.",
  funFact:"Barneveld has a chicken museum and a statue of a Barnevelder rooster.",
  art:{body:"#7A3E1E",tail:"#1A1A1A",breast:"#7A3E1E",hackle:"#8A4A26",comb:"single",crest:false,tufts:false,rumpless:false,muffs:false,legs:"#E0C766",legFeathers:false,earlobe:"#C33",pattern:"laced"},
  photo:{hen:"Barnevelder hen",rooster:"Barnevelder rooster"}
},
{
  id:"penedesenca", name:"Penedesenca", family:"brown", blue:0, brown:9.5, speckle:0, price:250,
  origin:"Penedès, Catalonia, Spain", developed:"Traditional; Black standard approved 1946, revived in the 1980s",
  eggsPerYear:[140,200], eggSize:"Medium (about 60 g)", eggColor:"Very dark reddish-brown, among the darkest of any breed",
  weightHen:"1.7–2.3 kg", weightRooster:"2.3–3.0 kg", comb:"Carnation (single with side spikes)", earlobes:"White with red",
  temperament:"Flighty, alert, active forager", broody:"Seldom", hardiness:"Very heat tolerant",
  varieties:"Black, Crele, Partridge, Wheaten",
  summary:"A rare Spanish breed with an unusual carnation comb that lays some of the darkest eggs in the world.",
  history:"A traditional Catalan farm chicken that nearly died out. The Black variety was standardised as 'Villafranquina Negra' in 1946, and researchers in Catalonia revived the breed in the 1980s.",
  appearance:"A light Mediterranean build, slate legs and the rare carnation comb, a single comb with extra points at the back.",
  eggs:"Penedesenca eggs are a very dark reddish-brown; young pullets can lay eggs that look almost black. Colour fades a little later in the season. They break the rule that white earlobes mean white eggs. Their very dark coating makes deep olive eggers.",
  care:"Not for small runs: they are active, flighty and like to roam.",
  funFact:"Vilafranca del Penedès holds a poultry fair where the four varieties are shown next to the local wine.",
  art:{body:"#1C1C1C",tail:"#0E0E0E",breast:"#232323",hackle:"#262626",comb:"carnation",crest:false,tufts:false,rumpless:false,muffs:false,legs:"#4A4F57",legFeathers:false,earlobe:"#F1EEE6",pattern:"solid"},
  photo:{hen:"Penedesenca hen",rooster:"Penedesenca rooster"}
},
{
  id:"rhode-island-red", name:"Rhode Island Red", family:"brown", blue:0, brown:4.5, speckle:0, price:110,
  origin:"Rhode Island and Massachusetts, USA", developed:"Late 19th century; recognised 1904",
  eggsPerYear:[250,280], eggSize:"Large (60–65 g)", eggColor:"Medium brown",
  weightHen:"2.9 kg", weightRooster:"3.9 kg", comb:"Single or rose", earlobes:"Red",
  temperament:"Robust and confident; roosters can be assertive", broody:"Rarely", hardiness:"Very hardy",
  varieties:"Red (deep mahogany)",
  summary:"One of the world's best-known layers: a reliable, hardy hen that lays lots of medium brown eggs.",
  history:"Developed by farmers in Rhode Island and Massachusetts from Malay, Shanghai and Leghorn stock. It was recognised in 1904 and is the state bird of Rhode Island.",
  appearance:"Deep mahogany red with a black tail, a rectangular 'brick' body shape and yellow legs.",
  eggs:"Rhode Island Reds lay many medium brown eggs. Crossed with a blue-egg breed they give green, not olive, eggs, because their brown coating is lighter than a Marans or Welsummer.",
  care:"Easy and hardy, a good first chicken.",
  funFact:"The Rhode Island Red is the official state bird of Rhode Island.",
  art:{body:"#7A2312",tail:"#141414",breast:"#8A2C16",hackle:"#9A3A1C",comb:"single",crest:false,tufts:false,rumpless:false,muffs:false,legs:"#E0C766",legFeathers:false,earlobe:"#C33",pattern:"solid"},
  photo:{hen:"Rhode Island Red hen",rooster:"Rhode Island Red rooster"}
},
{
  id:"orpington", name:"Orpington (Buff)", family:"brown", blue:0, brown:3.5, speckle:0, price:125,
  origin:"Orpington, Kent, England", developed:"1886 by William Cook; Buff variety 1894",
  eggsPerYear:[175,200], eggSize:"Large (58–63 g)", eggColor:"Light brown",
  weightHen:"3.6 kg", weightRooster:"4.5 kg", comb:"Single", earlobes:"Red",
  temperament:"Very docile and cuddly", broody:"Often", hardiness:"Cold hardy",
  varieties:"Buff, Black, Blue, White, Lavender, Jubilee",
  summary:"A big, fluffy and famously gentle bird. Hens lay light brown eggs and love to go broody.",
  history:"William Cook bred the Black Orpington in 1886 in the town of Orpington, Kent, and later the Buff. It was bred as a dual-purpose farm bird and became a favourite show breed.",
  appearance:"Broad, deep body with very loose, fluffy feathering that makes it look even bigger.",
  eggs:"Orpingtons lay light brown eggs. Crossed with a blue-egg breed, they give soft sage to light green eggs rather than olive.",
  care:"Calm and easy, but heavy: they can be prone to weight gain.",
  funFact:"Orpington hens are so broody that keepers use them to hatch other birds' eggs.",
  art:{body:"#D9A24E",tail:"#C98F3D",breast:"#E2B060",hackle:"#E8B86A",comb:"single",crest:false,tufts:false,rumpless:false,muffs:false,legs:"#F2E2C4",legFeathers:false,earlobe:"#C33",pattern:"solid",fluffy:true},
  photo:{hen:"Buff Orpington hen",rooster:"Buff Orpington rooster"}
},
{
  id:"sussex", name:"Sussex (Light)", family:"white", blue:0, brown:2, speckle:0, price:110,
  origin:"Sussex, England", developed:"Old breed; first exhibited in 1845",
  eggsPerYear:[240,260], eggSize:"Large (58–62 g)", eggColor:"Cream to light tinted",
  weightHen:"3.2 kg", weightRooster:"4.1 kg", comb:"Single", earlobes:"Red",
  temperament:"Calm, curious and friendly", broody:"Sometimes", hardiness:"Hardy",
  varieties:"Light, Speckled, Buff, Red, Silver, White, Coronation",
  summary:"An old English farm breed: a calm, productive hen with cream to lightly tinted eggs.",
  history:"Kept in the county of Sussex for centuries for meat and eggs. It was shown at the first poultry show in London in 1845.",
  appearance:"Light Sussex: a white body with black-striped hackles, a black tail and black wing tips (Columbian pattern).",
  eggs:"Sussex hens lay cream to light tinted eggs. With a blue-egg breed, the daughters lay pale mint to light green eggs.",
  care:"Easy and friendly, great for families.",
  funFact:"The Speckled Sussex has white tips on each feather that increase after every moult.",
  art:{body:"#F2EFE6",tail:"#1A1A1A",breast:"#F7F4EC",hackle:"#F2EFE6",comb:"single",crest:false,tufts:false,rumpless:false,muffs:false,legs:"#EDE2CF",legFeathers:false,earlobe:"#C33",pattern:"columbian"},
  photo:{hen:"Light Sussex hen",rooster:"Light Sussex rooster"}
},
{
  id:"leghorn", name:"Leghorn (White)", family:"white", blue:0, brown:0, speckle:0, price:100,
  origin:"Tuscany, Italy (named after the port of Livorno)", developed:"Arrived in the USA around 1828",
  eggsPerYear:[280,320], eggSize:"Large (60–65 g)", eggColor:"Bright white",
  weightHen:"2.0 kg", weightRooster:"2.7 kg", comb:"Large single (floppy in hens) or rose", earlobes:"White",
  temperament:"Active, noisy, flighty", broody:"Almost never", hardiness:"Heat tolerant; big combs can freeze",
  varieties:"White, Brown, Black, Buff, Exchequer and many more",
  summary:"The world's champion white-egg layer and the basis of most commercial white-egg hens.",
  history:"Italian landrace chickens were exported from Livorno ('Leghorn' in English) to America and Britain in the 19th century, then bred for maximum egg production.",
  appearance:"A slim, upright white bird with a large red comb that flops over in hens, white earlobes and yellow legs.",
  eggs:"Leghorns lay bright white eggs with no pigment at all. That makes them a useful test cross: a Leghorn adds no brown, so crossed with a blue-egg breed you get pale blue eggs, not green.",
  care:"Very active; they prefer space and can fly over low fences.",
  funFact:"White Leghorns can lay more than 300 eggs a year.",
  art:{body:"#F7F7F2",tail:"#F0F0EA",breast:"#FAFAF6",hackle:"#F7F7F2",comb:"single",crest:false,tufts:false,rumpless:false,muffs:false,legs:"#E8C63E",legFeathers:false,earlobe:"#F7F7F2",pattern:"solid"},
  photo:{hen:"White Leghorn hen",rooster:"White Leghorn rooster"}
}
];

/* Helper parent for the cross tool and the quiz (not sold as a breed) */
window.CROSS_EXTRAS = [
 {id:"olive-egger-f1", name:"Olive Egger F1 (Marans × Araucana)", family:"green", blue:1, brown:4.5, speckle:0, isCross:true,
  art:{body:"#3A3530",tail:"#1A1A1A",breast:"#5A4A3C",hackle:"#9A5A2E",comb:"pea",crest:false,tufts:false,rumpless:false,muffs:false,legs:"#9AA090",legFeathers:false,earlobe:"#C33",pattern:"solid"}}
];

/* Extra shop-only product */
window.EXTRA_PRODUCTS = [
 {id:"olive-egger-eggs", name:"Olive Egger eggs (F1 mix)", breedRef:null, blue:1, brown:4.5, speckle:0, price:210, family:"green",
  desc:"Eggs laid by our F1 olive egger hens (Black Copper Marans rooster × Araucana hens). Sage to olive green."}
];

window.SOURCES = {
  genetics:[
    {t:"OMIA 000142-9031: Eggshell colour, blue (oocyan) in chicken", u:"https://omia.org/OMIA000142/9031/"},
    {t:"Wang et al. 2013, An EAV-HP insertion in 5′ flanking region of SLCO1B3 causes blue eggshell (PLOS Genetics)", u:"https://journals.plos.org/plosgenetics/article/info:doi%2F10.1371%2Fjournal.pgen.1003183"},
    {t:"Texas A&M AgriLife, Cracking the mystery on chicken eggs (2024)", u:"https://agrilifetoday.tamu.edu/2024/06/03/cracking-the-mystery-on-chicken-eggs/"},
    {t:"Practical Self Reliance, Olive Eggers", u:"https://practicalselfreliance.com/olive-eggers/"},
    {t:"BackYardChickens forum, Marans or Araucana rooster for olive layers? (breeder opinion on a sex-linked brown gene)", u:"https://www.backyardchickens.com/threads/get-a-marans-or-an-araucana-rooster-for-olive-layers.1632358"},
    {t:"Silver Homestead, egg colour breeding articles", u:"https://silverhomestead.com/"},
    {t:"BMC Genomics 2023, GWAS of eggshell speckles in laying hens", u:"https://bmcgenomics.biomedcentral.com/articles/10.1186/s12864-023-09632-7"}
  ]
};
