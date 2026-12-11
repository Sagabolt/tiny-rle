f=require('fs'),
f.writeFileSync('/output/'+(i=f.readdirSync('/input')),f.readFileSync('/input/'+i,'utf8').split('\n').slice(1).join('\n').replace(/(.)\1*/g,s=>s.length+s[0]))