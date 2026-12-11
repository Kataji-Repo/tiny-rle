f=require('fs'),f.writeFileSync('/output/'+(i=f.readdirSync('/input')[0]).slice(0,-2)+'out',
(''+f.readFileSync('/input/'+i)).replace(/\d+\n|(.)\1*/g,m=>+m?'':m.length+m[0]))