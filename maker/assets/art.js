const hue=['aqua','lemon','violet','sky','pink'];
const color=c=>'var(--'+c+')';
function rect(x,y,w,h,r,c){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+color(c)+'"/>'}
function dot(x,y,r,c){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color(c)+'"/>'}
function path(d,c){return '<path d="'+d+'" fill="'+(c?color(c):'none')+'"/>'}
function group(t,body){return '<g transform="'+t+'">'+body+'</g>'}
function star(x,y,s,c='lemon'){return group('translate('+x+' '+y+') scale('+s+')',path('M0 -29 9 -10 30 -8 15 7 18 28 0 18 -19 28 -16 7 -30 -8 -10 -11Z',c))}
function icon(i,v=1,w=1){
let a=['pink','aqua','violet'][w],b=['orange','lemon','pink'][w];
if(i===0)return group('rotate(-10 150 90)',rect(25,53,250,90,25,'blue')+rect(25,45,250,90,25,a)+dot(46,90,9,'card')+star(94,88,.87,b)+'<text x="192" y="105" text-anchor="middle" stroke="none" fill="var(--ink)" font-family="Fredoka,sans-serif" font-size="'+[23,36,56][v]+'">NOVA</text>'+path('M47 90C-2 107 4 20 48 49'));
if(i===1)return group('rotate(15 150 90)',rect(120,60,60,112,12,a)+rect(94,24,112,69,25,a)+[121,179].map(x=>dot(x,39,27,'card')+dot(x+(v-1)*10,40,12,'ink')+dot(x+(v-1)*10+4,36,3,'card')).join('')+path('M137 69 Q150 87 163 69')+rect(104,65,16,6,3,'pink')+rect(180,65,16,6,3,'pink'));
if(i===2){let n=[4,8,12][v];return group('translate(150 90)',dot(0,6,77,'blue')+dot(0,0,77,'violet')+Array.from({length:n},(_,j)=>group('rotate('+360*j/n+')','<ellipse rx="'+(n===12?8:11)+'" ry="20" cy="-45" fill="'+color(j%2?b:'orange')+'"/>')).join('')+dot(0,0,20,'card')+dot(0,0,12,'lemon'))}
if(i===3)return path('M35 128 68 92H266L237 128Z','aqua')+rect(35,128,202,26,8,'blue')+path('M237 129 266 94V124L237 150Z','sky')+group('rotate('+[18,0,-15][v]+' 153 113)',rect(83,14,144,103,7,'card')+rect(94,24,123,79,4,'sky')+dot(173,58,22,b)+path('M94 88Q125 47 159 80Q185 60 217 85V103H94Z','lime'))+rect(55,103,186,27,7,a)+dot(150,118,10,'lemon');
return group('translate(0 9)',path('M44 86 98 59 204 77 151 107Z','ink')+path('M44 86 151 107V165L44 143Z',a)+path('M151 107 204 77V133L151 165Z','blue')+group('translate('+[0,41,66][v]+' '+[0,-43,-53][v]+')',path('M39 76 96 46 208 67 151 98Z',b)+path('M39 76 151 98 208 67V81L151 112 39 90Z','orange')+group('translate(124 72) scale(1 .48)',star(0,0,.98,'violet'))))
}
function svg(content,label,view='0 0 300 180'){return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+label+'" viewBox="'+view+'" stroke="#1f1640" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+content+'</svg>'}
function hero(i){
const bot=(id,x,y,s)=>'<use href="#'+id+'" x="'+x+'" y="'+y+'" width="'+s+'" height="'+s*1.16+'" stroke="none"/>';
const printer=rect(103,56,294,243,21,'violet')+rect(125,78,250,202,8,'card')+rect(125,97,250,15,4,'blue')+path('M246 84Q246 13 340 30Q389 35 379 77')+rect(211,80,77,49,11,'orange')+dot(248,104,14,'lemon')+path('M235 129H263L252 148H246Z','ink')+rect(143,260,216,15,7,'lemon')+rect(92,282,315,48,13,'blue')+rect(211,292,77,28,7,'aqua')+dot(372,305,9,'pink')+dot(344,305,9,'lime');
return svg(rect(-8,-8,520,400,0,'sky')+dot(50,53,21,'lemon')+star(445,83,.77)+star(59,164,.55,'card')+path('M0 288Q140 252 255 284T500 270V392H0Z','lime')+printer+group('translate(145 138) scale(.7)',icon(i))+bot('bChat',4,201,121)+bot('bCode',365,207,125)+bot('bAgent',287,263,88)+path('M420 179l15 -18M429 193l24 -4M80 201l-19 -8'),'小聊、小码和 Agent 陪你打印作品','0 0 500 380')
}
