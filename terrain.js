// An original contour drawing. The relief is mathematical, not geographic.
function drawTerrain(canvas, dark) {
  const ctx = canvas.getContext('2d');
  const W = 720, H = 520, s = canvas.width/W;
  const ink = dark ? '#f6f2e9' : '#1b1d1a';
  const paper = dark ? '#181a18' : '#f7f5ee';
  const red = dark ? '#ff623e' : '#fa4926';
  ctx.setTransform(s,0,0,s,0,0);
  ctx.clearRect(0,0,W,H);
  const line = (x,y,a,b,w=.8,c=ink)=>{
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);
    ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke();
  };
  const cross = (x,y,r=5)=>{line(x-r,y,x+r,y,1.2);line(x,y-r,x,y+r,1.2)};
  const disk = (x,y,r,c)=>{
    ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill();
  };
  const {sin,cos,exp,pow,PI}=Math;
  // Registration marks, orbit and survey grid
  ctx.globalAlpha=.18;
  for(let x=36;x<=684;x+=108) line(x,45,x,462,.55);
  for(let y=45;y<=465;y+=84) line(36,y,684,y,.55);
  ctx.globalAlpha=.65;
  ctx.setLineDash([2,4]);line(36,185,684,185);line(450,16,450,470);
  ctx.setLineDash([]);
  ctx.globalAlpha=1;
  disk(450,185,136,red);
  ctx.globalAlpha=.25;
  for(let y=188;y<320;y+=3){
    const a=Math.sqrt(136**2-(y-185)**2);
    line(450-a,y,450+a,y,.2+.009*(y-188),paper);
  }
  ctx.globalAlpha=1;
  // Project a height field on an oblique plane, painting from back to front.
  const hill=(x,z,c,d,a,w,h)=>a*exp(-((x-c)**2/w**2+(z-d)**2/h**2));
  function point(u,z){
    const x= u+0.08*sin(z*6+u*4);
    const height= hill(x,z,.23,.39,132,.19,.27)+hill(x,z,.72,.27,207,.185,.22)
      +hill(x,z,.96,.52,84,.18,.21)+hill(x,z,.54,.70,112,.207,.195)
      +hill(x,z,.06,.79,80,.17,.27)+hill(x,z,.86,.87,56,.18,.14);
    const ripple=(sin(27*x+4*z+sin(z*9))+cos(16*x-12*z)*1.4+sin(44*x-23*z)*.48);
    const edge=pow(Math.max(0,sin(u*PI)),.48);
    return [16+578*u+112*z,289+121*z+65*u-(height+ripple*6.5)*edge];
  }
  const steps=88;
  for(let j=0;j<=steps;j++){
    const z=j/steps;
    ctx.beginPath();
    for(let i=0;i<=360;i++){
      const [x,y]=point(i/360,z);
      if(!i)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }
    ctx.lineWidth=.85+z*.55;
    ctx.strokeStyle=ink;ctx.stroke();
    ctx.lineTo(594+112*z,505);ctx.lineTo(16+112*z,505);
    ctx.closePath();ctx.fillStyle=paper;ctx.fill();
    if(j){
      for(let k=0;k<=74;k++){
        const a=point(k/74,z), b=point(k/74,(j-1)/steps);
        if(a[1]>b[1])line(...a,...b,.48);
      }
    }
  }
  ctx.fillStyle=ink;ctx.font='12px monospace';
  for(const [x,y,label,dy] of [[196,223,'01',74],[482,200,'02',92],[396,282,'03',54]]){
    const p=y-dy;
    line(x,p,x,y,.9);disk(x,p,2.1,ink);disk(x,y,5.5,paper);disk(x,y,3.7,red);
    ctx.fillStyle=ink;ctx.fillText(label,x+8,p+4);
  }
  for(const [x,y] of [[36,45],[684,45],[36,465],[684,465]])cross(x,y);
  for(let i=0;i<=30;i++)line(36,95+5*i,i%5?39:43,95+5*i,.7);
  for(let i=0;i<=24;i++)line(120+5*i,465,120+5*i,i%5?462:458,.7);
  cross(450,28,4);
}
