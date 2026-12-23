// Anochecer en Tacna. Cada unidad representa un píxel de la ilustración.
const ctx=document.querySelector("canvas").getContext("2d")
let seed=182
const rand=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n)
function box(x,y,w,h,c){
  ctx.fillStyle=c
  ctx.fillRect(Math.floor(x),Math.floor(y),w,h)
}
function gradient(y,end,...colors){
  const g=ctx.createLinearGradient(0,y,0,end)
  colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c))
  return g
}
function line(x,y,X,Y,c,size=1){
  const n=Math.max(Math.abs(x-X),Math.abs(y-Y),1)
  for(let i=0;i<=n;i++) box(x+(X-x)*i/n,y+(Y-y)*i/n,size,size,c)
}
const ink='#100c22',edge='#493369',lilac='#b286f6',pink='#ff839f'
box(0,0,360,240,gradient(0,165,'#100e23','#28154e','#632e94','#cf589b','#ff996a'))
for(let i=0;i<220;i++){
  let x=rand(360),y=rand(100)
  box(x,y,1,1,['#ffdfdc','#9868ce','#674894'][rand(3)])
  if(i%18===0){box(x-2,y,5,1,lilac);box(x,y-2,1,5,lilac);box(x,y,1,1,'white')}
}
for(let [x,y] of [[160,40],[304,20]]){
  for(let i=0;i<26;i++)box(x+i,y-i/2,2,1,'rgba(255,189,227,'+(1-i/26)+')')
}
const halo=ctx.createRadialGradient(195,117,28,195,117,90)
halo.addColorStop(0,'#ff726ba6');halo.addColorStop(1,'#ff567000')
box(0,0,360,200,halo)
for(let i=0;i<42;i++){
  const x=rand(350),y=60+rand(65)
  for(let j=0;j<8;j++)box(x+rand(32),y-rand(5),rand(30),1+rand(2),y<90?'#ad5bba47':'#ff97a259')
}
const sun=gradient(77,152,'#fff6ab','#ffaf77','#ff547b')
for(let y=-39;y<=39;y++){
  const r=Math.round(Math.sqrt(39**2-y*y))
  if(y<0||y%7>Math.floor(y/12))box(195-r,116+y,r*2+1,1,sun)
}
function ridge(points,base,light){
  let noise=0
  for(let i=1;i<points.length;i++){
    const [a,b]=points[i-1],[x,y]=points[i]
    for(let u=a;u<x;u++){
      noise=noise*.81+rand(3)-1
      let v=b+(y-b)*(u-a)/(x-a)+noise
      box(u,v,1,90,base)
      if(y>b)box(u,v,1,rand(4)+1,light)
    }
  }
}
ridge([[0,140],[94,100],[116,114],[146,128],[155,124],[196,147],[235,121],[258,114],[286,95],[360,142]],'#693577','#b55591')
ridge([[0,112],[75,133],[116,124],[147,148],[166,142],[198,158],[240,139],[300,123],[360,100]],'#41235d','#813d84')
for(let x=0;x<360;x+=4+rand(5)){
  const y=148+rand(19)-Math.floor(Math.abs(x-185)/10),w=4+rand(10)
  box(x,y,w,55,'#291948')
  if(rand(3)==0)box(x+2,y-7,1,9,edge)
  for(let j=y+2;j<185;j+=4)for(let k=1;k<w-1;k+=3)
    if(rand(3)==0)box(x+k,j,2,1,[pink,'#ffbf78',edge][rand(3)])
}
// Marco y escritorio
for(let x of [109,335]){
  box(x,0,7,200,ink);box(x+7,0,1,200,edge)
}
box(0,174,360,7,ink);box(0,174,360,1,edge)
box(0,181,360,59,gradient(181,235,'#5d335e','#241930',ink))
for(let i=0;i<200;i++)box(rand(360),182+rand(38),rand(44),1,rand(2)?'#120d275c':'#ed87ae26')
// Monitor
box(237,163,20,28,ink);box(237,167,3,22,edge)
box(222,189,51,4,ink);box(222,188,51,1,edge)
box(193,95,111,77,ink);box(191,97,115,73,ink)
box(193,95,110,1,pink);box(191,97,1,72,lilac)
box(196,100,105,64,'#392951');box(197,101,103,63,'#18152e')
box(197,101,103,6,'#34254e')
;[pink,'#ffcc87','#70e7c9'].forEach((c,i)=>box(200+i*4,103,2,2,c))
box(211,107,1,57,'#302347')
for(let i=0;i<13;i++){
  let y=111+i*4,x=216+[0,1,1,2,2,1,0,0,1,2,2,1,0][i]*5
  box(204,y,3,1,edge)
  for(let k=0;k<1+rand(5);k++){
    let w=3+rand(13)
    box(x,y,w,2,[lilac,pink,'#89ddeb','#ffc68a','#7352ae'][rand(5)])
    x+=w+3
  }
}
box(292,167,4,1,'#75efce')
// Teclado
for(let i=0;i<12;i++)box(204-i/2,198+i,83+i,1,ink)
for(let j=0;j<3;j++)for(let i=0;i<14;i++)box(206+i*6-j*2,199+j*3,5,2,j===2&&i>3&&i<10?edge:'#79539e')
box(297,200,15,7,ink);box(299,198,11,3,edge)
// Taza
box(144,178,15,12,ink);box(147,181,9,6,'#603660')
box(153,174,23,21,ink);box(155,195,19,2,ink)
box(153,174,23,2,pink);box(173,176,3,17,edge)
for(let i=0;i<16;i++)box(163+Math.sin(i/3)*2,170-i,2,1,'#ffcfdb99')
// Planta
for(let i=0;i<23;i++){
  let x=331+rand(48)-24,y=118+rand(42)
  line(331,169,x,y,ink,2)
  for(let j=0;j<14;j++)line(x+j*(331-x)/45,y+j,x+j*(331-x)/45+Math.sin(j/4)*5,y+j,ink,2)
}
box(318,166,28,5,edge);box(320,171,24,21,ink);box(320,171,3,19,'#553674')
box(0,216,360,24,ink);box(0,216,360,2,edge)

