"use strict";
/* StockLens — stock photography marketplace (original brand).
   All state lives in the browser via localStorage. Passwords are kept
   only as per-user salted SHA-256 hashes, never in plain text. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const taka=n=>"৳"+Math.round(n).toLocaleString("en-IN");
const store={get(k,d){try{const v=localStorage.getItem("sl_"+k);return v?JSON.parse(v):d}catch(e){return d}},
 set(k,v){localStorage.setItem("sl_"+k,JSON.stringify(v))}};

/* ---------------- catalog data ---------------- */
const CONTRIBUTORS=[
 {id:"arif",name:"Arif Chowdhury",city:"Dhaka, Bangladesh",since:2021,specialty:"City & architecture",followers:4820,bio:"Dhaka-based photographer shooting city skylines, modern buildings and street life across South Asia for editorial and commercial clients."},
 {id:"nusrat",name:"Nusrat Jahan",city:"Chattogram, Bangladesh",since:2022,specialty:"Food & lifestyle",followers:3910,bio:"Food stylist and photographer. Nusrat builds bright, honest food stories for restaurants, delivery brands and cookbooks."},
 {id:"tanvir",name:"Tanvir Ahmed",city:"Sylhet, Bangladesh",since:2020,specialty:"Nature & wildlife",followers:6240,bio:"Wildlife and landscape photographer who spends monsoon seasons in the haor wetlands and winter in the northern forests."},
 {id:"priya",name:"Priya Rahman",city:"Khulna, Bangladesh",since:2023,specialty:"Portraits & people",followers:2875,bio:"Portrait photographer focused on natural light, genuine expression and colourful studio backgrounds."},
 {id:"sakib",name:"Sakib Hasan",city:"Rajshahi, Bangladesh",since:2021,specialty:"Business & teamwork",followers:3340,bio:"Corporate photographer documenting teams, meetings and modern workplaces for annual reports and brand campaigns."},
 {id:"farhana",name:"Farhana Islam",city:"Barishal, Bangladesh",since:2022,specialty:"Travel & coast",followers:4515,bio:"Travel photographer covering coastlines, islands and mountain trails, from Cox's Bazar to the Himalayas."},
 {id:"rony",name:"Rony Das",city:"Narail, Bangladesh",since:2024,specialty:"Animals & pets",followers:1980,bio:"Animal photographer with a soft spot for rescue pets, farm animals and patient golden-hour portraits."},
 {id:"mehedi",name:"Mehedi Kabir",city:"Dhaka, Bangladesh",since:2019,specialty:"Abstract & texture",followers:2560,bio:"Creates abstract textures, bokeh and colour studies used as backgrounds in apps, packaging and presentations."}];
const CATS=["Nature","City","People","Food","Business","Travel","Animals","Architecture","Abstract"];
/* id, file, title, category, contributor, tags, price(৳), downloads, orientation, colour, dimensions, added */
const P=(id,file,title,cat,by,tags,price,dl,ori,col,dim,added)=>({id,file,title,cat,by,tags,price,credits:Math.max(5,Math.round(price/50)),dl,ori,col,dim,added});
const PHOTOS=[
P("SL-1001","mountain-lake-reflection","Mountain Lake Reflection at Sunset","Nature","tanvir",["mountain","lake","sunset","reflection","landscape"],1250,18420,"landscape","teal","6000 × 4040",20251102),
P("SL-1002","misty-forest-ridges","Misty Forest Ridges in Morning Fog","Nature","tanvir",["forest","fog","mist","mountain","calm"],950,9210,"landscape","blue","6000 × 4000",20250914),
P("SL-1003","mountain-range-plain","Snow-Capped Mountain Range over Golden Plain","Nature","farhana",["mountain","snow","plain","autumn","peak"],1150,12740,"landscape","warm","6000 × 4000",20250821),
P("SL-1004","forest-stream","Forest Stream Between Mossy Rocks","Nature","tanvir",["forest","stream","moss","green","water"],850,7630,"landscape","green","6000 × 4000",20251005),
P("SL-1005","forest-waterfall","Hidden Waterfall in a Green Forest","Nature","farhana",["waterfall","forest","stream","jungle","fresh"],1050,11080,"landscape","green","6000 × 4000",20251118),
P("SL-1006","tropical-beach","Tropical Beach with Turquoise Water","Travel","farhana",["beach","sea","tropical","island","summer","holiday"],1350,21350,"landscape","teal","6000 × 4000",20250730),
P("SL-1007","hikers-mountain-ridge","Hikers Walking a Mountain Ridge Trail","Travel","farhana",["hiking","mountain","trail","adventure","trek"],980,8940,"landscape","warm","6000 × 4000",20251027),
P("SL-1008","hand-holding-globe","Hand Holding a Globe over the Mountains","Travel","mehedi",["globe","world","travel","earth","concept"],890,15260,"landscape","blue","6000 × 4000",20250612),
P("SL-1009","statue-of-liberty","Statue of Liberty Against Evening Clouds","Travel","arif",["liberty","new york","landmark","usa","sky"],1180,13490,"landscape","teal","6000 × 3610",20250519),
P("SL-1010","aerial-city-downtown","Aerial View of a Dense City Downtown","City","arif",["city","aerial","downtown","skyline","urban"],1450,19780,"landscape","blue","6000 × 4000",20251125),
P("SL-1011","city-skyline-dusk","City Skyline and Tower at Dusk","City","arif",["city","skyline","dusk","tower","evening"],1280,14120,"landscape","warm","6000 × 4000",20251011),
P("SL-1012","manhattan-skyline","Manhattan Skyline on a Clear Day","City","arif",["manhattan","new york","skyline","city","buildings"],1380,16890,"landscape","blue","6000 × 3730",20250808),
P("SL-1013","modern-house","Modern Multi-Storey House Exterior","Architecture","arif",["house","modern","home","building","real estate"],1120,10340,"landscape","white","6000 × 3870",20250927),
P("SL-1014","white-cottage","White Cottage House in Autumn","Architecture","priya",["cottage","house","autumn","home","fence"],920,6870,"landscape","warm","6000 × 3990",20251019),
P("SL-1015","woman-portrait-yellow","Studio Portrait on a Yellow Background","People","priya",["portrait","woman","studio","yellow","beauty"],780,12610,"square","amber","5000 × 4400",20251108),
P("SL-1016","man-portrait-studio","Studio Portrait of a Young Man","People","priya",["portrait","man","studio","face","headshot"],720,9840,"square","blue","5000 × 4270",20250902),
P("SL-1017","woman-outdoor-portrait","Outdoor Portrait with Long Hair","People","priya",["portrait","woman","outdoor","natural light"],760,8420,"landscape","warm","6000 × 4000",20250816),
P("SL-1018","woman-city-street","Smiling Woman with Glasses on a City Street","People","sakib",["woman","glasses","city","smile","street"],690,11130,"landscape","teal","6000 × 4000",20251031),
P("SL-1019","man-blue-tshirt","Confident Man in a Blue T-Shirt","People","priya",["man","portrait","blue","smile","casual"],640,7260,"portrait","blue","4000 × 6040",20251115),
P("SL-1020","woman-working-laptop","Woman Smiling While Working on a Laptop","Business","sakib",["laptop","woman","remote work","office","smile"],820,15940,"landscape","green","6000 × 4000",20250919),
P("SL-1021","office-meeting-table","Team Meeting Around a Long Office Table","Business","sakib",["meeting","office","team","conference","work"],1080,13270,"landscape","white","6000 × 4000",20251008),
P("SL-1022","team-laptops-top-view","Team Working with Laptops, Top View","Business","sakib",["team","laptop","top view","startup","desk"],990,17560,"landscape","warm","6000 × 4000",20251121),
P("SL-1023","team-planning-meeting","Team Planning Meeting with Sticky Notes","Business","sakib",["planning","meeting","sticky notes","strategy","team"],940,12080,"landscape","amber","6000 × 4000",20250829),
P("SL-1024","healthy-salad-bowl","Healthy Salad Bowl with Fresh Vegetables","Food","nusrat",["salad","healthy","vegetables","bowl","vegan"],680,14820,"landscape","green","6000 × 4000",20251105),
P("SL-1025","fruit-smoothie-bowl","Berry Smoothie Bowl with Fresh Fruit","Food","nusrat",["smoothie","berries","fruit","breakfast","healthy"],710,13690,"landscape","red","6000 × 4000",20251023),
P("SL-1026","waiter-serving-plates","Waiter Serving Plated Dishes","Food","nusrat",["restaurant","waiter","serving","plates","dining"],860,7930,"landscape","warm","6000 × 4000",20250911),
P("SL-1027","lion-resting","Male Lion Resting and Looking at Camera","Animals","tanvir",["lion","wildlife","safari","animal","king"],1320,20140,"square","amber","5500 × 4270",20250714),
P("SL-1028","sleeping-cat-paws","Cat Sleeping with Paws Stretched Out","Animals","rony",["cat","sleeping","pet","paws","cute"],590,22480,"landscape","white","6000 × 4000",20251128),
P("SL-1029","golden-puppies","Two Golden Puppies in a Flower Field","Animals","rony",["puppies","dog","golden retriever","flowers","cute"],650,24610,"square","green","5500 × 4130",20251016),
P("SL-1030","corgi-puppy-indoors","Corgi Puppy Lying on a Rug Indoors","Animals","rony",["corgi","puppy","dog","pet","indoors"],620,18730,"portrait","warm","4000 × 6000",20251112),
P("SL-1031","giraffe-close-up","Giraffe Head Close-Up Against a Soft Sky","Animals","tanvir",["giraffe","wildlife","safari","animal","neck"],1090,9640,"square","amber","5500 × 4400",20250825),
P("SL-1032","elephant-at-sunset","Elephant Standing by Water at Sunset","Animals","tanvir",["elephant","sunset","wildlife","safari","water"],1240,15380,"landscape","amber","6000 × 3730",20250923),
P("SL-1033","abstract-blue-wave","Smooth Abstract Blue Wave Background","Abstract","mehedi",["abstract","blue","wave","background","smooth"],540,16920,"landscape","blue","6000 × 4000",20250630),
P("SL-1034","colourful-glitter-bokeh","Colourful Glitter Bokeh Lights","Abstract","mehedi",["bokeh","glitter","colourful","lights","party","background"],560,14250,"landscape","red","6000 × 4000",20251101)];
const photoById=id=>PHOTOS.find(p=>p.id===id);
const contributorById=id=>CONTRIBUTORS.find(c=>c.id===id);
const COLLECTIONS=[
 {id:"wild-bangladesh",name:"Wild & Green",desc:"Forests, waterfalls and wildlife — the calm side of the catalogue, curated for editorial and tourism campaigns.",cover:"SL-1005",ids:["SL-1005","SL-1004","SL-1002","SL-1027","SL-1032","SL-1031","SL-1001"]},
 {id:"city-lights",name:"City Lights",desc:"Skylines, downtown aerials and dusk towers for fintech, real-estate and travel brands.",cover:"SL-1010",ids:["SL-1010","SL-1011","SL-1012","SL-1009","SL-1018"]},
 {id:"fresh-table",name:"Fresh Table",desc:"Bright food photography for menus, delivery apps and healthy-living content.",cover:"SL-1025",ids:["SL-1025","SL-1024","SL-1026"]},
 {id:"people-who-work",name:"People Who Work",desc:"Real teams, real meetings and honest portraits for corporate storytelling.",cover:"SL-1022",ids:["SL-1022","SL-1021","SL-1023","SL-1020","SL-1018","SL-1019"]},
 {id:"pet-portraits",name:"Pet Portraits",desc:"Cats, puppies and gentle animal portraits that make any feed stop scrolling.",cover:"SL-1029",ids:["SL-1029","SL-1028","SL-1030"]},
 {id:"colour-and-form",name:"Colour & Form",desc:"Abstract waves, bokeh and bold studio colour for backgrounds and packaging.",cover:"SL-1034",ids:["SL-1034","SL-1033","SL-1015","SL-1008"]}];
const PLANS=[
 {id:"credits-25",kind:"credits",name:"Starter Credits",amount:25,price:1990,per:"৳80 per credit",features:["25 credits, valid 12 months","Standard license included","Download any photo size","Use credits any time"]},
 {id:"credits-100",kind:"credits",name:"Studio Credits",amount:100,price:6490,per:"৳65 per credit",pop:true,features:["100 credits, valid 12 months","Standard license included","Download any photo size","Priority support in Bangla & English"]},
 {id:"credits-300",kind:"credits",name:"Agency Credits",amount:300,price:16490,per:"৳55 per credit",features:["300 credits, valid 24 months","Standard license included","Team lightboxes","Dedicated account manager"]},
 {id:"sub-monthly",kind:"subscription",name:"Creator Monthly",amount:30,price:1490,per:"per month",features:["30 downloads every month","Standard license included","Cancel any time","New photos added weekly"]},
 {id:"sub-yearly",kind:"subscription",name:"Creator Yearly",amount:50,price:11990,per:"per year",pop:true,features:["50 downloads every month","Standard license included","Two months free vs monthly","Extended license 30% off"]},
 {id:"sub-team",kind:"subscription",name:"Team Yearly",amount:150,price:34990,per:"per year",features:["150 downloads every month","Up to 5 team seats","Shared lightboxes & licenses","Invoice & VAT documents"]}];
