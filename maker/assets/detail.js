function experiment(i,k){
if(i===3){
 const gap=[24,40,56][k],slot=150-gap/2,end=150+gap/2,y=k===0?6:58;
 return svg(rect(20,143,260,25,6,'aqua')+rect(20,86,slot-20,57,4,'sky')+rect(end,86,280-end,57,4,'sky')+group('rotate('+(k===2?9:0)+' 150 134)',rect(134,y,32,75,3,'lemon'))+path('M42 49H106L98 42M106 49L98 56')+'<text x="75" y="36" font-size="15" font-weight="bold" fill="var(--ink)" stroke="none" text-anchor="middle">卡厚 0.8</text>', '槽宽变化示意，单位毫米')
}
if(i===4&&k===2)return svg(rect(38,11,224,158,30,'lemon')+rect(50,23,200,134,24,'orange')+rect(61,34,178,112,17,'lemon')+star(150,90,1.3,'violet')+path('M48 27L27 10H5')+'<text x="75" y="56" font-size="15" font-weight="bold" stroke="none" fill="var(--ink)">盖子内侧</text>','翻面看盒盖内侧的橙色定位圈');
return svg(icon(i,k),L.name)
}
function sliceView(k){
const plate=rect(24,38,252,105,23,'aqua')+dot(48,90,10,'card');
return svg([plate,star(94,88,.87)+'<text x="190" y="105" text-anchor="middle" font-size="36" font-family="Fredoka" fill="var(--violet)" stroke="none">NOVA</text>','<rect x="24" y="38" width="252" height="105" rx="23" fill="none" stroke-dasharray="5 9"/><text x="150" y="99" text-anchor="middle" stroke="none" fill="var(--ink)" font-size="18">这一层没有材料</text>'][k],'示例挂件单层截面')
}
