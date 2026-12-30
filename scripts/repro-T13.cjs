const fs=require('fs'),vm=require('vm'); const s=fs.readFileSync('src/regex-tester.html','utf8'); const code=s.slice(s.indexOf('/* ===== ZONE 3 START'),s.indexOf('/* ===== ZONE 3 END'));
console.log('empty ^$:',vm.runInNewContext(code+`;analyze('', '^$', 'g', '').matchCount`));
try { vm.runInNewContext(code+`;analyze('a'.repeat(32)+'!', '^(a+)+$', 'g', '')`,{}, {timeout:1000}); console.log('completed'); } catch(e) { console.log(e.code+': '+e.message); }