const POSTS=[
 {id:"license-guide",title:"Standard vs Extended License: Which One Do You Need?",cat:"Licensing",date:"18 Dec 2026",read:"5 min read",img:"SL-1021",author:"StockLens Team",body:["Most buyers only ever need a Standard license. It covers websites, social media, presentations, editorial use and print runs up to 500,000 copies — which is more than almost any campaign in Bangladesh will ever print.","An Extended license removes the print-run cap and adds resale rights: merchandise, templates for sale, and products where the photo itself is a major part of the value. If the image goes on a t-shirt you sell, choose Extended. If it goes on your Facebook page, Standard is enough.","Every StockLens purchase records the license type, date and order number in your dashboard, so your team can prove usage rights years later. Export the full list as CSV whenever an auditor or client asks."]},
 {id:"search-tips",title:"7 Search Tricks That Find Better Stock Photos Faster",cat:"Guides",date:"9 Dec 2026",read:"4 min read",img:"SL-1010",author:"Farhana Islam",body:["Start broad, then narrow with filters. A search for 'city' returns everything; adding the dusk colour filter and landscape orientation cuts it to the exact mood most hero banners need.","Use the colour filter when your brand palette is fixed. Teal and amber dominate our current trending searches because they pair well with both light and dark interfaces.","Save anything promising to a lightbox as you go. Comparing ten saved frames side by side in your dashboard is far faster than re-running searches, and you can add the whole lightbox to cart in one click."]},
 {id:"contributor-earnings",title:"How Contributors Earn on StockLens",cat:"Contributors",date:"28 Nov 2026",read:"6 min read",img:"SL-1007",author:"Tanvir Ahmed",body:["Contributors earn 40% of every license sale, paid monthly to bKash, Nagad or bank account once the balance reaches ৳1,000. A single popular nature frame can sell hundreds of times — my mountain lake photo passed 18,000 downloads this year.","Uploads are reviewed within three working days. Sharp focus, honest colour and clean composition pass fastest; heavy filters and visible logos are the most common reasons for rejection.","Use the earnings calculator on the Sell page to model your own numbers before you apply."]},
 {id:"food-photo-tips",title:"Food Photos That Make People Hungry",cat:"Photography",date:"17 Nov 2026",read:"5 min read",img:"SL-1025",author:"Nusrat Jahan",body:["Natural window light beats any flash for food. Shoot at a 45-degree angle for bowls, straight overhead for flat lays, and keep one hero colour in the frame.","Fresh herbs and a light mist of water make dishes look just-served. Buyers notice: our top food downloads all share bright, honest colour rather than heavy saturation.","Leave negative space on one side — designers need room for headlines, and photos with copy space sell noticeably more."]},
 {id:"dhaka-skyline",title:"Shooting Dhaka's Changing Skyline",cat:"Stories",date:"3 Nov 2026",read:"7 min read",img:"SL-1011",author:"Arif Chowdhury",body:["Dhaka's skyline changes every season. New towers in Gulshan and Uttara sit beside the old city, and the best frames catch both in one view.","Golden hour from a rooftop gives the warm dusk tones buyers love, while blue hour makes office windows glow. I plan city shoots around those two twenty-minute windows.","City and architecture remain our fastest-growing categories, driven by real-estate and fintech marketing teams."]},
 {id:"pet-portraits",title:"Pet Portraits: Patience, Treats and Eye Level",cat:"Photography",date:"21 Oct 2026",read:"4 min read",img:"SL-1029",author:"Rony Das",body:["Get down to the animal's eye level. A puppy photographed from standing height looks small; at eye level, the same puppy fills the frame and the story.","Keep sessions short, use treats, and focus on the nearest eye. Soft morning light in a field gave us our most-downloaded pet photo this year.","Pet content is the most shared category on social media, which is why brands license it so heavily."]}];
const TESTIMONIALS=[
 {name:"Sharmin Akter",role:"Marketing Lead, Dhaka food-delivery startup",text:"We license all our menu and campaign photos from StockLens. Paying with bKash and downloading in the same minute fits how our team actually works.",stars:5},
 {name:"Imran Hossain",role:"Freelance designer, Chattogram",text:"The colour and orientation filters are the real deal. I find a hero image that matches a client's palette in two minutes instead of twenty.",stars:5},
 {name:"Tanvir Ahmed",role:"StockLens contributor since 2020",text:"My nature portfolio earns every month, paid straight to bKash. The 40% royalty and honest download counts keep me uploading.",stars:5},
 {name:"Rifat Karim",role:"Agency owner, Sylhet",text:"License records in the dashboard saved us during a client audit. One CSV export and every usage right was documented.",stars:4}];
const FAQS=[
 ["What does a Standard license cover?","Websites, social media, apps, presentations, editorial articles and print up to 500,000 copies. It does not cover resale products such as merchandise or templates for sale — choose Extended for those."],
 ["How do I pay?","bKash, Nagad or any Bangladeshi bank card at checkout. Prices are in taka (৳) with no hidden fees. Use promo code LENS15 for 15% off your first order."],
 ["When can I download my photos?","Immediately after checkout. Download buttons appear on the confirmation page and stay in your dashboard under Licenses, forever."],
 ["Can I use a photo more than once?","Yes. A license is royalty-free: pay once and reuse the photo across your own projects within the license terms, with no extra fees per use."],
 ["How do credits work?","Credit packs are prepaid balance for licensing photos. Credits stay valid for 12–24 months depending on the pack, and every photo shows its credit price next to the taka price."],
 ["How much do contributors earn?","40% of every license sale, paid monthly via bKash, Nagad or bank transfer once your balance reaches ৳1,000. Apply on the Sell page."],
 ["What if a photo does not fit my project?","Unused licenses can be refunded within 14 days. Contact support with your order ID and we will process it to your original payment method."],
 ["Do you offer team accounts?","The Team Yearly plan includes up to 5 seats with shared lightboxes and a single license record for the whole team."]];

/* ---------------- state helpers ---------------- */
const users=()=>store.get("users",[]);
const session=()=>store.get("session",null);
const currentUser=()=>users().find(u=>u.email===session())||null;
const cart=()=>store.get("cart",[]);
const lightboxes=()=>store.get("lightboxes",[{id:"lb-main",name:"My Lightbox",items:[]}]);
const orders=()=>store.get("orders",[]);
const myOrders=()=>{const u=currentUser();return u?orders().filter(o=>o.email===u.email):[]};
const ownedLicenses=()=>myOrders().flatMap(o=>o.items.filter(i=>i.photoId).map(i=>({...i,orderId:o.id,date:o.date})));
const ownsPhoto=id=>ownedLicenses().some(l=>l.photoId===id);
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}
 t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3200)}
async function hashPassword(password,salt){
 const text=salt+"::"+password;
 if(crypto&&crypto.subtle){const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}
 let h1=0x811c9dc5,h2=0x01000193;for(let r=0;r<5000;r++)for(let i=0;i<text.length;i++){h1=Math.imul(h1^text.charCodeAt(i),0x01000193);h2=Math.imul(h2+text.charCodeAt(i)+r,0x85ebca6b)}
 return (h1>>>0).toString(16)+(h2>>>0).toString(16)}
const newSalt=()=>[...crypto.getRandomValues(new Uint8Array(12))].map(b=>b.toString(16).padStart(2,"0")).join("");
const refCode=p=>p+"-"+Math.random().toString(36).slice(2,8).toUpperCase();
const initials=n=>n.split(/\s+/).map(w=>w[0]).slice(0,2).join("").toUpperCase();
const stars=n=>"★".repeat(n)+"☆".repeat(5-n);

/* ---------------- cart & lightbox actions ---------------- */
function addToCart(item){
 const c=cart();const key=i=>(i.photoId||i.planId)+"|"+(i.license||"")+"|"+(i.size||"");
 if(c.some(i=>key(i)===key(item))){toast("Already in your cart — open the cart to check out.");updateBadges();return}
 c.push(item);store.set("cart",c);updateBadges();toast("Added to cart: "+item.title)}
function photoCartItem(p,license,size){
 const sizeFactor={"Web 1200px":0.8,"Print 3000px":1,"Original full size":1.4}[size||"Print 3000px"];
 const base=license==="Extended"?Math.round(p.price*3.2/10)*10:p.price;
 return {photoId:p.id,title:p.title,file:p.file,license:license||"Standard",size:size||"Print 3000px",price:Math.round(base*sizeFactor/10)*10}}
function saveToLightbox(photoId){
 const lbs=lightboxes();const lb=lbs[0];
 if(lb.items.includes(photoId)){lb.items=lb.items.filter(i=>i!==photoId);store.set("lightboxes",lbs);toast("Removed from "+lb.name)}
 else{lb.items.push(photoId);store.set("lightboxes",lbs);toast("Saved to "+lb.name)}
 updateBadges();refreshSaveButtons()}
function inLightbox(id){return lightboxes().some(lb=>lb.items.includes(id))}
function refreshSaveButtons(){$$("[data-save]").forEach(b=>{const on=inLightbox(b.dataset.save);b.classList.toggle("saved",on);b.title=on?"Saved — click to remove":"Save to lightbox"})}
function updateBadges(){
 const cc=$("#cart-count"),lc=$("#lb-count");
 if(cc){cc.textContent=cart().length;cc.style.display=cart().length?"flex":"none"}
 const n=lightboxes().reduce((s,lb)=>s+lb.items.length,0);
 if(lc){lc.textContent=n;lc.style.display=n?"flex":"none"}}

/* ---------------- chrome ---------------- */
function applyTheme(){document.documentElement.dataset.theme=store.get("theme","light")}
function header(page){
 const u=currentUser();
 const links=[["index.html","Home"],["browse.html","Browse"],["collections.html","Collections"],["contributors.html","Contributors"],["pricing.html","Pricing"],["sell.html","Sell Photos"],["blog.html","Journal"]];
 return `<header class="site"><div class="wrap nav">
  <a class="logo" href="index.html"><span class="lens"></span>Stock<em>Lens</em></a>
  <button class="iconbtn burger" id="burger" aria-label="Menu">☰</button>
  <nav id="mainnav">${links.map(([h,t])=>`<a href="${h}" class="${page===h?"on":""}">${t}</a>`).join("")}</nav>
  <div class="sp"></div>
  <button class="iconbtn" id="theme-btn" title="Toggle dark / light theme" aria-label="Toggle theme">${store.get("theme","light")==="dark"?"☀":"☾"}</button>
  <a class="iconbtn" href="dashboard.html#lightboxes" title="My lightboxes" aria-label="Lightboxes">▦<span class="badge" id="lb-count"></span></a>
  <a class="iconbtn" href="cart.html" title="Cart" aria-label="Cart">🛒<span class="badge" id="cart-count"></span></a>
  ${u?`<div class="userbox"><a href="dashboard.html" style="display:flex;align-items:center;gap:9px"><span class="avatar">${esc(initials(u.name))}</span><span class="hide-m" style="color:var(--text);font-weight:600">${esc(u.name.split(" ")[0])}</span></a>
       <button class="btn ghost sm" id="logout-btn">Log out</button></div>`
     :`<a class="btn ghost sm hide-m" href="login.html">Log in</a><a class="btn sm" href="signup.html">Sign up free</a>`}
 </div></header>`}
function footer(){
 return `<footer class="site"><div class="wrap">
  <div class="cols">
   <div><a class="logo" href="index.html" style="color:#fff!important"><span class="lens"></span>Stock<em>Lens</em></a>
    <p style="margin-top:14px;max-width:340px">Bangladesh's friendly stock photo marketplace. License world-class photography in taka, pay with bKash or Nagad, download in seconds.</p>
    <p style="margin-top:12px">House 12, Road 5, Dhanmondi, Dhaka 1205<br>support@stocklens.com.bd · +880 1700-000000</p></div>
   <div><h4>Discover</h4><a href="browse.html">Browse photos</a><a href="collections.html">Collections</a><a href="contributors.html">Contributors</a><a href="pricing.html">Pricing &amp; credits</a><a href="blog.html">Journal</a></div>
   <div><h4>Company</h4><a href="about.html">About StockLens</a><a href="sell.html">Sell your photos</a><a href="contact.html">Contact us</a><a href="faq.html">FAQ</a></div>
   <div><h4>Your account</h4><a href="signup.html">Create account</a><a href="login.html">Log in</a><a href="dashboard.html">Dashboard</a><a href="cart.html">Cart</a><a href="forgot.html">Forgot password</a></div>
  </div>
  <div class="copy"><span>© 2026 StockLens Ltd. All photographs licensed from their contributors.</span><span>Standard &amp; Extended licenses · Pay in ৳ · bKash / Nagad / Card</span></div>
 </div></footer>`}
function mountChrome(page){
 applyTheme();
 document.body.insertAdjacentHTML("afterbegin",header(page));
 document.body.insertAdjacentHTML("beforeend",footer());
 $("#burger").onclick=()=>$("#mainnav").classList.toggle("open");
 $("#theme-btn").onclick=()=>{const next=store.get("theme","light")==="dark"?"light":"dark";store.set("theme",next);applyTheme();$("#theme-btn").textContent=next==="dark"?"☀":"☾";toast(next==="dark"?"Dark theme on":"Light theme on")};
 const lo=$("#logout-btn");if(lo)lo.onclick=()=>{store.set("session",null);toast("Logged out. See you soon!");setTimeout(()=>location.href="index.html",600)};
 updateBadges()}

