/* One visual art choice shared by products and notebooks. */
const artPickers = new Map();
const artStyleGroups = [
  ['todos','Todas',[]],
  ['delicadas','Delicadas',['linha-leve','doce-laco','mil-coracoes','abraco-de-nuvem','miau','au-au-fashion']],
  ['coloridas','Coloridas',['galera-dos-numeros','jardim-retro','vibe-mix','modo-radical','verao-sem-fim','explosao-pop','alto-astral','feirinha','chiclete','minhas-coisinhas','micanga','confeitaria','mix-doce','mix-groovy','raio-de-sol']],
  ['animais','Animais',['miau','au-au-fashion','ursinho-groove','dino-amigo','melhores-amigos','safari']],
  ['esportes','Esportes e jogos',['camisa-10','role','proxima-fase','modo-radical']],
  ['espaco','Espaço',['mundo-da-lua','pequeno-astronauta']],
  ['aventuras','Aventuras e veículos',['grand-prix','garagem-classica','plantao-heroi','ceu-de-aventura','dino-amigo']],
  ['cores','Cores e formas',['linha-leve','linha-firme','raio-de-sol','vibe-mix','mix-doce','mix-groovy','modo-radical','explosao-pop']]
];
const artNormalize = text => String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR');
let artGalleryState = null;

function artSwatch(c, extra='') {
  const source = c.coverSwatch ? c.image : c.cover;
  return `<span class="art-swatch ${c.coverSwatch?'art-swatch-sprite':''} ${extra}" style="background-image:url('${esc(source)}')" role="img" aria-label="Estampa da coleção ${esc(c.name)}"></span>`;
}

function mountArtPicker(inputId, productId) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const host = input.closest('.art-picker');
  artPickers.set(inputId, {input,host,productId,mode:null});
  host.insertAdjacentHTML('beforeend', `<fieldset class="art-paths"><legend>Como você quer a arte?</legend><div class="art-path-grid"><button type="button" class="art-path" data-art-mode="exclusive" aria-pressed="false"><span class="art-path-icon" aria-hidden="true">✦</span><strong>Quero uma arte exclusiva</strong><span>Escolha o tema, as cores e o jeitinho da criança.</span></button><button type="button" class="art-path" data-art-mode="ready" aria-pressed="false"><span class="art-path-icon" aria-hidden="true">▦</span><strong>Quero uma coleção pronta</strong><span>Explore as estampas e encontre sua favorita.</span></button></div></fieldset><div class="art-selection" aria-live="polite"></div><p class="art-choice-error" role="alert" hidden>Escolha uma arte exclusiva ou uma coleção pronta para continuar.</p>`);
  host.querySelector('[data-art-mode="exclusive"]').onclick = () => setArtSelection(inputId,null);
  host.querySelector('[data-art-mode="ready"]').onclick = () => openArtGallery(inputId);
}

function setArtSelection(inputId, collectionId) {
  const picker = artPickers.get(inputId);
  if (!picker || (collectionId && !collectionById(collectionId))) return;
  picker.input.value = collectionId || '';
  picker.input.dataset.artChosen = 'true';
  picker.mode = collectionId ? 'ready' : 'exclusive';
  renderArtSelection(picker);
  picker.input.dispatchEvent(new Event('change',{bubbles:true}));
}

