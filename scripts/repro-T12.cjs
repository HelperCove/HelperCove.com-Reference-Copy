const fs=require('fs'),vm=require('vm');
function engine(slug){const s=fs.readFileSync('src/'+slug+'.html','utf8');return s.slice(s.indexOf('/* ===== ZONE 3 START'),s.indexOf('/* ===== ZONE 3 END'));}
const bmi=engine('bmi-calculator');
console.log(vm.runInNewContext(bmi+`; JSON.stringify([computeBmi({kg:35,m:1.4,age:10,units:'metric'}),computeBmi({kg:99.8,m:2,age:20,units:'metric'})].map(r=>({category:r.category.label,direction:r.direction,summary:summaryText(r)})))`));