/* ---------------- photo cards & quick view ---------------- */
function photoCard(p){
 const c=contributorById(p.by);
 return `<article class="pcard">
  <div class="ph" data-open="${p.id}"><img src="images/${p.file}.jpg" alt="${esc(p.title)}" loading="lazy">
   <div class="acts">
    <button class="act" data-save="${p.id}" title="Save to lightbox" aria-label="Save to lightbox">▦</button>
    <button class="act" data-cart="${p.id}" title="Add to cart" aria-label="Add to cart">🛒</button>
    <button class="act" data-quick="${p.id}" title="Quick view" aria-label="Quick view">👁</button>
   </div></div>
  <div class="meta"><span class="tag">${p.cat} · ${p.id}</span>
   <h3><a href="photo.html?id=${p.id}" style="color:var(--text)">${esc(p.title)}</a></h3>
   <div class="row"><a class="small muted" href="contributor.html?id=${c.id}">by ${esc(c.name)}</a><span class="price">${taka(p.price)}</span></div>
   <div class="row small muted"><span>⬇ ${p.dl.toLocaleString()} downloads</span><span>${p.credits} credits</span></div>
  </div></article>`}
function bindCards(root=document){
 root.querySelectorAll("[data-save]").forEach(b=>b.onclick=e=>{e.stopPropagation();saveToLightbox(b.dataset.save)});
 root.querySelectorAll("[data-cart]").forEach(b=>b.onclick=e=>{e.stopPropagation();addToCart(photoCartItem(photoById(b.dataset.cart)))});
 root.querySelectorAll("[data-quick]").forEach(b=>b.onclick=e=>{e.stopPropagation();quickView(b.dataset.quick)});
 root.querySelectorAll("[data-open]").forEach(d=>d.onclick=()=>location.href="photo.html?id="+d.dataset.open);
 refreshSaveButtons()}
function quickView(id){
 const p=photoById(id),c=contributorById(p.by);
 const bg=document.createElement("div");bg.className="modal-bg";
 bg.innerHTML=`<div class="modal" role="dialog" aria-label="Quick view">
  <img class="qv" src="images/${p.file}.jpg" alt="${esc(p.title)}">
  <div style="display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-top:16px">
   <div><span class="tag">${p.cat} · ${p.id} · ${p.dim} px</span><h3 style="margin:4px 0">${esc(p.title)}</h3>
   <p class="muted small">by <a href="contributor.html?id=${c.id}">${esc(c.name)}</a> · ${p.dl.toLocaleString()} downloads · Tags: ${p.tags.join(", ")}</p></div>
   <div style="text-align:right"><div class="price" style="font-size:1.4rem">${taka(p.price)}</div><div class="small muted">Standard license · ${p.credits} credits</div></div>
  </div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
   <button class="btn" id="qv-cart">🛒 Add to cart</button>
   <button class="btn ghost" id="qv-save">▦ Save to lightbox</button>
   <a class="btn ghost" href="photo.html?id=${p.id}">Full details &amp; licenses</a>
   <button class="btn ghost" id="qv-close" style="margin-left:auto">Close ✕</button>
  </div></div>`;
 document.body.appendChild(bg);
 bg.onclick=e=>{if(e.target===bg)bg.remove()};
 $("#qv-close").onclick=()=>bg.remove();
 $("#qv-cart").onclick=()=>addToCart(photoCartItem(p));
 $("#qv-save").onclick=()=>saveToLightbox(p.id);
 document.addEventListener("keydown",function escKey(e){if(e.key==="Escape"){bg.remove();document.removeEventListener("keydown",escKey)}})}
const catCover={Nature:"SL-1001",City:"SL-1010",People:"SL-1015",Food:"SL-1025",Business:"SL-1022",Travel:"SL-1006",Animals:"SL-1029",Architecture:"SL-1013",Abstract:"SL-1034"};
const colourDot={teal:"#0e7a67",blue:"#2b6cb0",green:"#38a169",amber:"#f2a81d",warm:"#c05621",red:"#c53030",white:"#e2e8f0"};
function searchPhotos(q){
 q=(q||"").trim().toLowerCase();if(!q)return PHOTOS.slice();
 return PHOTOS.filter(p=>(p.title+" "+p.cat+" "+p.tags.join(" ")+" "+contributorById(p.by).name).toLowerCase().includes(q))}

/* ---------------- pages ---------------- */
const app=()=>$("#app");
const params=()=>new URLSearchParams(location.search);
function pageIndex(){
 const trending=[...PHOTOS].sort((a,b)=>b.dl-a.dl).slice(0,12);
 const spot=contributorById("tanvir");
 app().innerHTML=`
 <div class="hero"><div class="bg"><img src="images/mountain-lake-reflection.jpg" alt="Mountain lake at sunset"></div>
  <div class="wrap"><div class="inner">
   <h1>Stock photos that feel like Bangladesh — and the whole world.</h1>
   <p class="lead">License ${PHOTOS.length*137}+ hand-reviewed photographs from local and global contributors. Prices in taka, payment by bKash, Nagad or card, instant download.</p>
   <form class="searchbar" id="hero-search">
    <input id="hero-q" type="search" aria-label="Search photos" autocomplete="off">
    <select id="hero-cat" aria-label="Category"><option value="">All categories</option>${CATS.map(c=>`<option>${c}</option>`).join("")}</select>
    <button class="btn amber" type="submit">Search</button>
   </form>
   <div class="trend"><span>Trending:</span>${["mountain","city skyline","puppies","healthy food","team meeting","beach","portrait"].map(t=>`<a class="chip" href="browse.html?q=${encodeURIComponent(t)}">${t}</a>`).join("")}</div>
  </div></div></div>
 <section><div class="wrap">
  <div class="sec-head"><div><h2>Browse by category</h2><p class="muted">Nine curated categories, reviewed by our Dhaka editorial team.</p></div>
  <a class="btn ghost" href="browse.html">View all photos →</a></div>
  <div class="catgrid">${CATS.map(c=>{const p=photoById(catCover[c]);const n=PHOTOS.filter(x=>x.cat===c).length;
    return `<div class="catcard" data-cat="${c}"><img src="images/${p.file}.jpg" alt="${c}"><span>${c}<br><small style="font-weight:500">${n} featured photos</small></span></div>`}).join("")}</div>
 </div></section>
 <section style="padding-top:0"><div class="wrap">
  <div class="sec-head"><div><h2>Trending this week</h2><p class="muted">Most downloaded by designers, agencies and publishers.</p></div>
  <div class="filters" id="home-chips" style="margin:0"><button class="chip on" data-f="">All</button>${CATS.slice(0,6).map(c=>`<button class="chip" data-f="${c}">${c}</button>`).join("")}</div></div>
  <div class="masonry" id="home-grid">${trending.map(photoCard).join("")}</div>
 </div></section>
 <section style="padding-top:0"><div class="wrap">
  <div class="stats">
   <div class="card"><div class="num" data-count="4658">0</div><p class="muted">Curated photos</p></div>
   <div class="card"><div class="num" data-count="312">0</div><p class="muted">Contributors</p></div>
   <div class="card"><div class="num" data-count="98400">0</div><p class="muted">Downloads delivered</p></div>
   <div class="card"><div class="num" data-count="12400">0</div><p class="muted">Happy customers</p></div>
  </div></div></section>
 <section style="padding-top:0"><div class="wrap">
  <div class="sec-head"><div><h2>Curated collections</h2><p class="muted">Ready-made sets for campaigns, menus and brand stories.</p></div>
  <a class="btn ghost" href="collections.html">All collections →</a></div>
  <div class="grid3">${COLLECTIONS.slice(0,3).map(collectionCard).join("")}</div>
 </div></section>
 <section style="padding-top:0"><div class="wrap"><div class="band">
  <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:28px;align-items:center" class="band-grid">
   <div><span class="tag" style="color:var(--amber2)">Contributor spotlight</span>
    <h2 style="margin:8px 0">${esc(spot.name)} — ${esc(spot.specialty)}</h2>
    <p style="opacity:.92">${esc(spot.bio)}</p>
    <p style="margin:14px 0 20px;opacity:.92">Earning 40% royalty on every license, paid monthly to bKash.</p>
    <a class="btn amber" href="contributor.html?id=${spot.id}">View portfolio</a>
    <a class="btn ghost" href="sell.html">Become a contributor</a></div>
   <img src="images/elephant-at-sunset.jpg" alt="Elephant at sunset" style="border-radius:16px;height:280px;width:100%;object-fit:cover">
  </div></div></div></section>
 <section style="padding-top:0"><div class="wrap">
  <div class="sec-head"><div><h2>Simple pricing in taka</h2><p class="muted">Pay per photo, buy credits, or subscribe. Promo code <strong>LENS15</strong> takes 15% off your first order.</p></div>
  <a class="btn ghost" href="pricing.html">Compare all plans →</a></div>
  <div class="grid3">${PLANS.filter(p=>p.pop||p.id==="credits-25").map(planCard).join("")}</div>
 </div></section>
 <section style="padding-top:0"><div class="wrap">
  <h2 style="margin-bottom:22px">Loved by teams across Bangladesh</h2>
  <div class="grid2">${TESTIMONIALS.map(t=>`<div class="card"><div style="color:var(--amber);font-size:1.1rem">${stars(t.stars)}</div>
   <p style="margin:10px 0">“${esc(t.text)}”</p><strong>${esc(t.name)}</strong><div class="muted small">${esc(t.role)}</div></div>`).join("")}</div>
 </div></section>`;
 $("#hero-q").setAttribute("aria-label","Search photos");
 $("#hero-search").onsubmit=e=>{e.preventDefault();const q=$("#hero-q").value.trim(),c=$("#hero-cat").value;
  location.href="browse.html?"+new URLSearchParams({...(q?{q}:{}) ,...(c?{cat:c}:{})})};
 $$("[data-cat]").forEach(el=>el.onclick=()=>location.href="browse.html?cat="+encodeURIComponent(el.dataset.cat));
 $$("#home-chips .chip").forEach(ch=>ch.onclick=()=>{
  $$("#home-chips .chip").forEach(x=>x.classList.remove("on"));ch.classList.add("on");
  const list=(ch.dataset.f?PHOTOS.filter(p=>p.cat===ch.dataset.f):trending).slice(0,12);
  $("#home-grid").innerHTML=list.map(photoCard).join("");bindCards($("#home-grid"))});
 bindCards();bindPlanButtons();
 const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;io.unobserve(en.target);
  const end=+en.target.dataset.count;let cur=0;const step=Math.max(1,Math.round(end/50));
  const t=setInterval(()=>{cur+=step;if(cur>=end){cur=end;clearInterval(t)}en.target.textContent=cur.toLocaleString()+"+"},24)}),{threshold:.4});
 $$("[data-count]").forEach(el=>io.observe(el))}

function collectionCard(col){
 const cover=photoById(col.cover);
 return `<div class="collcard" data-coll="${col.id}"><img src="images/${cover.file}.jpg" alt="${esc(col.name)}">
  <div class="cap"><h3>${esc(col.name)}</h3><p class="small" style="opacity:.92">${col.ids.length} photos · from ${taka(Math.min(...col.ids.map(id=>photoById(id).price)))}</p></div></div>`}
function planCard(p){
 return `<div class="card plan ${p.pop?"pop":""}">${p.pop?'<span class="pop-tag">MOST POPULAR</span>':""}
  <h3>${esc(p.name)}</h3><p class="muted small">${p.kind==="credits"?p.amount+" credits":"Subscription · "+p.amount+" downloads/month"}</p>
  <div class="amt">${taka(p.price)} <span class="small muted" style="font-weight:500">${esc(p.per)}</span></div>
  <ul>${p.features.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>
  <button class="btn ${p.pop?"amber":""}" data-plan="${p.id}" style="width:100%;justify-content:center">Add to cart</button></div>`}
function bindPlanButtons(root=document){
 root.querySelectorAll("[data-plan]").forEach(b=>b.onclick=()=>{const p=PLANS.find(x=>x.id===b.dataset.plan);
  addToCart({planId:p.id,title:p.name+" ("+(p.kind==="credits"?p.amount+" credits":p.amount+" downloads/month")+")",license:p.kind==="credits"?"Credit pack":"Subscription",price:p.price})});
 root.querySelectorAll("[data-coll]").forEach(el=>el.onclick=()=>location.href="collection.html?id="+el.dataset.coll)}

