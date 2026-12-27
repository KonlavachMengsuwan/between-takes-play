(() => {
  'use strict';
  if (!/^https?:$/.test(location.protocol)) return;
  const root=document.querySelector('#root');
  const media=matchMedia('(display-mode: standalone)');
  const narrow=matchMedia('(max-width: 970px)');
  const ios=/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
  const android=/Android/.test(navigator.userAgent);
  let installed=media.matches || navigator.standalone===true, promptEvent=null, starting=false;
  const standalone=()=>media.matches || navigator.standalone===true;
  const scope=new URL('./',location.href).href;
  const supported=window.isSecureContext && 'serviceWorker' in navigator;
  const worker=navigator.serviceWorker;
  const svg=(path,size=19)=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="'+size+'" height="'+size+'"><path d="'+path+'"/></svg>';
  const down=svg('M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 002 2h12a2 2 0 002-2v-4');
  const tick=svg('m5 12 4 4L19 6',16), share=svg('M12 15V2m-5 5 5-5 5 5M8 10H4v11h16V10h-4',17);
  const button=document.createElement('button');
  button.id='bt-install';button.type='button';
  button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-controls','bt-app-dialog');
  button.innerHTML='<span class="bt-action">'+down+'<span>Install app</span></span><span class="bt-status"><i aria-hidden="true"></i><span>Checking…</span></span>';
  const panel=document.createElement('dialog');
  panel.id='bt-app-dialog';panel.setAttribute('aria-labelledby','bt-heading');
  panel.innerHTML=`
    <button type="button" class="bt-dismiss" aria-label="Close">${svg('M6 6l12 12M6 18 18 6',21)}</button>
    <div class="bt-id"><img src="./icons/icon-192.png" alt="" width="58" height="58"><div><small>BETWEEN TAKES</small><h2 id="bt-heading">Play offline</h2></div></div>
    <section class="bt-download">
      <div class="bt-line"><strong role="status"></strong><span></span></div>
      <progress aria-label="Game files saved" max="100"></progress>
      <p class="bt-info"></p><button class="bt-retry" type="button">Try again</button>
    </section>
    <div class="bt-guide"></div>
    <button class="bt-native" type="button">Install on this device ${down}</button>
    <p class="bt-first">Open the new icon once while online. Wait for <b>Ready offline</b> before disconnecting.</p>
    <details class="bt-saves"><summary>Bringing a saved story with you?</summary><p>Some phones keep app and browser saves separate. In your current game, use <b>Journal → Saves → Export</b>. In the app, open your profile on the title screen and choose <b>Import</b>.</p></details>`;
  document.body.append(panel);
  const find=s=>panel.querySelector(s), native=find('.bt-native'), retry=find('.bt-retry');
  const appleSteps='<h3>iPhone or iPad</h3><ol><li>In Safari, tap '+share+' <b>Share</b>. You may need to open the page menu first.</li><li>Choose <b>Add to Home Screen</b>.</li><li>Turn on <b>Open as Web App</b> if shown, then tap <b>Add</b>.</li></ol>';
  const androidSteps='<h3>Android</h3><ol><li>Open this game in Chrome and tap the <b>⋮</b> menu.</li><li>Choose <b>Install and create shortcut</b> or <b>Add to Home screen</b>, then tap <b>Install</b>.</li></ol>';
  function instructions(){
    button.querySelector('.bt-action').hidden=installed;
    native.hidden=installed||!promptEvent;
    find('.bt-first').hidden=standalone();
    let guide='';
    if(installed)guide='<h3>Installed</h3><p>'+(standalone()?'Your progress saves on this device as you play.':'Launch Between Takes from its new icon.')+'</p>';
    else if(ios)guide=appleSteps;
    else if(android)guide=promptEvent?'<h3>Install on Android</h3><p>Add Between Takes to your home screen for one-tap access.</p>':androidSteps;
    else guide='<h3>On this computer</h3><p>'+(promptEvent?'Install the game in its own window, or keep playing in this browser.':'In Chrome or Edge, look for the install icon in the address bar. In Safari on Mac, choose <b>File → Add to Dock</b>.')+'</p>'+
      '<details><summary>Install on a phone</summary>'+appleSteps+androidSteps+'</details>';
    find('.bt-guide').innerHTML=guide;
  }
  window.addEventListener('beforeinstallprompt',event=>{
    event.preventDefault();promptEvent=event;instructions();
  });
  const didInstall=()=>{installed=true;promptEvent=null;instructions()};
  window.addEventListener('appinstalled',didInstall);
  if(media.addEventListener)media.addEventListener('change',()=>{installed=standalone();instructions()});
  native.addEventListener('click',async()=>{
    const event=promptEvent;if(!event)return;
    promptEvent=null;native.disabled=true;
    try {
      await event.prompt();
      if((await event.userChoice).outcome==='accepted')installed=true;
    } catch { /* The browser menu remains available. */ }
    finally {native.disabled=false;instructions()}
  });
  function mount(){
    const home=root.querySelector('.home');
    if(!home)return;
    home.classList.add('bt-equipped');
    if(narrow.matches)home.querySelector('footer').before(button);
    else home.querySelector('header .tools').prepend(button);
  }
  mount();
  new MutationObserver(mount).observe(root,{childList:true});
  narrow.addEventListener('change',mount);
  instructions();
  button.addEventListener('click',()=>{
    if(!panel.open){panel.showModal();panel.scrollTop=0;document.body.classList.add('bt-app-open')}
  });
  find('.bt-dismiss').onclick=()=>panel.close();
  panel.addEventListener('keydown',e=>e.stopPropagation());
  panel.addEventListener('close',()=>document.body.classList.remove('bt-app-open'));
  panel.addEventListener('click',e=>{
    if(e.target!==panel)return;
    const rect=panel.getBoundingClientRect();
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)panel.close();
  });

  let state='', timeout, lastLoaded=0, lastTotal=0;
  function paint(next,loaded=0,total=0,reason=''){
    state=next;lastLoaded=loaded;lastTotal=total;
    clearTimeout(timeout);
    if(next==='checking'||next==='saving')timeout=setTimeout(()=>paint('paused',lastLoaded,lastTotal),60000);
    const ready=next==='ready',saving=next==='saving', paused=next==='paused', available=next!=='unsupported';
    const percent=ready?100:total?Math.min(99,Math.floor(loaded/total*100)):0;
    const status=ready?'Ready offline':paused?'Download paused':saving?'Saving '+percent+'%':available?'Checking…':'Online only';
    const badge=button.querySelector('.bt-status');
    badge.querySelector('span').textContent=status;
    badge.querySelector('i').innerHTML=ready?tick:paused?'!':'';
    const main=ready?'Ready offline':paused?'Download paused':saving?'Saving for offline play':available?'Checking game files…':'Online play only';
    if(find('[role=status]').textContent!==main)find('[role=status]').textContent=main;
    find('.bt-line span').textContent=total?Math.round(loaded/1e6)+' / '+Math.round(total/1e6)+' MB':'';
    const bar=find('progress');bar.hidden=!available;
    if(total)bar.value=percent;else bar.removeAttribute('value');
    retry.hidden=!paused;
    find('.bt-info').textContent=ready?'All stories, illustrations, music and voices are saved on this device.':
      !available?'Open the game link in Safari or Chrome with website storage enabled.':
      paused?(reason==='space'?'Free some device storage, then try again.':'Check your connection and allow website storage. You can resume the download here.'):
      'Leave the game open to save about 38 MB for offline play. You can play while it downloads.';
    document.documentElement.dataset.offline=next;
  }
  function askWorker(){
    if(worker?.controller?.scriptURL!==scope+'sw.js')return false;
    worker.controller.postMessage({type:'bt:prepare'});
    return true;
  }
  async function connect(){
    if(!supported){paint('unsupported');return}
    if(starting)return;
    starting=true;
    if(state!=='ready' && state!=='saving')paint('checking',lastLoaded,lastTotal);
    try {
      const connected=askWorker();
      if(!connected || navigator.onLine!==false){
        const registration=await worker.register('./sw.js',{scope:'./',updateViaCache:'none'});
        if(!connected){
          const watch=registration.installing;
          if(watch)watch.addEventListener('statechange',()=>{
            if(watch.state==='redundant' && !worker.controller)paint('paused',lastLoaded,lastTotal);
          });
          askWorker();
        }
      }
    } catch(e) {if(!askWorker())paint('paused',lastLoaded,lastTotal)}
    finally {starting=false}
  }
  retry.onclick=connect;
  if(supported) {
    worker.addEventListener('message',e=>{
      const data=e.data;
      if(e.source!==worker.controller || data?.type!=='bt:offline')return;
      paint(data.state,data.loaded,data.total,data.reason);
    });
    worker.addEventListener('controllerchange',askWorker);
    window.addEventListener('online',connect);
    document.addEventListener('visibilitychange',()=>{
      if(!document.hidden){if(state==='paused')connect();else askWorker()}
    });
    window.addEventListener('pageshow',e=>{if(e.persisted)askWorker()});
  }
  connect();
})();
