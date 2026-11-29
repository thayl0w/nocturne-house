(() => {
  const families = [
    {id:'electric', label:'Electric guitars', image:'assets/category-electric.jpg', base:1250, names:['Vesper S','Asterline','Blackglass','Mercer 22','Sable Crown','Night Current','Arc No. 7','Cinderline','Halcyon Doublecut','Obsidian Standard','Rook 24','Velvet Coil','Northstar HH','Afterdark P90','Brassline','Morrow Semi-Hollow','Cobalt Offset','Emberline T','Noir Junior','Atlas Carve','Lumen 6','Ravencrest','Signal 25','Vanta Deluxe']},
    {id:'acoustic', label:'Acoustic guitars', image:'assets/category-acoustic.jpg', base:980, names:['Alder OM','Room 12 Grand','Cedar Parlour','Northline Dread','Ashbury 00','Solace Auditorium','Field Note OM','Vale 12-Fret','Juniper Grand','Old Room D','Mariner OM','Morrow Parlour','Lowlight Jumbo','Cairn Grand','Hearth 000','Fallow Dread','Studio Cedar','Lark Auditorium']},
    {id:'bass', label:'Bass guitars', image:'assets/category-bass.jpg', base:1100, names:['Lowfield IV','Lowfield V','Night Pocket P','Mercer J4','Cinder Bass V','Anchorline','Rook Bass IV','Signal Bass V','Sable P4','Atlas J5','Subroom Shortscale','Blackglass Bass','Northstar Bass','Vanta V','Morrow Hollow Bass','Velvet Low IV']},
    {id:'keys', label:'Keyboards & pianos', image:'assets/category-keys.jpg', base:1450, names:['Room 88 Stage','Nocturne 73','Glasshouse 61','Mercer Console','Vesper 88','Signal Keys 73','Studio One 61','Northline 88','Morrow 49','Blackglass 73','Cairn Stage 88','Velvet Keys','Lumen 61','Atlas 88','Afterdark 73','House Piano 88','Rook 61','Arc Stage 76']},
    {id:'drums', label:'Drums & percussion', image:'assets/drums-card.jpg', base:900, names:['Room Kit 22','Cinder Maple Kit','Mercer Studio Kit','Blackglass Birch','Afterdark Club Kit','Northline Shell Pack','Vesper Jazz Kit','House Snare 14','Brassline Snare','Sable Maple Snare','Atlas Kick 22','Rook Tom Set','Signal Compact Kit','Lowlight Percussion','Morrow Walnut Kit','Velvet Club Kit']},
    {id:'studio', label:'Studio & recording', image:'assets/category-studio.jpg', base:520, names:['Room Mic I','Room Mic II','Nocturne Ribbon','Mercer FET 47','Signal Preamp','Blackglass Channel','Vesper Condenser','Cinder Ribbon','Northline Stereo Pair','House Monitor 7','House Monitor 5','Atlas Tube Mic','Velvet Compressor','Rook Interface']},
    {id:'accessories', label:'Accessories & listening', image:'assets/headphones-card.jpg', base:250, names:['Reference Headphones','Stage IEM Set','Nocturne Cable Kit','Studio Stand System','Brass Slide Set','Workshop Tool Roll','House Strap No. 1','House Strap No. 2','Instrument Humidifier','Premium Gig Case','Flight Case 01','Pedalboard Power','Studio Isolation Pair','Session Stool']}
  ];
  const toneSets = [['warm','open'],['focused','fast'],['dark','wide'],['clear','dynamic'],['round','vintage'],['bright','articulate'],['deep','controlled'],['airy','responsive']];
  const woods=['Torrefied spruce','Figured maple','Mahogany','Walnut','Alder','Ash','Birch','Rosewood'];
  const profiles=['Soft V','Modern C','Deep C','Rounded D','Slim C','Medium U'];
  const inventory=[];
  let n=1;
  families.forEach((fam,fi)=> fam.names.forEach((name,i)=>{
    const tones=toneSets[(i+fi)%toneSets.length];
    const price=Math.round((fam.base+i*137+(i%4)*85)/50)*50;
    inventory.push({id:`NH-${String(n++).padStart(3,'0')}`,family:fam.id,familyLabel:fam.label,name,price,image:fam.image,tones,status:i%5===0?'Incoming':i%7===0?'Reserved':'In house',featured:(i*7+fi)%13,
      description:`${name} is a NOCTURNE HOUSE concept piece selected for a ${tones[0]}, ${tones[1]} response and a physical feel that stays out of the player's way.`,
      specs:{Construction:woods[(i+fi)%woods.length],Profile:profiles[(i+2*fi)%profiles.length],Voice:`${tones[0]} / ${tones[1]}`,Setup:i%3===0?'Low / responsive':'Medium-low / balanced',Reference:`House archive ${String(i+1).padStart(2,'0')}`}})
  }));

  const state={family:'all',tones:new Set(),query:'',maxPrice:7000,inStock:false,sort:'featured'};
  const els={grid:document.querySelector('#product-grid'),families:document.querySelector('#family-filters'),tones:document.querySelector('#tone-filters'),search:document.querySelector('#catalog-search'),price:document.querySelector('#price-range'),priceValue:document.querySelector('#price-value'),stock:document.querySelector('#in-stock-only'),sort:document.querySelector('#sort-select'),count:document.querySelector('#result-count'),label:document.querySelector('#result-label'),active:document.querySelector('#active-filters'),empty:document.querySelector('#catalog-empty'),inventoryCount:document.querySelector('#inventory-count')};
  els.inventoryCount.textContent=inventory.length;

  function money(v){return new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(v)}
  function qsFamily(){const p=new URLSearchParams(location.search).get('category'); return families.some(f=>f.id===p)?p:'all'}
  state.family=qsFamily();

  families.forEach(f=>{
    const count=inventory.filter(x=>x.family===f.id).length;
    els.families.insertAdjacentHTML('beforeend',`<label class="filter-chip"><input type="radio" name="family" value="${f.id}" ${state.family===f.id?'checked':''}><span></span>${f.label}<b>${count}</b></label>`)
  });
  els.families.insertAdjacentHTML('afterbegin',`<label class="filter-chip"><input type="radio" name="family" value="all" ${state.family==='all'?'checked':''}><span></span>All families<b>${inventory.length}</b></label>`);
  [...new Set(inventory.flatMap(x=>x.tones))].sort().forEach(t=>els.tones.insertAdjacentHTML('beforeend',`<label class="filter-chip"><input type="checkbox" value="${t}"><span></span>${t}</label>`));

  function filtered(){
    let items=inventory.filter(x=>state.family==='all'||x.family===state.family)
      .filter(x=>!state.query||`${x.name} ${x.familyLabel} ${x.tones.join(' ')}`.toLowerCase().includes(state.query))
      .filter(x=>x.price<=state.maxPrice)
      .filter(x=>!state.inStock||x.status==='In house')
      .filter(x=>state.tones.size===0||[...state.tones].every(t=>x.tones.includes(t)));
    if(state.sort==='price-asc') items.sort((a,b)=>a.price-b.price); else if(state.sort==='price-desc') items.sort((a,b)=>b.price-a.price); else if(state.sort==='name') items.sort((a,b)=>a.name.localeCompare(b.name)); else items.sort((a,b)=>a.featured-b.featured);
    return items;
  }
  function render(){
    const items=filtered();
    els.count.textContent=`${items.length} ${items.length===1?'piece':'pieces'}`;
    const fam=families.find(f=>f.id===state.family); els.label.textContent=fam?fam.label.toUpperCase():'THE FULL HOUSE';
    els.grid.innerHTML=items.map(x=>`<article class="product-card" tabindex="0" data-id="${x.id}" aria-label="View ${x.name}"><div class="product-media"><img src="${x.image}" alt="${x.familyLabel} — ${x.name}" loading="lazy"><span class="product-status">${x.status.toUpperCase()}</span></div><div class="product-copy"><span class="product-family">${x.familyLabel} · ${x.id}</span><h3>${x.name}</h3><div class="product-meta"><span class="product-price">${money(x.price)}</span><span class="product-tones">${x.tones.join(' · ')}</span></div></div><span class="quick">QUICK VIEW →</span></article>`).join('');
    els.empty.hidden=items.length>0;
    renderPills();
  }
  function renderPills(){
    const p=[]; if(state.family!=='all')p.push(families.find(f=>f.id===state.family).label); if(state.query)p.push(`“${state.query}”`); if(state.maxPrice<7000)p.push(`≤ ${money(state.maxPrice)}`); if(state.inStock)p.push('In house now'); state.tones.forEach(t=>p.push(t));
    els.active.replaceChildren(...p.map((value) => { const pill = document.createElement('span'); pill.className = 'filter-pill'; pill.textContent = value; return pill; }));
  }
  function reset(){state.family='all';state.tones.clear();state.query='';state.maxPrice=7000;state.inStock=false;state.sort='featured';els.search.value='';els.price.value='7000';els.priceValue.textContent='$7,000';els.stock.checked=false;els.sort.value='featured';document.querySelectorAll('input[name=family]').forEach(x=>x.checked=x.value==='all');els.tones.querySelectorAll('input').forEach(x=>x.checked=false);history.replaceState(null,'','shop.html');render()}
  els.families.addEventListener('change',e=>{if(e.target.name==='family'){state.family=e.target.value;history.replaceState(null,'',state.family==='all'?'shop.html':`shop.html?category=${state.family}`);render()}});
  els.tones.addEventListener('change',e=>{if(e.target.type==='checkbox'){e.target.checked?state.tones.add(e.target.value):state.tones.delete(e.target.value);render()}});
  els.search.addEventListener('input',e=>{state.query=e.target.value.trim().toLowerCase();render()});
  els.price.addEventListener('input',e=>{state.maxPrice=+e.target.value;els.priceValue.textContent=money(state.maxPrice);render()});
  els.stock.addEventListener('change',e=>{state.inStock=e.target.checked;render()}); els.sort.addEventListener('change',e=>{state.sort=e.target.value;render()});
  document.querySelector('#clear-filters').addEventListener('click',reset);document.querySelector('#reset-empty').addEventListener('click',reset);document.querySelector('#open-search').addEventListener('click',()=>els.search.focus());

  const dlg=document.querySelector('#product-dialog');
  function openProduct(id){const x=inventory.find(p=>p.id===id); if(!x)return;document.querySelector('#dialog-image').src=x.image;document.querySelector('#dialog-image').alt=`${x.name} — ${x.familyLabel}`;document.querySelector('#dialog-family').textContent=`${x.familyLabel} · ${x.id}`;document.querySelector('#dialog-name').textContent=x.name;document.querySelector('#dialog-price').textContent=money(x.price);document.querySelector('#dialog-description').textContent=x.description;document.querySelector('#dialog-tones').innerHTML=x.tones.map(t=>`<span>${t}</span>`).join('');document.querySelector('#dialog-specs').innerHTML=Object.entries(x.specs).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');document.querySelector('#dialog-audition').href=`audition.html?piece=${encodeURIComponent(x.id+' '+x.name)}`;dlg.showModal()}
  els.grid.addEventListener('click',e=>{const card=e.target.closest('.product-card');if(card)openProduct(card.dataset.id)});els.grid.addEventListener('keydown',e=>{const card=e.target.closest('.product-card');if(card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openProduct(card.dataset.id)}});
  document.querySelector('#dialog-close').addEventListener('click',()=>dlg.close());document.querySelector('#dialog-continue').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  render();
})();