function pageBrowse(){
 const q0=params().get("q")||"",cat0=params().get("cat")||"";
 app().innerHTML=`<section style="padding-top:34px"><div class="wrap">
  <h1 style="font-size:2.2rem">Browse stock photos</h1>
  <p class="muted" style="margin:8px 0 22px">Search the catalogue, filter by category, orientation and colour, then license in taka.</p>
  <div class="toolbar">
   <div class="grow"><input id="f-q" type="search" value="${esc(q0)}" aria-label="Search photos"></div>
   <select id="f-sort" style="width:auto" aria-label="Sort">
    <option value="popular">Most downloaded</option><option value="newest">Newest first</option>
    <option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option>
    <option value="title">Title A–Z</option></select>
   <button class="btn ghost sm" id="view-toggle">☰ List view</button>
  </div>
  <div class="filters"><span class="lbl">Category</span>
   <button class="chip ${!cat0?"on":""}" data-catf="">All</button>
   ${CATS.map(c=>`<button class="chip ${cat0===c?"on":""}" data-catf="${c}">${c}</button>`).join("")}</div>
  <div class="filters"><span class="lbl">Orientation</span>
   ${["","landscape","portrait","square"].map(o=>`<button class="chip ${o===""?"on":""}" data-ori="${o}">${o?o[0].toUpperCase()+o.slice(1):"Any"}</button>`).join("")}
   <span class="lbl" style="margin-left:14px">Colour</span>
   <button class="chip on" data-col="">Any</button>
   ${Object.keys(colourDot).map(c=>`<button class="chip" data-col="${c}"><span class="dot" style="background:${colourDot[c]}"></span>${c}</button>`).join("")}
  </div>
  <p class="muted" id="result-count" style="margin-bottom:16px"></p>
  <div id="results"><div class="masonry" id="browse-grid"></div></div>
 </div></section>`;
 const state={q:q0,cat:cat0,ori:"",col:"",sort:"popular",list:store.get("browseView","grid")==="list"};
 function render(){
  let list=searchPhotos(state.q);
  if(state.cat)list=list.filter(p=>p.cat===state.cat);
  if(state.ori)list=list.filter(p=>p.ori===state.ori);
  if(state.col)list=list.filter(p=>p.col===state.col);
  const sorts={popular:(a,b)=>b.dl-a.dl,newest:(a,b)=>b.added-a.added,"price-low":(a,b)=>a.price-b.price,"price-high":(a,b)=>b.price-a.price,title:(a,b)=>a.title.localeCompare(b.title)};
  list.sort(sorts[state.sort]);
  $("#result-count").textContent=list.length+" photo"+(list.length===1?"":"s")+" found"+(state.q?` for “${state.q}”`:"")+(state.cat?" in "+state.cat:"");
  $("#results").className=state.list?"listview":"";
  $("#view-toggle").textContent=state.list?"▦ Grid view":"☰ List view";
  $("#browse-grid").innerHTML=list.length?list.map(photoCard).join(""):
   `<div class="empty" style="column-span:all"><div class="big">🔍</div><h3>No photos match those filters</h3>
    <p>Try a shorter keyword or clear a filter.</p><br><button class="btn" id="clear-filters">Clear all filters</button></div>`;
  bindCards($("#browse-grid"));
  const cf=$("#clear-filters");if(cf)cf.onclick=()=>location.href="browse.html"}
 $("#f-q").oninput=e=>{state.q=e.target.value;render()};
 $("#f-sort").onchange=e=>{state.sort=e.target.value;render()};
 $("#view-toggle").onclick=()=>{state.list=!state.list;store.set("browseView",state.list?"list":"grid");render()};
 const wire=(attr,key)=>$$(`[data-${attr}]`).forEach(b=>b.onclick=()=>{
   $$(`[data-${attr}]`).forEach(x=>x.classList.remove("on"));b.classList.add("on");state[key]=b.dataset[attr];render()});
 wire("catf","cat");wire("ori","ori");wire("col","col");
 render()}

function pagePhoto(){
 const p=photoById(params().get("id"))||PHOTOS[0];
 const c=contributorById(p.by);
 const similar=PHOTOS.filter(x=>x.cat===p.cat&&x.id!==p.id).concat(PHOTOS.filter(x=>x.cat!==p.cat&&x.col===p.col)).slice(0,4);
 const owned=ownsPhoto(p.id);
 app().innerHTML=`<section style="padding-top:30px"><div class="wrap">
  <p class="small muted" style="margin-bottom:16px"><a href="browse.html">Browse</a> › <a href="browse.html?cat=${p.cat}">${p.cat}</a> › ${esc(p.title)}</p>
  <div class="detail">
   <div>
    <div class="preview"><img src="images/${p.file}.jpg" alt="${esc(p.title)}">
     <div class="watermark" aria-hidden="true">${"<div>StockLens · StockLens · StockLens</div>".repeat(5)}</div></div>
    <p class="small muted" style="margin-top:10px">Preview carries a light StockLens watermark. Licensed downloads are clean, full-resolution files.</p>
    <div class="card" style="margin-top:20px"><h3>Photo details</h3>
     <table>
      <tr><th>Photo ID</th><td>${p.id}</td><th>Category</th><td>${p.cat}</td></tr>
      <tr><th>Dimensions</th><td>${p.dim} px</td><th>Orientation</th><td style="text-transform:capitalize">${p.ori}</td></tr>
      <tr><th>Downloads</th><td>${p.dl.toLocaleString()}</td><th>Dominant colour</th><td style="text-transform:capitalize"><span class="dot" style="background:${colourDot[p.col]}"></span> ${p.col}</td></tr>
      <tr><th>Keywords</th><td colspan="3">${p.tags.map(t=>`<a class="chip" style="margin:2px" href="browse.html?q=${encodeURIComponent(t)}">${esc(t)}</a>`).join("")}</td></tr>
     </table></div>
   </div>
   <aside>
    <span class="tag">${p.cat} · ${p.id}</span>
    <h1 style="font-size:1.9rem;margin:6px 0 10px">${esc(p.title)}</h1>
    <p class="muted">by <a href="contributor.html?id=${c.id}"><strong>${esc(c.name)}</strong></a> · ${esc(c.city)} · ⬇ ${p.dl.toLocaleString()} downloads</p>
    <div class="card" style="margin-top:20px">
     <h3 style="margin-bottom:14px">Choose your license</h3>
     <label class="licopt on" data-lic="Standard"><input type="radio" name="lic" value="Standard" checked>
      <span style="flex:1"><strong>Standard license</strong><br><span class="small muted">Web, social, editorial &amp; print up to 500,000 copies.</span></span>
      <strong class="price" data-price="Standard"></strong></label>
     <label class="licopt" data-lic="Extended"><input type="radio" name="lic" value="Extended">
      <span style="flex:1"><strong>Extended license</strong><br><span class="small muted">Unlimited print run + resale &amp; merchandise rights.</span></span>
      <strong class="price" data-price="Extended"></strong></label>
     <label style="margin-top:8px">Download size</label>
     <div class="sizeopts">${["Web 1200px","Print 3000px","Original full size"].map((s,i)=>`<button class="chip ${i===1?"on":""}" data-size="${s}">${s}</button>`).join("")}</div>
     <p class="small muted" id="credit-note"></p>
     ${owned?`<a class="btn amber" style="width:100%;justify-content:center;margin-top:14px" href="images/${p.file}.jpg" download="${p.file}.jpg">⬇ Download licensed file</a>
       <p class="small" style="color:var(--emerald);margin-top:10px">✓ You own a license for this photo. It also lives in your <a href="dashboard.html">dashboard</a>.</p>`
      :`<button class="btn" id="add-cart" style="width:100%;justify-content:center;margin-top:14px">🛒 Add to cart</button>
        <button class="btn amber" id="buy-now" style="width:100%;justify-content:center;margin-top:10px">Buy now</button>`}
     <button class="btn ghost" id="save-lb" style="width:100%;justify-content:center;margin-top:10px">▦ Save to lightbox</button>
     <p class="small muted" style="margin-top:14px">Pay with bKash, Nagad or card. Promo <strong>LENS15</strong> = 15% off at checkout. 14-day refund on unused licenses.</p>
    </div>
    <div class="card" style="margin-top:18px;display:flex;gap:14px;align-items:center">
     <span class="avatar" style="width:52px;height:52px;font-size:1.1rem">${esc(initials(c.name))}</span>
     <div><strong>${esc(c.name)}</strong><div class="small muted">${esc(c.specialty)} · ${c.followers.toLocaleString()} followers</div>
     <a class="small" href="contributor.html?id=${c.id}">View full portfolio →</a></div>
    </div>
   </aside>
  </div>
  <h2 style="margin:44px 0 20px">Similar photos</h2>
  <div class="masonry">${similar.map(photoCard).join("")}</div>
 </div></section>`;
 let license="Standard",size="Print 3000px";
 function refreshPrices(){
  $$("[data-price]").forEach(el=>{el.textContent=taka(photoCartItem(p,el.dataset.price,size).price)});
  $("#credit-note").textContent="Or license with "+p.credits+" credits ("+license+" license, "+size+")."}
 $$(".licopt").forEach(el=>el.onclick=()=>{license=el.dataset.lic;
  $$(".licopt").forEach(x=>x.classList.toggle("on",x===el));refreshPrices()});
 $$("[data-size]").forEach(b=>b.onclick=()=>{size=b.dataset.size;
  $$("[data-size]").forEach(x=>x.classList.toggle("on",x===b));refreshPrices()});
 refreshPrices();
 const ac=$("#add-cart");if(ac)ac.onclick=()=>addToCart(photoCartItem(p,license,size));
 const bn=$("#buy-now");if(bn)bn.onclick=()=>{addToCart(photoCartItem(p,license,size));location.href="checkout.html"};
 $("#save-lb").onclick=()=>saveToLightbox(p.id);
 bindCards()}

function pageCollections(){
 app().innerHTML=`<section style="padding-top:34px"><div class="wrap">
  <h1 style="font-size:2.2rem">Curated collections</h1>
  <p class="muted" style="margin:8px 0 26px">Hand-picked sets by our editors. License a whole collection or pick single frames.</p>
  <div class="grid3">${COLLECTIONS.map(collectionCard).join("")}</div>
  <div class="grid3" style="margin-top:20px">${COLLECTIONS.map(col=>`<div class="card"><h3>${esc(col.name)}</h3>
   <p class="muted" style="margin:8px 0">${esc(col.desc)}</p>
   <p class="small muted">${col.ids.length} photos · total value ${taka(col.ids.reduce((s,id)=>s+photoById(id).price,0))}</p>
   <a class="btn ghost sm" style="margin-top:12px" href="collection.html?id=${col.id}">Open collection</a></div>`).join("")}</div>
 </div></section>`;
 bindPlanButtons()}
function pageCollection(){
 const col=COLLECTIONS.find(c=>c.id===params().get("id"))||COLLECTIONS[0];
 const photos=col.ids.map(photoById);
 const total=photos.reduce((s,p)=>s+p.price,0);
 app().innerHTML=`<section style="padding-top:34px"><div class="wrap">
  <p class="small muted"><a href="collections.html">Collections</a> › ${esc(col.name)}</p>
  <div class="sec-head" style="margin-top:10px"><div><h1 style="font-size:2.2rem">${esc(col.name)}</h1>
   <p class="muted" style="max-width:640px;margin-top:6px">${esc(col.desc)}</p>
   <p class="small muted" style="margin-top:8px">${photos.length} photos · Standard licenses total ${taka(total)}</p></div>
   <div style="display:flex;gap:10px;flex-wrap:wrap">
    <button class="btn" id="coll-cart">🛒 Add all to cart</button>
    <button class="btn ghost" id="coll-save">▦ Save all to lightbox</button></div></div>
  <div class="masonry">${photos.map(photoCard).join("")}</div>
  <h2 style="margin:40px 0 18px">More collections</h2>
  <div class="grid3">${COLLECTIONS.filter(c=>c.id!==col.id).slice(0,3).map(collectionCard).join("")}</div>
 </div></section>`;
 $("#coll-cart").onclick=()=>{photos.forEach(p=>{const c=cart();
   if(!c.some(i=>i.photoId===p.id&&i.license==="Standard")){c.push(photoCartItem(p));store.set("cart",c)}});
  updateBadges();toast(photos.length+" photos added to cart ("+taka(total)+" total)")};
 $("#coll-save").onclick=()=>{const lbs=lightboxes();
  photos.forEach(p=>{if(!lbs[0].items.includes(p.id))lbs[0].items.push(p.id)});
  store.set("lightboxes",lbs);updateBadges();refreshSaveButtons();toast("Saved "+photos.length+" photos to "+lbs[0].name)};
 bindCards();bindPlanButtons()}
function contributorCard(c){
 const mine=PHOTOS.filter(p=>p.by===c.id);
 const dl=mine.reduce((s,p)=>s+p.dl,0);
 return `<div class="card" style="text-align:center">
  <span class="avatar" style="width:72px;height:72px;font-size:1.5rem;margin:0 auto">${esc(initials(c.name))}</span>
  <h3 style="margin-top:14px">${esc(c.name)}</h3>
  <p class="muted small">${esc(c.specialty)} · ${esc(c.city)}</p>
  <p class="small" style="margin:10px 0">${mine.length} featured photos · ${dl.toLocaleString()} downloads<br>${c.followers.toLocaleString()} followers · since ${c.since}</p>
  <a class="btn ghost sm" href="contributor.html?id=${c.id}">View portfolio</a></div>`}
