async page => {
  const options = __QA_OPTIONS__; // Replaced at runtime from local environment; never a fixed password.
  const base = 'http://127.0.0.1:4201/lecture/let-me-introduce/';
  const gate = page.locator('[data-intro-gate]');
  const input = page.getByLabel('비밀번호', {exact:true});
  const issues=[], errors=[], bad=[], external=[], rows=[];
  const check=(ok,message)=>{if(!ok)issues.push(message)};
  page.on('pageerror', error=>errors.push(error.message));
  page.on('console', msg=>{if(msg.type()==='error')errors.push(msg.text())});
  page.on('response', response=>{if(response.status()>=400)bad.push(response.url())});
  page.on('request', request=>{if(/^https?:/.test(request.url())&&!request.url().startsWith('http://127.0.0.1:'))external.push(request.url())});
  const scene=n=>page.locator('[data-slidev-no="'+n+'"]:visible [data-scene]').first();
  const go=async n=>{await page.goto(base+'#/'+(n===1?'intro-cover':'intro-0'+n)+'?clicks=0');await scene(n).waitFor();};
  const unlock=async(secret=options.password)=>{await input.fill(secret);await input.press('Enter');await gate.waitFor({state:'hidden'});};
  const lock=async()=>{await page.locator('[data-intro-lock]').click();await gate.waitFor();};
  await page.addInitScript(()=>{
    window.introFlash=[];
    const inspect=()=>{
      if(document.documentElement.dataset.introAccess==='unlocked')return;
      const app=document.querySelector('#app');
      if(app && app.children.length && getComputedStyle(app).visibility!=='hidden')window.introFlash.push('visible app');
    };
    new MutationObserver(inspect).observe(document,{childList:true,subtree:true,attributes:true,attributeFilter:['data-intro-access']});
  });
  for(const [width,height] of [[1920,1080],[1366,768],[1280,720]]){
    await page.setViewportSize({width,height});
    await page.goto(base+'#/intro-05');
    await page.evaluate(()=>sessionStorage.removeItem('lecture:intro:unlocked'));
    await page.reload();await gate.waitFor();
    check(await gate.count()===1,'Single gate '+width);
    check(await page.locator('[data-scene]').count()===0,'No mounted scenes while locked '+width);
    check(await page.locator('#app').evaluate(el=>el.inert && getComputedStyle(el).visibility==='hidden'),'Slidev inert/hidden '+width);
    check(await input.evaluate(el=>el===document.activeElement),'Initial input focus '+width);
    await page.keyboard.press('Shift+Tab');
    check(await page.getByRole('button',{name:'Enter Presentation',exact:true}).evaluate(el=>el===document.activeElement),'Reverse Tab wraps inside gate');
    await page.keyboard.press('Tab');
    check(await input.evaluate(el=>el===document.activeElement),'Tab wraps to input');
    const initial=page.url();
    for(const key of ['ArrowRight','ArrowLeft','Space','Escape','o','f','p'])await page.keyboard.press(key);
    check(page.url()===initial,'Locked shortcuts do not change route '+width);
    check(!await page.evaluate(()=>!!document.fullscreenElement),'Locked F ignored '+width);
    await input.fill('');await input.press('Enter');
    check((await page.locator('#intro-access-error').innerText()).includes('입력해'),'Empty password validation');
    await input.fill(options.replacement);await input.press('Enter');
    await page.getByRole('alert').filter({hasText:'올바르지'}).waitFor();
    check(await input.evaluate(el=>el===document.activeElement),'Wrong password focus');
    await input.fill(options.password);
    check(await page.locator('#intro-access-error').innerText()==='','Error clears on input');
    await page.getByRole('button',{name:'비밀번호 표시',exact:true}).click();
    check(await input.getAttribute('type')==='text','Show password');
    await page.getByRole('button',{name:'비밀번호 숨기기',exact:true}).click();
    check(await input.getAttribute('type')==='password','Hide password');
    await page.screenshot({path:options.out+'/locked-'+width+'.png'});
    await input.press('Enter');await gate.waitFor({state:'hidden'});await scene(5).waitFor();
    await page.keyboard.press('ArrowRight');await scene(6).waitFor();
    await page.keyboard.press('ArrowLeft');await scene(5).waitFor();
    await page.reload();await scene(5).waitFor();
    check(await gate.count()===0,'Refresh preserves tab session '+width);
    for(let n=1;n<=9;n++){
      await go(n);
      await page.screenshot({path:options.out+'/'+width+'-'+n+'-entry.png'});
      await page.waitForTimeout(250);
      await page.screenshot({path:options.out+'/'+width+'-'+n+'-moving.png'});
      await page.waitForTimeout(650);
      const root=scene(n);
      check(await root.getAttribute('data-live')==='true','Live animation '+width+'/'+n);
      check(await page.evaluate(()=>document.fonts.check('16px "Noto Sans KR Variable"')),'Local font '+width+'/'+n);
      await page.screenshot({path:options.out+'/'+width+'-'+n+'-settled.png'});
      const overflow=await root.evaluate(el=>{const box=el.getBoundingClientRect();return [...el.querySelectorAll('h1,button,p')].filter(e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&Number(s.opacity)>0&&(r.left<box.left-2||r.right>box.right+2||r.top<box.top-2||r.bottom>box.bottom+2)}).map(e=>e.tagName+':'+e.textContent.slice(0,30))});
      check(!overflow.length,'Clipping '+width+'/'+n+': '+overflow.join(','));
      if(n===3||n===5){const buttons=root.locator('[data-timeline-node]');await buttons.nth(1).click();check(await buttons.nth(1).getAttribute('aria-pressed')==='true','Timeline select');await root.locator('[data-reset-timeline]').click();}
      if(n===4||n===8){const button=root.locator('[data-frame]').nth(1);await button.click();await root.locator('[data-frame-detail]').waitFor();await page.keyboard.press('Escape');await root.locator('[data-frame-detail]').waitFor({state:'hidden'});check(await button.evaluate(e=>e===document.activeElement),'Gallery focus restoration');}
      if(n===6){const nodes=root.locator('[data-interest]');await nodes.nth(1).click();check(await nodes.nth(1).getAttribute('aria-pressed')==='true','Interest interaction');await page.keyboard.press('Escape');}
      if(n===7){await page.keyboard.press('Space');await page.waitForTimeout(150);check(await root.locator('.principle--1').getAttribute('aria-hidden')===null,'Reveal');await page.screenshot({path:options.out+'/'+width+'-7-reveal.png'});await page.keyboard.press('ArrowLeft');await page.waitForTimeout(150);check(await root.locator('.principle--1').getAttribute('aria-hidden')==='true','Reverse reveal');}
    }
    await go(1);
    for(let i=0;i<3;i++){await lock();await unlock();await scene(1).waitFor();}
    await page.keyboard.press('ArrowRight');await scene(2).waitFor();
    check(await page.locator('[data-intro-lock]').count()===1,'Single lock after repetitions');
    check(!(await page.evaluate(()=>window.introFlash)).length,'No initial slide flash '+width);
    rows.push({width,height,nineScenes:true,session:true,keyboard:true,interactions:true});
  }
  await go(1);await page.keyboard.press('f');
  check(await page.evaluate(()=>!!document.fullscreenElement),'Fullscreen enter');
  await page.keyboard.press('f');
  await page.keyboard.down('ArrowRight');await scene(2).waitFor();
  await lock();const heldRoute=page.url();await page.waitForTimeout(1100);
  check(page.url()===heldRoute,'Pre-lock held key cannot repeat behind gate');
  await page.keyboard.up('ArrowRight');await unlock();await scene(2).waitFor();
  await page.waitForTimeout(250);check(page.url()===heldRoute,'No stale pressed key after unlocking');
  await page.keyboard.press('ArrowRight');await scene(3).waitFor();await go(1);
  for(let n=2;n<=9;n++){
    await page.keyboard.press('ArrowRight');
    if(n===8)await page.keyboard.press('ArrowRight'); // Philosophy has one click.
    await scene(n).waitFor();
  }
  for(let n=8;n>=1;n--){await page.keyboard.press('ArrowLeft');await scene(n).waitFor();if(n===7)await page.keyboard.press('ArrowLeft');}
  await page.goto(base+'#/presenter/intro-03');await scene(3).waitFor();
  await lock();check(await gate.count()===1,'Presenter single gate');await unlock();await scene(3).waitFor();
  for(const route of ['overview','print','not-a-slide']){
    await lock();await page.goto(base+'#/'+route);await gate.waitFor();
    check(await gate.count()===1,'Gate on '+route);await unlock();
  }
  await go(1);await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForFunction(()=>document.querySelector('[data-scene="opening"]')?.getAttribute('data-live')==='false');
  check(await scene(1).getAttribute('data-live')==='false','Reduced motion');
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.evaluate(()=>sessionStorage.setItem('lecture:intro:unlocked','{"unlocked":true,"version":"old"}'));
  await page.reload();await gate.waitFor();await unlock();
  const independent=await page.context().browser().newContext();
  const fresh=await independent.newPage();await fresh.goto(base+'#/intro-05');await fresh.locator('[data-intro-gate]').waitFor();
  check(await fresh.locator('[data-scene]').count()===0,'Fresh browser session locked');await independent.close();
  const tab=await page.context().newPage();await tab.goto(base);await tab.locator('[data-intro-gate]').waitFor();await tab.close();
  const denied=await page.context().browser().newContext();
  await denied.addInitScript(()=>Object.defineProperty(window,'sessionStorage',{get(){throw new DOMException('Storage disabled','SecurityError')}}));
  const deniedPage=await denied.newPage();await deniedPage.goto(base);await deniedPage.locator('[data-intro-gate]').waitFor();
  await deniedPage.getByLabel('비밀번호',{exact:true}).fill(options.password);await deniedPage.getByLabel('비밀번호',{exact:true}).press('Enter');
  await deniedPage.locator('[data-intro-lock]').waitFor();await deniedPage.reload();await deniedPage.locator('[data-intro-gate]').waitFor();await denied.close();
  // Rotation on the same origin: route requests to fixture B while keeping A's tab state.
  await page.route('http://127.0.0.1:4201/**',async route=>{
    const response=await route.fetch({url:route.request().url().replace(':4201',':4202')});await route.fulfill({response});
  });
  await page.reload();await gate.waitFor();await input.fill(options.password);await input.press('Enter');
  await page.getByRole('alert').filter({hasText:'올바르지'}).waitFor();await unlock(options.replacement);await scene(1).waitFor();
  await page.unroute('http://127.0.0.1:4201/**');
  // Verify the static nature explicitly: image, bundle and hash are public.
  const image=await page.request.get(base+'images/placeholder/profile.webp');check(image.status()===200,'Direct static image access');
  const html=await (await page.request.get(base)).text();
  const bundlePaths=[...html.matchAll(/(?:src|href)="([^"]+\.js)"/g)].map(m=>m[1]);
  let publicHash=false;
  for(const path of bundlePaths){const response=await page.request.get(new URL(path,base).href);check(response.status()===200,'Public JS');publicHash ||= (await response.text()).includes(options.configs[0].hash);}
  check(publicHash,'Verification hash delivered to browser');
  await page.setViewportSize({width:390,height:844});await page.goto(base);await gate.waitFor();
  check(await page.locator('.access-card').evaluate(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight}),'Mobile form fits');
  await page.screenshot({path:options.out+'/mobile-390.png'});
  if(options.integrated){
    await page.goto('http://127.0.0.1:4198/lecture/');check(await page.locator('.lecture-card').count()===2,'Integrated portal');
    await page.goto('http://127.0.0.1:4198/lecture/logic/#/1');await page.locator('.slidev-layout').first().waitFor();check(await page.locator('[data-intro-gate]').count()===0,'Logic unaffected');
    await page.goto('http://127.0.0.1:4198/lecture/let-me-introduce/#/intro-05');await gate.waitFor();
    check(await page.locator('[data-scene]').count()===0,'Integrated Intro direct link locked');
    // Explicitly demonstrate UI bypass using the public deployment hash.
    const integratedBase='http://127.0.0.1:4198/lecture/let-me-introduce/';
    const doc=await (await page.request.get(integratedBase)).text();
    let deployedConfig;
    for(const match of doc.matchAll(/(?:src|href)="([^"]+\.js)"/g)){
      const js=await (await page.request.get(new URL(match[1],integratedBase).href)).text();
      const fields=js.match(/salt:["'\x60]([a-f0-9]{64})["'\x60],hash:["'\x60]([a-f0-9]{64})["'\x60]/);
      if(fields)deployedConfig={salt:fields[1],hash:fields[2]};
    }
    check(!!deployedConfig,'Deployment hash is public');
    if(deployedConfig){
      await page.evaluate(config=>sessionStorage.setItem('lecture:intro:unlocked',JSON.stringify({unlocked:true,version:config.salt+':'+config.hash})),deployedConfig);
      await page.reload();await scene(5).waitFor();
      check(await gate.count()===0,'Browser state bypass demonstrates UI-only gate');
      await lock();
    }
  }
  return {passed:issues.length===0&&errors.length===0&&bad.length===0&&external.length===0,rows,issues,errors,bad,external,staticAssetsPublic:true,integrated:options.integrated};
}
