const test=require('node:test');const assert=require('node:assert');const fs=require('fs');const path=require('path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');

test('code DGBx oublié : réinitialisation par clé admin ou mots de sécurité (PC)',()=>{
  const main=read('main.js'),html=read('ui/index.html'),r=read('ui/renderer.js');
  const h=main.slice(main.indexOf("'xmode:forgot'"),main.indexOf("'xmode:exit'"));
  assert.ok(h.length>100);
  assert.match(h,/adminLimiter\.check\(\)/);assert.match(h,/adminLimiter\.fail\(\)/);
  assert.match(h,/admin\.RECOVERY_HASH/);assert.match(h,/adminKeyHash\(\)/);
  assert.match(h,/settings\.xmodeCode=''/);
  assert.match(read('preload.js'),/xForgot:proof=>invoke\('xmode:forgot',proof\)/);
  assert.match(html,/id="x-forgot"/);assert.match(html,/id="x-forgot-proof" type="password"/);
  assert.match(r,/api\.xForgot\(proof\)/);
  const en=JSON.parse(read('i18n/en.json'));for(const k of ['Code oublié ?','Clé admin ou 3 mots de sécurité','Clé admin ou mots de sécurité incorrects.'])assert.ok(en[k],k);
});

test('code DGBx oublié (Android) et versions séparées',()=>{
  const d=read('android/app/src/main/java/inc/codexhempreur/devgitbrowser/Dgbx.kt');
  assert.match(d,/setNeutralButton\(t\("Code oublié \?"\)\)/);assert.match(d,/unlockWithProof\(value\)/);assert.match(d,/clearCode\(\)/);
  assert.match(JSON.parse(read('android/version.json')).version,/^1\.0\.[2-9]$/);
  assert.match(read('android/CHANGELOG.md'),/^## 1\.0\.2/m);
  assert.doesNotMatch(read('CHANGELOG.md')+read('android/CHANGELOG.md'),/DGBx|SxOnSite|AdminDBG/);
});

test('Android : installation des mises à jour fiable',()=>{
  const v=read('android/app/src/main/java/inc/codexhempreur/devgitbrowser/Vault.kt');
  assert.match(v,/USER_ACTION_NOT_REQUIRED/);assert.match(v,/app\.visible\?\.get\(\)/);assert.match(v,/Notifier\.showIntent/);
  assert.match(v,/class UpdatedReceiver/);
  assert.match(read('android/app/src/main/AndroidManifest.xml'),/MY_PACKAGE_REPLACED/);
  assert.equal(JSON.parse(read('android/version.json')).version,'1.0.3');
});