function pageContributors(){
 app().innerHTML=`<section style="padding-top:34px"><div class="wrap">
  <h1 style="font-size:2.2rem">Our contributors</h1>
  <p class="muted" style="margin:8px 0 22px">Photographers across Bangladesh earning 40% royalty on every license.</p>
  <div class="toolbar"><div class="grow"><input id="c-q" type="search" aria-label="Search contributors"></div>
   <select id="c-sort" style="width:auto" aria-label="Sort contributors">
    <option value="followers">Most followers</option><option value="downloads">Most downloads</option>
    <option value="name">Name A–Z</option><option value="since">Longest serving</option></select></div>
  <div class="grid3" id="c-grid"></div>
  <div class="band" style="margin-top:36px"><h2>Your photos could be here</h2>
   <p style="opacity:.92;margin:8px 0 18px">Join 312 contributors licensing work through StockLens. Apply in five minutes.</p>
   <a class="btn amber" href="sell.html">Start selling</a></div>
 </div></section>`;
 function render(){
  const q=$("#c-q").value.toLowerCase(),sort=$("#c-sort").value;
  let list=CONTRIBUTORS.filter(c=>(c.name+" "+c.specialty+" "+c.city).toLowerCase().includes(q));
  const dl=c=>PHOTOS.filter(p=>p.by===c.id).reduce((s,p)=>s+p.dl,0);
  list.sort({followers:(a,b)=>b.followers-a.followers,downloads:(a,b)=>dl(b)-dl(a),name:(a,b)=>a.name.localeCompare(b.name),since:(a,b)=>a.since-b.since}[sort]);
  $("#c-grid").innerHTML=list.length?list.map(contributorCard).join(""):`<div class="empty"><div class="big">📷</div><h3>No contributors match</h3><p>Try another name or specialty.</p></div>`}
 $("#c-q").oninput=render;$("#c-sort").onchange=render;render()}
function pageContributor(){
 const c=contributorById(params().get("id"))||CONTRIBUTORS[0];
 const mine=PHOTOS.filter(p=>p.by===c.id);
 const following=store.get("following",[]).includes(c.id);
 app().innerHTML=`<section style="padding-top:34px"><div class="wrap">
  <p class="small muted"><a href="contributors.html">Contributors</a> › ${esc(c.name)}</p>
  <div class="card" style="margin:16px 0 30px;display:flex;gap:22px;flex-wrap:wrap;align-items:center">
   <span class="avatar" style="width:92px;height:92px;font-size:2rem">${esc(initials(c.name))}</span>
   <div style="flex:1;min-width:260px"><h1 style="font-size:2rem">${esc(c.name)}</h1>
    <p class="muted">${esc(c.specialty)} · ${esc(c.city)} · contributor since ${c.since}</p>
    <p style="margin-top:8px;max-width:640px">${esc(c.bio)}</p>
    <p class="small muted" style="margin-top:10px">${mine.length} featured photos · ${mine.reduce((s,p)=>s+p.dl,0).toLocaleString()} downloads · <span id="f-count">${c.followers.toLocaleString()}</span> followers</p></div>
   <button class="btn ${following?"ghost":"amber"}" id="follow-btn">${following?"✓ Following":"＋ Follow"}</button>
  </div>
  <h2 style="margin-bottom:20px">Portfolio</h2>
  <div class="masonry">${mine.map(photoCard).join("")}</div>
 </div></section>`;
 $("#follow-btn").onclick=()=>{
  let f=store.get("following",[]);
  if(f.includes(c.id)){f=f.filter(x=>x!==c.id);toast("Unfollowed "+c.name)}
  else{f.push(c.id);toast("Following "+c.name+" — new uploads will be highlighted for you")}
  store.set("following",f);pageContributor()};
 bindCards()}
function pageSell(){
 const u=currentUser();
 app().innerHTML=`
 <div class="hero"><div class="bg"><img src="images/hikers-mountain-ridge.jpg" alt="Hikers on a mountain ridge"></div>
  <div class="wrap"><div class="inner">
   <h1>Sell your photos. Earn 40% on every license.</h1>
   <p class="lead">Join 312 contributors across Bangladesh. Monthly payouts to bKash, Nagad or bank — from ৳1,000.</p>
   <a class="btn amber" href="#apply">Apply to contribute</a>
  </div></div></div>
 <section><div class="wrap">
  <div class="grid3">
   <div class="card"><h3>1 · Upload</h3><p class="muted" style="margin-top:8px">Submit your best frames with titles and keywords. Our editors review within 3 working days.</p></div>
   <div class="card"><h3>2 · Get licensed</h3><p class="muted" style="margin-top:8px">Designers, agencies and publishers license your work in taka, around the clock.</p></div>
   <div class="card"><h3>3 · Get paid</h3><p class="muted" style="margin-top:8px">40% royalty on every sale, paid monthly to bKash, Nagad or your bank account.</p></div>
  </div>
  <div class="split" style="margin-top:34px">
   <div class="card"><h2 style="font-size:1.5rem">Earnings calculator</h2>
    <p class="muted" style="margin-bottom:20px">Drag the sliders to model a typical month.</p>
    <label>Downloads per month: <strong id="calc-dl-label">60</strong></label>
    <input type="range" id="calc-dl" min="5" max="500" value="60">
    <label style="margin-top:18px">Average license price: <strong id="calc-price-label">৳950</strong></label>
    <input type="range" id="calc-price" min="400" max="2000" step="50" value="950">
    <div class="stats" style="margin-top:24px">
     <div><div class="num" id="calc-month">৳0</div><p class="muted small">Estimated monthly royalty</p></div>
     <div><div class="num" id="calc-year">৳0</div><p class="muted small">Estimated yearly royalty</p></div>
    </div>
    <p class="small muted" style="margin-top:16px">Estimate at the standard 40% contributor royalty. Actual earnings depend on demand for your subjects.</p>
   </div>
   <div class="card" id="apply"><h2 style="font-size:1.5rem">Contributor application</h2>
    <p class="muted" style="margin-bottom:18px">Tell us about your work and submit your first photo for review.</p>
    <form id="sell-form" novalidate>
     <div class="field"><label for="s-name">Full name</label><input id="s-name" value="${u?esc(u.name):""}"><div class="err" data-err="s-name"></div></div>
     <div class="field"><label for="s-email">Email</label><input id="s-email" type="email" value="${u?esc(u.email):""}"><div class="err" data-err="s-email"></div></div>
     <div class="field"><label for="s-city">City</label><input id="s-city"><div class="err" data-err="s-city"></div></div>
     <div class="field"><label for="s-spec">Main specialty</label>
      <select id="s-spec">${CATS.map(c=>`<option>${c}</option>`).join("")}</select></div>
     <div class="field"><label for="s-title">First submission — photo title</label><input id="s-title"><div class="err" data-err="s-title"></div></div>
     <div class="field"><label for="s-file">Photo file (JPG, at least 3000px wide)</label><input id="s-file" type="file" accept="image/jpeg,image/png"><div class="err" data-err="s-file"></div></div>
     <div class="field"><label for="s-about">About your photography</label><textarea id="s-about" rows="3"></textarea></div>
     <button class="btn amber" type="submit" style="width:100%;justify-content:center">Submit application</button>
    </form>
    <div id="sell-result"></div>
   </div>
  </div>
 </div></section>`;
 function calc(){
  const dl=+$("#calc-dl").value,price=+$("#calc-price").value;
  $("#calc-dl-label").textContent=dl;$("#calc-price-label").textContent=taka(price);
  $("#calc-month").textContent=taka(dl*price*0.4);$("#calc-year").textContent=taka(dl*price*0.4*12)}
 $("#calc-dl").oninput=calc;$("#calc-price").oninput=calc;calc();
 $("#sell-form").onsubmit=e=>{e.preventDefault();
  const name=$("#s-name").value.trim(),email=$("#s-email").value.trim(),city=$("#s-city").value.trim(),
        title=$("#s-title").value.trim(),file=$("#s-file").files[0];
  let ok=true;const mark=(id,msg)=>{$(`[data-err="${id}"]`).textContent=msg;if(msg)ok=false};
  mark("s-name",name.length<3?"Please enter your full name.":"");
  mark("s-email",/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)?"":"Enter a valid email address.");
  mark("s-city",city?"":"Which city are you based in?");
  mark("s-title",title.length<4?"Give your first photo a descriptive title.":"");
  mark("s-file",file?"":"Choose the photo file to submit.");
  if(!ok){toast("Please fix the highlighted fields.");return}
  const ref=refCode("SL-SUB");
  const subs=store.get("submissions",[]);
  subs.push({ref,name,email,city,specialty:$("#s-spec").value,title,fileName:file.name,about:$("#s-about").value.trim(),status:"In review",date:new Date().toISOString().slice(0,10)});
  store.set("submissions",subs);
  $("#sell-result").innerHTML=`<div class="card" style="margin-top:18px;border-color:var(--emerald)">
   <h3>✓ Application received</h3><p style="margin-top:8px">Reference code: <strong>${ref}</strong><br>
   “${esc(title)}” (${esc(file.name)}) is now in editorial review. We will email ${esc(email)} within 3 working days.
   Track it any time in your <a href="dashboard.html">dashboard</a>.</p></div>`;
  toast("Application submitted — reference "+ref);
  e.target.reset()}}
function pagePricing(){
 app().innerHTML=`<section style="padding-top:34px"><div class="wrap">
  <h1 style="font-size:2.2rem;text-align:center">Pricing that fits every project</h1>
  <p class="muted" style="text-align:center;margin:10px auto 8px;max-width:640px">Single photos from ${taka(Math.min(...PHOTOS.map(p=>p.price)))}. Credits and subscriptions bring the per-photo cost down — and promo code <strong>LENS15</strong> takes 15% off at checkout.</p>
  <h2 style="margin:36px 0 20px">Credit packs</h2>
  <div class="grid3">${PLANS.filter(p=>p.kind==="credits").map(planCard).join("")}</div>
  <h2 style="margin:44px 0 20px">Subscriptions</h2>
  <div class="grid3">${PLANS.filter(p=>p.kind==="subscription").map(planCard).join("")}</div>
  <div class="card" style="margin-top:40px"><h3>Standard vs Extended, at a glance</h3>
   <table style="margin-top:14px">
    <tr><th>Usage</th><th>Standard</th><th>Extended</th></tr>
    <tr><td>Websites, social media, apps</td><td>✓</td><td>✓</td></tr>
    <tr><td>Editorial &amp; presentations</td><td>✓</td><td>✓</td></tr>
    <tr><td>Print run</td><td>Up to 500,000</td><td>Unlimited</td></tr>
    <tr><td>Merchandise &amp; resale products</td><td>—</td><td>✓</td></tr>
    <tr><td>Templates for sale</td><td>—</td><td>✓</td></tr>
   </table>
   <p class="small muted" style="margin-top:12px">Questions? Read the <a href="faq.html">FAQ</a> or <a href="contact.html">talk to support</a> in Bangla or English.</p>
  </div>
 </div></section>`;
 bindPlanButtons()}

function cartTotals(){
 const c=cart();const subtotal=c.reduce((s,i)=>s+i.price,0);
 const promo=store.get("promo",null);
 const discount=promo==="LENS15"?Math.round(subtotal*0.15):0;
 return {subtotal,discount,total:subtotal-discount,promo}}
function pageCart(){
 const c=cart(),t=cartTotals();
 app().innerHTML=`<section style="padding-top:34px"><div class="wrap">
  <h1 style="font-size:2.2rem">Your cart</h1>
  ${c.length?`<div class="split" style="margin-top:26px">
   <div class="card"><table>
    <tr><th>Item</th><th>License</th><th>Price</th><th></th></tr>
    ${c.map((i,idx)=>`<tr>
     <td><div style="display:flex;gap:12px;align-items:center">${i.file?`<img class="thumb" src="images/${i.file}.jpg" alt="">`:`<span class="avatar">৳</span>`}
      <div><strong>${esc(i.title)}</strong><div class="small muted">${i.size?esc(i.size)+" · ":""}${i.photoId||i.planId}</div></div></div></td>
     <td>${esc(i.license)}</td><td><strong>${taka(i.price)}</strong></td>
     <td><button class="btn ghost sm" data-remove="${idx}" aria-label="Remove item">✕</button></td></tr>`).join("")}
   </table>
   <div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap">
    <a class="btn ghost" href="browse.html">← Continue browsing</a>
    <button class="btn ghost" id="clear-cart">Clear cart</button></div></div>
   <aside class="card"><h3>Order summary</h3>
    <table style="margin:12px 0">
     <tr><td>Subtotal</td><td style="text-align:right">${taka(t.subtotal)}</td></tr>
     ${t.discount?`<tr><td>Promo LENS15 (−15%)</td><td style="text-align:right;color:var(--emerald)">−${taka(t.discount)}</td></tr>`:""}
     <tr><td><strong>Total</strong></td><td style="text-align:right"><strong class="price" style="font-size:1.25rem">${taka(t.total)}</strong></td></tr>
    </table>
    <div class="field"><label for="promo">Promo code</label>
     <div style="display:flex;gap:8px"><input id="promo" value="${t.promo||""}"><button class="btn ghost" id="apply-promo">Apply</button></div>
     <div class="err" id="promo-err"></div>
     <p class="small muted">New here? <strong>LENS15</strong> gives 15% off.</p></div>
    <a class="btn amber" href="checkout.html" style="width:100%;justify-content:center">Proceed to checkout →</a>
    <p class="small muted" style="margin-top:12px;text-align:center">bKash · Nagad · Bank card · Instant download</p>
   </aside></div>`
  :`<div class="empty"><div class="big">🛒</div><h3>Your cart is empty</h3>
    <p>Find a photo you love and add it to the cart to license it.</p><br>
    <a class="btn" href="browse.html">Browse photos</a> <a class="btn ghost" href="collections.html">View collections</a></div>`}
 </div></section>`;
 $$("[data-remove]").forEach(b=>b.onclick=()=>{const items=cart();const [gone]=items.splice(+b.dataset.remove,1);
  store.set("cart",items);updateBadges();toast("Removed: "+gone.title);pageCart()});
 const cc=$("#clear-cart");if(cc)cc.onclick=()=>{store.set("cart",[]);store.set("promo",null);updateBadges();toast("Cart cleared");pageCart()};
 const ap=$("#apply-promo");if(ap)ap.onclick=()=>{
  const code=$("#promo").value.trim().toUpperCase();
  if(code==="LENS15"){store.set("promo",code);toast("Promo applied — 15% off");pageCart()}
  else{$("#promo-err").textContent="That code is not valid. Try LENS15."}}}