function renderArtSelection(picker) {
  const {input,host,mode} = picker;
  host.querySelectorAll('[data-art-mode]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.artMode===mode)));
  host.querySelector('.art-choice-error').hidden = true;
  const box = host.querySelector('.art-selection');
  if (mode === 'ready') {
    const c = collectionById(input.value);
    if (!c) return;
    box.innerHTML = `<div class="art-selected-summary">${artSwatch(c)}<div><span>Sua arte</span><strong>${esc(c.name)}</strong></div><button type="button" class="art-change">Trocar coleção</button></div>`;
    box.querySelector('.art-change').onclick = () => openArtGallery(input.id);
  } else if (mode === 'exclusive') {
    const theme = document.getElementById('chosenTheme'), colors = document.getElementById('preferredColors');
    box.innerHTML = `<div class="art-exclusive-fields"><strong>Vamos criar no seu tema.</strong><p>Conte sua ideia. Você pode completar os dados antes de enviar o pedido.</p><div class="art-exclusive-grid"><label for="${input.id}-theme">Tema<input id="${input.id}-theme" type="text" maxlength="200" placeholder="Ex.: princesas, futebol, flores…" value="${esc(theme.value)}" data-personalization="chosenTheme"></label><label for="${input.id}-colors">Cores<input id="${input.id}-colors" type="text" maxlength="200" placeholder="Ex.: azul, branco e amarelo" value="${esc(colors.value)}" data-personalization="preferredColors"></label></div><fieldset class="art-mascot-options"><legend>Quer incluir um mascote?</legend><div class="art-mascot-grid">${['Com mascote','Sem mascote'].map(value=>`<label><input type="radio" name="${input.id}-mascot" value="${value}" data-mascot-choice ${document.querySelector('input[name="mascote"]:checked')?.value===value?'checked':''}><span>${value}</span></label>`).join('')}</div></fieldset></div>`;
    box.querySelectorAll('[data-personalization]').forEach(field=>field.oninput=()=>{
      const target = document.getElementById(field.dataset.personalization);
      target.value = field.value;
      target.setCustomValidity('');
      target.dispatchEvent(new Event('input',{bubbles:true}));
      document.querySelectorAll(`[data-personalization="${field.dataset.personalization}"]`).forEach(other=>{if(other!==field)other.value=field.value;});
    });
  }
}

function validArtSelection(inputId) {
  const picker = artPickers.get(inputId);
  if (picker?.input.dataset.artChosen === 'true') return true;
  if (picker) {
    picker.host.querySelector('.art-choice-error').hidden = false;
    picker.host.querySelector('[data-art-mode]').focus();
  }
  return false;
}

function refreshArtPickers() {
  for (const picker of artPickers.values()) if(picker.input.isConnected && picker.mode==='ready') renderArtSelection(picker);
  if (artGalleryState && document.getElementById('artGalleryDialog')?.open && !artGalleryState.preview) renderArtGalleryGrid();
}

function ensureArtGallery() {
  let dialog = document.getElementById('artGalleryDialog');
  if (dialog) return dialog;
  dialog = document.createElement('dialog');
  dialog.id = 'artGalleryDialog';
  dialog.className = 'art-gallery';
  dialog.setAttribute('aria-labelledby','artGalleryTitle');
  document.body.append(dialog);
  dialog.addEventListener('close',()=>{
    const picker = artPickers.get(artGalleryState?.inputId);
    const focusTarget = picker?.host.querySelector('.art-change') || picker?.host.querySelector('[data-art-mode="ready"]');
    focusTarget?.focus();
    artGalleryState = null;
  });
  return dialog;
}

function openArtGallery(inputId) {
  const picker = artPickers.get(inputId);
  if (!picker) return;
  const dialog = ensureArtGallery();
  artGalleryState = {inputId,query:'',filter:'todos',audience:'todos',preview:null,scroll:0};
  dialog.innerHTML = `<header class="art-gallery-header"><div><p class="art-kicker">ENCONTRE SUA ESTAMPA</p><h2 id="artGalleryTitle">Qual combina com você?</h2><p>Escolha uma coleção para ver de perto e confirmar sua arte.</p></div><button type="button" class="art-gallery-close" aria-label="Fechar galeria de coleções">×</button></header><div class="art-gallery-search-area"><div class="art-audience-filters" role="group" aria-label="Filtrar coleções para meninas ou meninos">${[['todos','Todas'],['meninas','Meninas'],['meninos','Meninos']].map(([id,label])=>`<button type="button" data-art-audience="${id}" aria-pressed="${id==='todos'}">${label}</button>`).join('')}</div><label class="art-gallery-search"><span class="sr-only">Buscar coleção por nome ou tema</span><input id="artGallerySearch" type="search" placeholder="Busque por flores, dinossauro, espaço…" autocomplete="off"></label><div class="art-style-filters" role="group" aria-label="Filtrar coleções por estilo">${artStyleGroups.map(([id,label])=>`<button type="button" data-art-filter="${id}" aria-pressed="${id==='todos'}">${label}</button>`).join('')}</div></div><div class="art-gallery-body"><p class="art-gallery-count" id="artGalleryCount" role="status"></p><div id="artGalleryGrid" class="art-gallery-grid"></div><p id="artGalleryEmpty" class="art-gallery-empty" hidden>Nenhuma coleção por aqui. Tente outro tema ou veja todas as estampas.</p></div>`;
  dialog.querySelector('.art-gallery-close').onclick = () => dialog.close();
  dialog.querySelector('#artGallerySearch').oninput = event => {artGalleryState.query=event.target.value;renderArtGalleryGrid();};
  dialog.querySelector('.art-style-filters').onclick = event => {
    const button=event.target.closest('[data-art-filter]');if(!button)return;
    artGalleryState.filter=button.dataset.artFilter;
    dialog.querySelectorAll('[data-art-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    renderArtGalleryGrid();
  };
  dialog.querySelector('.art-audience-filters').onclick = event => {
    const button=event.target.closest('[data-art-audience]');if(!button)return;
    artGalleryState.audience=button.dataset.artAudience;
    dialog.querySelectorAll('[data-art-audience]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    renderArtGalleryGrid();
  };
  renderArtGalleryGrid();
  if(!dialog.open)dialog.showModal();
  dialog.querySelector('.art-gallery-close').focus();
}

function renderArtGalleryGrid() {
  if(!artGalleryState)return;
  const {query,filter,audience,inputId}=artGalleryState;
  const q=artNormalize(query).trim();
  const group=artStyleGroups.find(([id])=>id===filter);
  const list=collections.filter(c=>{
    const labels=artStyleGroups.filter(([, ,ids])=>ids.includes(c.id)).map(([,label])=>label).join(' ');
    return (audience==='todos'||c.audience===audience||c.audience==='unissex')&&(filter==='todos'||group[2].includes(c.id))&&artNormalize(`${c.name} ${c.desc} ${labels}`).includes(q);
  }).sort((a,b)=>a.name.localeCompare(b.name,'pt-BR',{sensitivity:'base'}));
  const selected=artPickers.get(inputId).input.value;
  const grid=document.getElementById('artGalleryGrid');
  grid.innerHTML=list.map(c=>`<button type="button" class="art-gallery-card${c.id===selected?' is-selected':''}" data-art-preview="${esc(c.id)}" aria-label="Ver coleção ${esc(c.name)}">${artSwatch(c)}<span class="art-gallery-card-copy"><strong>${esc(c.name)}</strong><span>${c.id===selected?'Sua escolha atual':'Ver coleção'}</span></span></button>`).join('');
  document.getElementById('artGalleryCount').textContent=`${list.length} ${list.length===1?'coleção encontrada':'coleções para explorar'}`;
  document.getElementById('artGalleryEmpty').hidden=!!list.length;
  grid.onclick=event=>{const button=event.target.closest('[data-art-preview]');if(button)showArtPreview(button.dataset.artPreview);};
}

function showArtPreview(collectionId) {
  const c=collectionById(collectionId);if(!c)return;
  const state=artGalleryState,dialog=document.getElementById('artGalleryDialog');
  state.scroll=dialog.querySelector('.art-gallery-body').scrollTop;
  state.preview=collectionId;
  const picker=artPickers.get(state.inputId),p=productById(picker.productId);
  const hasMockup=!!p?.educational;
  dialog.querySelector('.art-gallery-search-area').hidden=true;
  const body=dialog.querySelector('.art-gallery-body');
  body.innerHTML=`<button type="button" class="art-back">Voltar às estampas</button><div class="art-preview-layout"><div class="art-preview-image"><img src="${hasMockup?mockupImage(p,c.id):c.image}" alt="${esc(hasMockup?p.name+' — coleção '+c.name:'Materiais da coleção '+c.name)}" width="${hasMockup?1400:c.width}" height="${hasMockup?1100:c.height}"></div><div class="art-preview-copy"><p class="art-kicker">COLEÇÃO PRONTA</p><h3 id="artPreviewName" tabindex="-1">${esc(c.name)}</h3><p>${esc(c.desc)}</p><p class="art-preview-context">${hasMockup?'Prévia em '+esc(p.name.toLowerCase())+'.':'Veja a arte nos materiais desta coleção. Ela será aplicada aos seus itens escolhidos.'}</p><button type="button" class="button primary art-confirm">Escolher esta coleção</button></div></div>`;
  body.scrollTop=0;
  body.querySelector('.art-back').onclick=()=>{
    state.preview=null;
    dialog.querySelector('.art-gallery-search-area').hidden=false;
    body.innerHTML='<p class="art-gallery-count" id="artGalleryCount" role="status"></p><div id="artGalleryGrid" class="art-gallery-grid"></div><p id="artGalleryEmpty" class="art-gallery-empty" hidden>Nenhuma coleção por aqui. Tente outro tema ou veja todas as estampas.</p>';
    renderArtGalleryGrid();body.scrollTop=state.scroll;
    body.querySelector(`[data-art-preview="${c.id}"]`)?.focus({preventScroll:true});
  };
  body.querySelector('.art-confirm').onclick=()=>{setArtSelection(state.inputId,c.id);dialog.close();};
  body.querySelector('#artPreviewName').focus();
}

/* Keep the inline choices and final order form in sync. */
document.addEventListener('input',event=>{
  const field=event.target;
  if(field.matches('[data-mascot-choice]')){
    const target=Array.from(document.querySelectorAll('input[name="mascote"]')).find(radio=>radio.value===field.value);
    if(target){target.checked=true;target.dispatchEvent(new Event('input',{bubbles:true}));}
  } else if(field.matches('input[name="mascote"]')){
    document.querySelectorAll('[data-mascot-choice]').forEach(radio=>{radio.checked=radio.value===field.value;});
  } else if(field.id==='chosenTheme'||field.id==='preferredColors'){
    document.querySelectorAll('[data-personalization="'+field.id+'"]').forEach(other=>{other.value=field.value;});
  }
});
