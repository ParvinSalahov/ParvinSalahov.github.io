const canvas=$('#knot'),ctx=canvas.getContext('2d'),{sin,cos,PI,hypot}=Math
let shape=0,rx=.21,ry=-.24,mesh=[],grab,last,frame
function curve(t){
if(shape===0)return [sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-1.1*sin(3*t)]
if(shape===1)return [2.75*cos(t),1.65*sin(2*t),1.08*sin(t)]
return [(2.23+.53*cos(5*t))*cos(t),(2.23+.53*cos(5*t))*sin(t),.85*sin(5*t)]}
const unit=a=>a.map(v=>v/hypot(...a)),cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x]
function build(n){
shape=(n+3)%3;rx=.21;ry=-.24;mesh=[]
$('#label').textContent='Fig. 0'+(shape+1)+'  /  '+['Trefoil knot','Infinity loop','Wave ring'][shape]
for(let j=0;j<220;j++){
let t=j*PI/110,p=curve(t),d=unit(curve(t+.0001).map((v,i)=>v-p[i])),u=unit(cross(d,[0,0,1])),w=cross(d,u)
for(let k=0;k<64;k++){let a=k*PI/32,normal=u.map((v,i)=>v*cos(a)+w[i]*sin(a));mesh.push([p.map((v,i)=>v+[.78,.85,.66][shape]*normal[i]),normal])}}
draw()}
function rotate([x,y,z]){
let a=x*cos(ry)+z*sin(ry),b=z*cos(ry)-x*sin(ry),c=y*cos(rx)-b*sin(rx),r=shape===1?-.36:.35
return [a*cos(r)-c*sin(r),a*sin(r)+c*cos(r),b*cos(rx)+y*sin(rx)]}
function draw(){
let W=canvas.clientWidth,H=canvas.clientHeight,res=Math.min(devicePixelRatio,2)
if(!W||!H)return
canvas.width=W*res;canvas.height=H*res
let points=mesh.map(([p,n])=>[...rotate(p),...rotate(n)]),faces=[],x1=9,x2=-9,y1=9,y2=-9
points.forEach(([x,y,z,nx,ny,nz],i)=>{
x1=Math.min(x1,x);x2=Math.max(x2,x);y1=Math.min(y1,y);y2=Math.max(y2,y)
let a=(i+64)%points.length,b=i%64===63?-63:1
let q=[points[i],points[a],points[a+b],points[i+b]]
if(nz<-.16)return
let light=Math.min(1,Math.max(0,.38-.24*nx-.42*ny+.31*nz+.09*z))
faces.push([q,q.reduce((s,p)=>s+p[2],0),light])})
let s=Math.min(W*.96/(x2-x1),H*.946/(y2-y1))
ctx.setTransform(res*s,0,0,res*s,res*(W-s*(x1+x2))/2,res*(H-s*(y1+y2))/2)
ctx.lineJoin='round';ctx.lineWidth=.86/s
faces.sort((a,b)=>a[1]-b[1])
for(let [q,z,l] of faces){
ctx.beginPath();for(let p of q)ctx.lineTo(p[0],p[1]);ctx.closePath()
ctx.fillStyle='rgb('+Math.min(255,118+205*l)+','+(13+50*l+62*l**5)+','+(2+22*l+55*l**5)+')'
ctx.fill();ctx.strokeStyle=l>.65?'#ffb08b':'#ff673d';ctx.stroke()}}
function refresh(){cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)}
canvas.onpointerdown=e=>{grab=true;canvas.setPointerCapture(e.pointerId);last=[e.clientX,e.clientY]}
canvas.onpointermove=e=>{if(!grab)return;ry+=(e.clientX-last[0])*.009;rx-=(e.clientY-last[1])*.009;last=[e.clientX,e.clientY];refresh()}
canvas.onlostpointercapture=()=>grab=false
$('#prev').onclick=()=>build(shape-1);$('#next').onclick=()=>build(shape+1)
build(0);new ResizeObserver(refresh).observe(canvas)