function pageCheckout(){
 const c=cart(),u=currentUser(),t=cartTotals();
 if(!c.length){app().innerHTML=`<section><div class="wrap"><div class="empty"><div class="big">🛒</div>
  <h3>Nothing to check out yet</h3><p>Add a photo or a plan to your cart first.</p><br>
  <a class="btn" href="browse.html">Browse photos</a></div></div></section>`;return}
 app().innerHTML=`<section style="padding-top:34px"><div class="wrap">
  <h1 style="font-size:2.2rem">Checkout</h1>
  <p class="muted" style="margin:8px 0 26px">${u?"Signed in as "+esc(u.name)+" ("+esc(u.email)+"). Licenses will be saved to your dashboard.":"You are checking out as a guest. <a href='login.html'>Log in</a> or <a href='signup.html'>create a free account</a> to keep licenses in your dashboard."}</p>
  <div class="split">
   <form class="card" id="checkout-form" novalidate>
    <h3 style="margin-bottom:16px">Billing details</h3>
    <div class="field"><label for="co-name">Full name</label><input id="co-name" value="${u?esc(u.name):""}"><div class="err" data-err="co-name"></div></div>
    <div class="field"><label for="co-email">Email for license records</label><input id="co-email" type="email" value="${u?esc(u.email):""}"><div class="err" data-err="co-email"></div></div>
    <div class="field"><label for="co-phone">Mobile number</label><input id="co-phone" inputmode="tel"><div class="err" data-err="co-phone"></div></div>
    <h3 style="margin:24px 0 14px">Payment method</h3>
    ${[["bkash","bKash","Pay from your bKash wallet"],["nagad","Nagad","Pay from your Nagad wallet"],["card","Bank card","Visa, Mastercard or local bank card"]].map(([v,name,desc],i)=>`
     <label class="radio-card ${i===0?"on":""}" data-pay="${v}"><input type="radio" name="pay" value="${v}" ${i===0?"checked":""}>
      <span><strong>${name}</strong><br><span class="small muted">${desc}</span></span></label>`).join("")}
    <div id="pay-fields"></div>
    <button class="btn amber" type="submit" style="width:100%;justify-content:center;margin-top:10px">Pay ${taka(t.total)} &amp; download</button>
    <p class="small muted" style="margin-top:12px;text-align:center">Secure checkout · 14-day refund on unused licenses</p>
   </form>
   <aside class="card"><h3>Order summary</h3>
    <table style="margin-top:12px">
     ${c.map(i=>`<tr><td>${i.file?`<img class="thumb" src="images/${i.file}.jpg" alt="" style="margin-bottom:6px"><br>`:""}<strong>${esc(i.title)}</strong><div class="small muted">${esc(i.license)}${i.size?" · "+esc(i.size):""}</div></td>
      <td style="text-align:right">${taka(i.price)}</td></tr>`).join("")}
     <tr><td>Subtotal</td><td style="text-align:right">${taka(t.subtotal)}</td></tr>
     ${t.discount?`<tr><td>Promo LENS15</td><td style="text-align:right;color:var(--emerald)">−${taka(t.discount)}</td></tr>`:""}
     <tr><td><strong>Total due</strong></td><td style="text-align:right"><strong class="price" style="font-size:1.25rem">${taka(t.total)}</strong></td></tr>
    </table>
    <p class="small muted" style="margin-top:14px">Downloads unlock immediately after payment and stay in your dashboard.</p>
   </aside>
  </div></div></section>`;
 let method="bkash";
 function payFields(){
  $("#pay-fields").innerHTML=method==="card"
   ?`<div class="field"><label for="card-num">Card number</label><input id="card-num" inputmode="numeric" autocomplete="cc-number"><div class="err" data-err="card-num"></div></div>
     <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
      <div class="field"><label for="card-exp">Expiry (MM/YY)</label><input id="card-exp" inputmode="numeric"><div class="err" data-err="card-exp"></div></div>
      <div class="field"><label for="card-cvc">CVC</label><input id="card-cvc" inputmode="numeric" maxlength="4"><div class="err" data-err="card-cvc"></div></div></div>
     <div class="field"><label for="card-name">Name on card</label><input id="card-name"><div class="err" data-err="card-name"></div></div>`
   :`<div class="field"><label for="wallet-num">${method==="bkash"?"bKash":"Nagad"} account number</label>
      <input id="wallet-num" inputmode="tel"><div class="err" data-err="wallet-num"></div>
      <p class="small muted">A payment request will be sent to this ${method==="bkash"?"bKash":"Nagad"} number to approve with your PIN.</p></div>`}
 $$("[data-pay]").forEach(el=>el.onclick=()=>{method=el.dataset.pay;
  $$("[data-pay]").forEach(x=>x.classList.toggle("on",x===el));payFields()});
 payFields();
 $("#checkout-form").onsubmit=e=>{e.preventDefault();
  let ok=true;const mark=(id,msg)=>{const el=$(`[data-err="${id}"]`);if(el)el.textContent=msg;if(msg)ok=false};
  const name=$("#co-name").value.trim(),email=$("#co-email").value.trim(),phone=$("#co-phone").value.replace(/[\s-]/g,"");
  mark("co-name",name.length<3?"Please enter your full name.":"");
  mark("co-email",/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)?"":"Enter a valid email address.");
  mark("co-phone",/^01[3-9]\d{8}$/.test(phone)?"":"Enter an 11-digit Bangladeshi mobile number (01XXXXXXXXX).");
  let payLabel="";
  if(method==="card"){
   const num=$("#card-num").value.replace(/[\s-]/g,""),exp=$("#card-exp").value.trim(),cvc=$("#card-cvc").value.trim();
   mark("card-num",/^\d{16}$/.test(num)?"":"Enter the 16-digit card number.");
   const m=exp.match(/^(\d{2})\/(\d{2})$/);
   mark("card-exp",m&&+m[1]>=1&&+m[1]<=12&&(2000+ +m[2])*100+ +m[1]>=202612?"":"Enter a valid future expiry (MM/YY).");
   mark("card-cvc",/^\d{3,4}$/.test(cvc)?"":"Enter the 3-digit CVC.");
   mark("card-name",$("#card-name").value.trim().length<3?"Enter the name on the card.":"");
   payLabel="Card ending "+num.slice(-4);
  }else{
   const num=$("#wallet-num").value.replace(/[\s-]/g,"");
   mark("wallet-num",/^01[3-9]\d{8}$/.test(num)?"":"Enter the 11-digit "+(method==="bkash"?"bKash":"Nagad")+" number.");
   payLabel=(method==="bkash"?"bKash ":"Nagad ")+num;
  }
  if(!ok){toast("Please fix the highlighted fields.");return}
  const order={id:"SL-2026-"+Math.floor(1000+Math.random()*9000),date:new Date().toISOString().slice(0,10),
   name,email,phone,payment:payLabel,items:c.map(i=>({...i,licenseCode:i.photoId?refCode("LIC"):null})),
   subtotal:t.subtotal,discount:t.discount,total:t.total};
  const all=orders();all.push(order);store.set("orders",all);
  store.set("cart",[]);store.set("promo",null);updateBadges();
  app().innerHTML=`<section style="padding-top:40px"><div class="wrap"><div class="wide">
   <div class="card" style="text-align:center;border-color:var(--emerald)">
    <div style="font-size:3rem">🎉</div><h1 style="font-size:2rem">Order confirmed!</h1>
    <p class="muted" style="margin-top:8px">Order <strong>${order.id}</strong> · ${order.date} · Paid ${taka(order.total)} via ${esc(payLabel)}<br>
    License records were sent to ${esc(email)}${u?" and saved to your dashboard":""}.</p>
   </div>
   <div class="card" style="margin-top:20px"><h3>Your licenses &amp; downloads</h3>
    <table style="margin-top:12px"><tr><th>Item</th><th>License</th><th>License code</th><th></th></tr>
    ${order.items.map(i=>`<tr>
      <td><div style="display:flex;gap:12px;align-items:center">${i.file?`<img class="thumb" src="images/${i.file}.jpg" alt="">`:`<span class="avatar">৳</span>`}
       <div><strong>${esc(i.title)}</strong><div class="small muted">${i.size?esc(i.size):esc(i.license)}</div></div></div></td>
      <td>${esc(i.license)}</td><td>${i.licenseCode?`<span class="kbd">${i.licenseCode}</span>`:"—"}</td>
      <td>${i.file?`<a class="btn sm amber" href="images/${i.file}.jpg" download="${i.file}.jpg">⬇ Download</a>`:`<span class="small muted">Active now</span>`}</td></tr>`).join("")}
    </table>
    <div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap">
     <a class="btn" href="dashboard.html">Open dashboard</a>
     <a class="btn ghost" href="browse.html">Keep browsing</a></div>
   </div></div></div></section>`;
  window.scrollTo(0,0);toast("Payment successful — downloads unlocked")}}
function authShell(title,sub,inner){
 return `<section><div class="wrap"><div class="authwrap"><div class="card">
  <div style="text-align:center;margin-bottom:20px"><span class="lens" style="display:inline-block;width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#7fe3c8,var(--teal) 60%);border:3px solid var(--amber)"></span>
  <h1 style="font-size:1.8rem;margin-top:12px">${title}</h1><p class="muted">${sub}</p></div>${inner}</div></div></div></section>`}
function pageLogin(){
 if(currentUser()){location.href="dashboard.html";return}
 app().innerHTML=authShell("Welcome back","Log in to your StockLens account.",`
  <form id="login-form" novalidate>
   <div class="field"><label for="l-email">Email</label><input id="l-email" type="email" autocomplete="email"><div class="err" data-err="l-email"></div></div>
   <div class="field"><label for="l-pass">Password</label><input id="l-pass" type="password" autocomplete="current-password"><div class="err" data-err="l-pass"></div></div>
   <button class="btn" type="submit" style="width:100%;justify-content:center">Log in</button>
  </form>
  <p class="small" style="text-align:center;margin-top:16px"><a href="forgot.html">Forgot your password?</a> · New to StockLens? <a href="signup.html">Create a free account</a></p>`);
 $("#login-form").onsubmit=async e=>{e.preventDefault();
  const email=$("#l-email").value.trim().toLowerCase(),pass=$("#l-pass").value;
  const user=users().find(u=>u.email===email);
  const setErr=m=>{$(`[data-err="l-pass"]`).textContent=m};
  if(!user){setErr("No account found for that email. Create a free account below.");return}
  if(await hashPassword(pass,user.salt)!==user.hash){setErr("Incorrect password. Try again or reset it.");return}
  store.set("session",email);toast("Welcome back, "+user.name.split(" ")[0]+"!");
  setTimeout(()=>location.href=params().get("next")||"dashboard.html",500)}}
function pageSignup(){
 if(currentUser()){location.href="dashboard.html";return}
 app().innerHTML=authShell("Create your free account","License photos, save lightboxes and track downloads.",`
  <form id="signup-form" novalidate>
   <div class="field"><label for="su-name">Full name</label><input id="su-name" autocomplete="name"><div class="err" data-err="su-name"></div></div>
   <div class="field"><label for="su-email">Email</label><input id="su-email" type="email" autocomplete="email"><div class="err" data-err="su-email"></div></div>
   <div class="field"><label for="su-pass">Password</label><input id="su-pass" type="password" autocomplete="new-password">
    <p class="small muted">At least 8 characters with a letter and a number.</p><div class="err" data-err="su-pass"></div></div>
   <div class="field"><label for="su-pass2">Confirm password</label><input id="su-pass2" type="password" autocomplete="new-password"><div class="err" data-err="su-pass2"></div></div>
   <label style="display:flex;gap:10px;font-weight:500;align-items:flex-start"><input type="checkbox" id="su-agree" style="width:auto;margin-top:4px">
    <span class="small">I agree to the StockLens license terms and want occasional offers by email.</span></label>
   <div class="err" data-err="su-agree"></div>
   <button class="btn amber" type="submit" style="width:100%;justify-content:center;margin-top:8px">Create account</button>
  </form>
  <p class="small" style="text-align:center;margin-top:16px">Already have an account? <a href="login.html">Log in</a></p>`);
 $("#signup-form").onsubmit=async e=>{e.preventDefault();
  const name=$("#su-name").value.trim(),email=$("#su-email").value.trim().toLowerCase(),
        pass=$("#su-pass").value,pass2=$("#su-pass2").value;
  let ok=true;const mark=(id,m)=>{$(`[data-err="${id}"]`).textContent=m;if(m)ok=false};
  mark("su-name",name.length<3?"Please enter your full name.":"");
  mark("su-email",!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)?"Enter a valid email address.":
        users().some(u=>u.email===email)?"An account with this email already exists — log in instead.":"");
  mark("su-pass",pass.length>=8&&/[A-Za-z]/.test(pass)&&/\d/.test(pass)?"":"Use at least 8 characters with a letter and a number.");
  mark("su-pass2",pass===pass2?"":"Passwords do not match.");
  mark("su-agree",$("#su-agree").checked?"":"Please accept the license terms to continue.");
  if(!ok)return;
  const salt=newSalt();
  const all=users();all.push({name,email,salt,hash:await hashPassword(pass,salt),joined:new Date().toISOString().slice(0,10)});
  store.set("users",all);store.set("session",email);
  toast("Account created — welcome to StockLens, "+name.split(" ")[0]+"!");
  setTimeout(()=>location.href="dashboard.html",600)}}
function pageForgot(){
 app().innerHTML=authShell("Reset your password","We will email you a reset code.",`
  <form id="forgot-form" novalidate>
   <div class="field"><label for="fp-email">Account email</label><input id="fp-email" type="email"><div class="err" data-err="fp-email"></div></div>
   <button class="btn" type="submit" style="width:100%;justify-content:center">Send reset code</button>
  </form>
  <div id="reset-area"></div>
  <p class="small" style="text-align:center;margin-top:16px">Remembered it? <a href="login.html">Back to log in</a></p>`);
 $("#forgot-form").onsubmit=e=>{e.preventDefault();
  const email=$("#fp-email").value.trim().toLowerCase();
  const user=users().find(u=>u.email===email);
  if(!user){$(`[data-err="fp-email"]`).textContent="No StockLens account uses that email.";return}
  const code=String(Math.floor(100000+Math.random()*900000));
  store.set("reset",{email,code,expires:Date.now()+15*60*1000});
  $("#reset-area").innerHTML=`<div class="card" style="margin-top:18px;background:var(--surface2)">
    <p class="small">A 6-digit reset code was sent to <strong>${esc(email)}</strong>. For this on-device account, your code is shown here: <span class="kbd" style="font-size:1.05rem">${code}</span></p>
    <form id="reset-form" novalidate style="margin-top:14px">
     <div class="field"><label for="rs-code">Reset code</label><input id="rs-code" inputmode="numeric" maxlength="6"><div class="err" data-err="rs-code"></div></div>
     <div class="field"><label for="rs-pass">New password</label><input id="rs-pass" type="password" autocomplete="new-password">
      <p class="small muted">At least 8 characters with a letter and a number.</p><div class="err" data-err="rs-pass"></div></div>
     <button class="btn amber" type="submit" style="width:100%;justify-content:center">Set new password</button>
    </form></div>`;
  toast("Reset code sent to "+email);
  $("#reset-form").onsubmit=async ev=>{ev.preventDefault();
   const reset=store.get("reset",null),pass=$("#rs-pass").value;
   if(!reset||Date.now()>reset.expires){$(`[data-err="rs-code"]`).textContent="That code has expired — request a new one.";return}
   if($("#rs-code").value.trim()!==reset.code){$(`[data-err="rs-code"]`).textContent="Incorrect code. Check and try again.";return}
   if(!(pass.length>=8&&/[A-Za-z]/.test(pass)&&/\d/.test(pass))){
    $(`[data-err="rs-pass"]`).textContent="Use at least 8 characters with a letter and a number.";return}
   const all=users();const u=all.find(x=>x.email===email);
   u.salt=newSalt();u.hash=await hashPassword(pass,u.salt);store.set("users",all);store.set("reset",null);
   toast("Password updated — log in with your new password.");
   setTimeout(()=>location.href="login.html",700)}}}

function pageDashboard(){
 const u=currentUser();
 if(!u){app().innerHTML=`<section><div class="wrap"><div class="empty"><div class="big">🔐</div>
  <h3>Log in to see your dashboard</h3><p>Your licenses, lightboxes, orders and submissions live here.</p><br>
  <a class="btn" href="login.html">Log in</a> <a class="btn ghost" href="signup.html">Create free account</a></div></div></section>`;return}
 const licenses=ownedLicenses(),my=myOrders(),lbs=lightboxes(),
       subs=store.get("submissions",[]).filter(s=>s.email===u.email);
 const tab=(location.hash||"#licenses").slice(1);
 const tabs=[["licenses","Licenses & downloads"],["lightboxes","Lightboxes"],["orders","Orders"],["submissions","Contributor submissions"],["settings","Profile settings"]];
 let body="";
 if(tab==="licenses"){
  body=licenses.length?`<div class="card"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px">
    <h3>${licenses.length} licensed photo${licenses.length===1?"":"s"}</h3>
    <button class="btn ghost sm" id="csv-btn">⬇ Export licenses as CSV</button></div>
   <table style="margin-top:14px"><tr><th>Photo</th><th>License</th><th>Code</th><th>Date</th><th></th></tr>
   ${licenses.map(l=>`<tr><td><div style="display:flex;gap:12px;align-items:center"><img class="thumb" src="images/${l.file}.jpg" alt="">
     <div><strong>${esc(l.title)}</strong><div class="small muted">${esc(l.size||"")} · order ${l.orderId}</div></div></div></td>
    <td>${esc(l.license)}</td><td><span class="kbd">${l.licenseCode||"—"}</span></td><td>${l.date}</td>
    <td><a class="btn sm amber" href="images/${l.file}.jpg" download="${l.file}.jpg">⬇ Download</a></td></tr>`).join("")}
   </table></div>`
  :`<div class="empty"><div class="big">🖼</div><h3>No licenses yet</h3><p>Photos you license will appear here with download buttons.</p><br><a class="btn" href="browse.html">Browse photos</a></div>`;
 }else if(tab==="lightboxes"){
  body=`<div class="card" style="margin-bottom:20px"><h3>Create a lightbox</h3>
   <form id="lb-form" style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">
    <input id="lb-name" style="flex:1;min-width:220px" aria-label="Lightbox name">
    <button class="btn" type="submit">＋ Create lightbox</button></form></div>`
   +lbs.map((lb,li)=>`<div class="card" style="margin-bottom:20px">
     <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;align-items:center">
      <h3>▦ ${esc(lb.name)} <span class="muted small">(${lb.items.length} photos)</span></h3>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
       ${lb.items.length?`<button class="btn sm" data-lb-cart="${li}">🛒 Add all to cart</button>`:""}
       ${li>0?`<button class="btn ghost sm" data-lb-del="${li}">Delete lightbox</button>`:""}</div></div>
     ${lb.items.length?`<table style="margin-top:12px">${lb.items.map(id=>{const p=photoById(id);return `<tr>
       <td><div style="display:flex;gap:12px;align-items:center"><img class="thumb" src="images/${p.file}.jpg" alt="">
        <div><a href="photo.html?id=${p.id}" style="color:var(--text)"><strong>${esc(p.title)}</strong></a>
        <div class="small muted">${p.cat} · ${taka(p.price)}</div></div></div></td>
       <td style="text-align:right"><button class="btn ghost sm" data-lb-remove="${li}:${id}">Remove</button></td></tr>`}).join("")}</table>`
      :`<p class="muted" style="margin-top:12px">Empty for now — tap the ▦ button on any photo to save it here.</p>`}
    </div>`).join("");
 }else if(tab==="orders"){
  body=my.length?my.slice().reverse().map(o=>`<div class="card" style="margin-bottom:18px">
   <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px">
    <h3>Order ${o.id}</h3><span class="muted small">${o.date} · ${esc(o.payment)} · <strong class="price">${taka(o.total)}</strong>${o.discount?" (incl. "+taka(o.discount)+" promo saving)":""}</span></div>
   <table style="margin-top:10px">${o.items.map(i=>`<tr>
     <td>${i.file?`<img class="thumb" src="images/${i.file}.jpg" alt="" style="margin-bottom:5px"><br>`:""}<strong>${esc(i.title)}</strong>
      <div class="small muted">${esc(i.license)}${i.size?" · "+esc(i.size):""}${i.licenseCode?" · "+i.licenseCode:""}</div></td>
     <td style="text-align:right">${taka(i.price)}</td>
     <td style="text-align:right">${i.file?`<a class="btn sm ghost" href="images/${i.file}.jpg" download="${i.file}.jpg">⬇</a>`:""}</td></tr>`).join("")}
   </table></div>`).join("")
  :`<div class="empty"><div class="big">🧾</div><h3>No orders yet</h3><p>Your purchases and receipts will be listed here.</p><br><a class="btn" href="pricing.html">See pricing</a></div>`;
 }else if(tab==="submissions"){
  body=subs.length?`<div class="card"><table>
   <tr><th>Reference</th><th>Photo title</th><th>Specialty</th><th>File</th><th>Status</th><th>Date</th></tr>
   ${subs.map(s=>`<tr><td><span class="kbd">${s.ref}</span></td><td><strong>${esc(s.title)}</strong></td>
    <td>${esc(s.specialty)}</td><td class="small">${esc(s.fileName)}</td>
    <td><span class="chip" style="cursor:default">${esc(s.status)}</span></td><td>${s.date}</td></tr>`).join("")}
   </table><p class="small muted" style="margin-top:14px">Reviews finish within 3 working days. Approved photos start earning 40% royalty immediately.</p></div>`
  :`<div class="empty"><div class="big">📷</div><h3>No submissions yet</h3><p>Apply as a contributor and submit your first photo.</p><br><a class="btn amber" href="sell.html">Sell your photos</a></div>`;
 }else{
  body=`<div class="split"><div class="card"><h3>Profile</h3>
   <form id="profile-form" novalidate style="margin-top:16px">
    <div class="field"><label for="pf-name">Full name</label><input id="pf-name" value="${esc(u.name)}"><div class="err" data-err="pf-name"></div></div>
    <div class="field"><label>Email</label><input value="${esc(u.email)}" disabled>
     <p class="small muted">Email is your account ID and cannot be changed here.</p></div>
    <div class="field"><label for="pf-city">City</label><input id="pf-city" value="${esc(u.city||"")}"></div>
    <button class="btn" type="submit">Save profile</button></form></div>
   <div class="card"><h3>Change password</h3>
   <form id="pass-form" novalidate style="margin-top:16px">
    <div class="field"><label for="pw-cur">Current password</label><input id="pw-cur" type="password" autocomplete="current-password"><div class="err" data-err="pw-cur"></div></div>
    <div class="field"><label for="pw-new">New password</label><input id="pw-new" type="password" autocomplete="new-password">
     <p class="small muted">At least 8 characters with a letter and a number.</p><div class="err" data-err="pw-new"></div></div>
    <button class="btn amber" type="submit">Update password</button></form>
   <hr style="border:none;border-top:1px solid var(--line);margin:24px 0">
   <h3>Account</h3><p class="small muted" style="margin:8px 0 14px">Member since ${u.joined||"2026"} · ${licenses.length} licenses · ${my.length} orders</p>
   <button class="btn ghost" id="dash-logout">Log out</button></div></div>`;
 }
 app().innerHTML=`<section style="padding-top:34px"><div class="wrap">
  <div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">
   <span class="avatar" style="width:64px;height:64px;font-size:1.4rem">${esc(initials(u.name))}</span>
   <div><h1 style="font-size:2rem">Hello, ${esc(u.name.split(" ")[0])}</h1>
   <p class="muted">${esc(u.email)} · ${licenses.length} licenses · ${lbs.reduce((s,l)=>s+l.items.length,0)} saved photos · ${my.length} orders</p></div>
  </div>
  <div class="tabs" style="margin-top:26px">${tabs.map(([id,label])=>
   `<a class="chip ${tab===id?"on":""}" href="dashboard.html#${id}">${label}</a>`).join("")}</div>
  ${body}
 </div></section>`;
 const csv=$("#csv-btn");if(csv)csv.onclick=()=>{
  const rows=[["Order ID","Date","Photo","Photo ID","License","Size","License code","Price (BDT)"],
   ...licenses.map(l=>[l.orderId,l.date,l.title,l.photoId,l.license,l.size||"",l.licenseCode||"",l.price])];
  const text=rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:"text/csv"}));
  a.download="stocklens-licenses.csv";a.click();URL.revokeObjectURL(a.href);toast("License CSV downloaded")};
 const lbf=$("#lb-form");if(lbf)lbf.onsubmit=e=>{e.preventDefault();
  const name=$("#lb-name").value.trim();
  if(name.length<2){toast("Give the lightbox a name first.");return}
  const all=lightboxes();all.push({id:refCode("lb"),name,items:[]});store.set("lightboxes",all);
  toast("Lightbox created: "+name);pageDashboard()};
 $$("[data-lb-cart]").forEach(b=>b.onclick=()=>{
  const lb=lightboxes()[+b.dataset.lbCart];let added=0;
  lb.items.forEach(id=>{const c=cart();
   if(!c.some(i=>i.photoId===id&&i.license==="Standard")){c.push(photoCartItem(photoById(id)));store.set("cart",c);added++}});
  updateBadges();toast(added?added+" photos added to cart":"Those photos are already in your cart")});
 $$("[data-lb-del]").forEach(b=>b.onclick=()=>{const all=lightboxes();
  const [gone]=all.splice(+b.dataset.lbDel,1);store.set("lightboxes",all);updateBadges();
  toast("Deleted lightbox: "+gone.name);pageDashboard()});
 $$("[data-lb-remove]").forEach(b=>b.onclick=()=>{const [li,id]=b.dataset.lbRemove.split(":");
  const all=lightboxes();all[+li].items=all[+li].items.filter(x=>x!==id);store.set("lightboxes",all);
  updateBadges();toast("Removed from lightbox");pageDashboard()});
 const pf=$("#profile-form");if(pf)pf.onsubmit=e=>{e.preventDefault();
  const name=$("#pf-name").value.trim();
  if(name.length<3){$(`[data-err="pf-name"]`).textContent="Please enter your full name.";return}
  const all=users();const me=all.find(x=>x.email===u.email);me.name=name;me.city=$("#pf-city").value.trim();
  store.set("users",all);toast("Profile saved");setTimeout(()=>location.reload(),600)};
 const pwf=$("#pass-form");if(pwf)pwf.onsubmit=async e=>{e.preventDefault();
  const cur=$("#pw-cur").value,next=$("#pw-new").value;
  if(await hashPassword(cur,u.salt)!==u.hash){$(`[data-err="pw-cur"]`).textContent="Current password is incorrect.";return}
  if(!(next.length>=8&&/[A-Za-z]/.test(next)&&/\d/.test(next))){
   $(`[data-err="pw-new"]`).textContent="Use at least 8 characters with a letter and a number.";return}
  const all=users();const me=all.find(x=>x.email===u.email);
  me.salt=newSalt();me.hash=await hashPassword(next,me.salt);store.set("users",all);
  toast("Password updated");e.target.reset()};
 const dl=$("#dash-logout");if(dl)dl.onclick=()=>{store.set("session",null);toast("Logged out");setTimeout(()=>location.href="index.html",500)}}
function pageBlog(){
 const cats=["All",...new Set(POSTS.map(p=>p.cat))];
 app().innerHTML=`<section style="padding-top:34px"><div class="wrap">
  <h1 style="font-size:2.2rem">The StockLens Journal</h1>
  <p class="muted" style="margin:8px 0 22px">Licensing guides, contributor stories and photography craft.</p>
  <div class="filters" id="blog-chips">${cats.map((c,i)=>`<button class="chip ${i===0?"on":""}" data-bcat="${c}">${c}</button>`).join("")}</div>
  <div class="grid3" id="blog-grid"></div>
 </div></section>`;
 function render(cat){
  const list=cat==="All"?POSTS:POSTS.filter(p=>p.cat===cat);
  $("#blog-grid").innerHTML=list.map(post=>{const img=photoById(post.img);return `<article class="card" style="padding:0;overflow:hidden">
   <a href="article.html?id=${post.id}"><img src="images/${img.file}.jpg" alt="" style="height:190px;width:100%;object-fit:cover"></a>
   <div style="padding:20px"><span class="tag">${post.cat}</span>
    <h3 style="margin:6px 0"><a href="article.html?id=${post.id}" style="color:var(--text)">${esc(post.title)}</a></h3>
    <p class="muted small">${post.date} · ${post.read} · by ${esc(post.author)}</p>
    <p class="muted" style="margin-top:10px">${esc(post.body[0].slice(0,130))}…</p>
    <a class="btn ghost sm" style="margin-top:14px" href="article.html?id=${post.id}">Read article</a></div></article>`}).join("")}
 $$("#blog-chips .chip").forEach(ch=>ch.onclick=()=>{
  $$("#blog-chips .chip").forEach(x=>x.classList.remove("on"));ch.classList.add("on");render(ch.dataset.bcat)});
 render("All")}
function pageArticle(){
 const post=POSTS.find(p=>p.id===params().get("id"))||POSTS[0];
 const img=photoById(post.img);
 const more=POSTS.filter(p=>p.id!==post.id).slice(0,3);
 app().innerHTML=`<section style="padding-top:34px"><div class="wrap"><div class="wide">
  <p class="small muted"><a href="blog.html">Journal</a> › ${post.cat}</p>
  <h1 style="font-size:2.3rem;margin:12px 0">${esc(post.title)}</h1>
  <p class="muted">${post.date} · ${post.read} · by ${esc(post.author)}</p>
  <img src="images/${img.file}.jpg" alt="${esc(img.title)}" style="border-radius:16px;margin:24px 0;width:100%">
  <p class="small muted" style="margin-top:-14px">Photo: <a href="photo.html?id=${img.id}">${esc(img.title)}</a> — license it from ${taka(img.price)}.</p>
  ${post.body.map(par=>`<p style="margin:18px 0;font-size:1.06rem">${esc(par)}</p>`).join("")}
  <div class="card" style="margin-top:30px;display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;align-items:center">
   <div><h3>Need photos for your next project?</h3><p class="muted">License in taka and download instantly.</p></div>
   <a class="btn amber" href="browse.html">Browse photos</a></div>
  <h2 style="margin:40px 0 18px">More from the Journal</h2>
  <div class="grid3">${more.map(m=>{const mi=photoById(m.img);return `<article class="card" style="padding:0;overflow:hidden">
   <a href="article.html?id=${m.id}"><img src="images/${mi.file}.jpg" alt="" style="height:150px;width:100%;object-fit:cover"></a>
   <div style="padding:18px"><span class="tag">${m.cat}</span>
   <h3 style="margin:6px 0"><a href="article.html?id=${m.id}" style="color:var(--text)">${esc(m.title)}</a></h3>
   <p class="muted small">${m.date} · ${m.read}</p></div></article>`}).join("")}</div>
 </div></div></section>`}
function pageAbout(){
 app().innerHTML=`
 <div class="hero"><div class="bg"><img src="images/aerial-city-downtown.jpg" alt="Aerial city view"></div>
  <div class="wrap"><div class="inner"><h1>About StockLens</h1>
  <p class="lead">We built the stock photo marketplace Bangladesh deserved: local contributors, taka pricing, bKash and Nagad checkout, and license records you can actually audit.</p></div></div></div>
 <section><div class="wrap">
  <div class="stats">
   <div class="card"><div class="num">4,658+</div><p class="muted">Curated photos</p></div>
   <div class="card"><div class="num">312</div><p class="muted">Contributors</p></div>
   <div class="card"><div class="num">98,400+</div><p class="muted">Downloads delivered</p></div>
   <div class="card"><div class="num">40%</div><p class="muted">Contributor royalty</p></div>
  </div>
  <div class="split" style="margin-top:36px">
   <div><h2>Our story</h2>
    <p style="margin:12px 0">StockLens started in Dhanmondi, Dhaka in 2023, when a small design studio kept hitting the same wall: global stock sites priced in dollars, cards that would not go through, and almost no photography that looked like home.</p>
    <p style="margin:12px 0">Today our editors review every submission by hand, our contributors earn 40% of every license, and thousands of Bangladeshi teams — from food-delivery startups to national newspapers — license photos in taka and download them in seconds.</p>
    <p style="margin:12px 0">Every purchase is recorded with its license type and code in your dashboard, exportable as CSV for client audits. That paper trail is the product as much as the photos are.</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
     <a class="btn" href="browse.html">Browse the catalogue</a>
     <a class="btn ghost" href="sell.html">Sell your photos</a></div></div>
   <div><img src="images/team-planning-meeting.jpg" alt="StockLens team planning" style="border-radius:16px">
    <div class="card" style="margin-top:18px"><h3>Visit or write to us</h3>
     <p class="muted" style="margin-top:8px">House 12, Road 5, Dhanmondi, Dhaka 1205<br>support@stocklens.com.bd<br>+880 1700-000000 (Sat–Thu, 9am–7pm)</p>
     <a class="btn ghost sm" style="margin-top:14px" href="contact.html">Contact form</a></div></div>
  </div>
  <h2 style="margin:44px 0 20px">What customers say</h2>
  <div class="grid2">${TESTIMONIALS.map(t=>`<div class="card"><div style="color:var(--amber)">${stars(t.stars)}</div>
   <p style="margin:10px 0">“${esc(t.text)}”</p><strong>${esc(t.name)}</strong><div class="muted small">${esc(t.role)}</div></div>`).join("")}</div>
 </div></section>`}
function pageContact(){
 app().innerHTML=`<section style="padding-top:34px"><div class="wrap">
  <h1 style="font-size:2.2rem">Contact StockLens</h1>
  <p class="muted" style="margin:8px 0 26px">Support in Bangla and English, Saturday to Thursday, 9am–7pm.</p>
  <div class="split">
   <form class="card" id="contact-form" novalidate>
    <div class="field"><label for="ct-name">Your name</label><input id="ct-name"><div class="err" data-err="ct-name"></div></div>
    <div class="field"><label for="ct-email">Email</label><input id="ct-email" type="email"><div class="err" data-err="ct-email"></div></div>
    <div class="field"><label for="ct-topic">Topic</label>
     <select id="ct-topic"><option>Licensing question</option><option>Order or payment help</option>
     <option>Contributor support</option><option>Refund request</option><option>Partnership</option><option>Something else</option></select></div>
    <div class="field"><label for="ct-msg">Message</label><textarea id="ct-msg" rows="5"></textarea><div class="err" data-err="ct-msg"></div></div>
    <button class="btn amber" type="submit" style="width:100%;justify-content:center">Send message</button>
    <div id="contact-result"></div>
   </form>
   <aside>
    <div class="card"><h3>Office</h3><p class="muted" style="margin-top:8px">House 12, Road 5, Dhanmondi<br>Dhaka 1205, Bangladesh</p></div>
    <div class="card" style="margin-top:18px"><h3>Direct lines</h3>
     <p class="muted" style="margin-top:8px">Email: support@stocklens.com.bd<br>Phone: +880 1700-000000<br>Contributor desk: contributors@stocklens.com.bd</p></div>
    <div class="card" style="margin-top:18px"><h3>Quick answers</h3>
     <p class="muted" style="margin:8px 0">Licenses, refunds, credits and contributor payouts are covered in the FAQ.</p>
     <a class="btn ghost sm" href="faq.html">Read the FAQ</a></div>
   </aside>
  </div></div></section>`;
 $("#contact-form").onsubmit=e=>{e.preventDefault();
  const name=$("#ct-name").value.trim(),email=$("#ct-email").value.trim(),msg=$("#ct-msg").value.trim();
  let ok=true;const mark=(id,m)=>{$(`[data-err="${id}"]`).textContent=m;if(m)ok=false};
  mark("ct-name",name.length<3?"Please enter your name.":"");
  mark("ct-email",/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)?"":"Enter a valid email address.");
  mark("ct-msg",msg.length<10?"Please write a little more so we can help (10+ characters).":"");
  if(!ok){toast("Please fix the highlighted fields.");return}
  const ref=refCode("SL-MSG");
  const msgs=store.get("messages",[]);
  msgs.push({ref,name,email,topic:$("#ct-topic").value,msg,date:new Date().toISOString().slice(0,10)});
  store.set("messages",msgs);
  $("#contact-result").innerHTML=`<div class="card" style="margin-top:18px;border-color:var(--emerald)">
   <h3>✓ Message sent</h3><p style="margin-top:8px">Reference <strong>${ref}</strong>. We reply to ${esc(email)} within one working day.</p></div>`;
  toast("Message sent — reference "+ref);e.target.reset()}}
function pageFaq(){
 app().innerHTML=`<section style="padding-top:34px"><div class="wrap"><div class="wide">
  <h1 style="font-size:2.2rem">Frequently asked questions</h1>
  <p class="muted" style="margin:8px 0 26px">Licensing, payment, downloads and contributor payouts.</p>
  ${FAQS.map(([q,a],i)=>`<div class="faq-item ${i===0?"open":""}">
   <button class="faq-q" type="button">${esc(q)}<span>${i===0?"−":"＋"}</span></button>
   <div class="faq-a">${esc(a)}</div></div>`).join("")}
  <div class="card" style="margin-top:26px;display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;align-items:center">
   <div><h3>Still stuck?</h3><p class="muted">Our Dhaka support team replies within one working day.</p></div>
   <a class="btn amber" href="contact.html">Contact support</a></div>
 </div></div></section>`;
 $$(".faq-item").forEach(item=>{item.querySelector(".faq-q").onclick=()=>{
  const open=item.classList.toggle("open");
  item.querySelector(".faq-q span").textContent=open?"−":"＋"}})}
function page404(){
 app().innerHTML=`<section><div class="wrap"><div class="empty">
  <div class="big">📸</div><h1 style="font-size:2.4rem">404 — this frame is empty</h1>
  <p style="margin:12px 0 24px">The page you are looking for has moved or never existed. The good photos are one click away.</p>
  <a class="btn" href="index.html">Back to home</a> <a class="btn ghost" href="browse.html">Browse photos</a>
 </div></div></section>`}

/* ---------------- router ---------------- */
const PAGES={"index.html":pageIndex,"browse.html":pageBrowse,"photo.html":pagePhoto,
 "collections.html":pageCollections,"collection.html":pageCollection,
 "contributors.html":pageContributors,"contributor.html":pageContributor,
 "sell.html":pageSell,"pricing.html":pagePricing,"cart.html":pageCart,"checkout.html":pageCheckout,
 "login.html":pageLogin,"signup.html":pageSignup,"forgot.html":pageForgot,
 "dashboard.html":pageDashboard,"blog.html":pageBlog,"article.html":pageArticle,
 "about.html":pageAbout,"contact.html":pageContact,"faq.html":pageFaq,"404.html":page404};
document.addEventListener("DOMContentLoaded",()=>{
 const file=(location.pathname.split("/").pop()||"index.html");
 mountChrome(file);
 (PAGES[file]||page404)();
 window.addEventListener("hashchange",()=>{if(file==="dashboard.html")pageDashboard()})});
