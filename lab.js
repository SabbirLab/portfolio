(() => {
  const $ = s => document.querySelector(s);
  function choice(group, change) {
    const buttons = [...document.querySelectorAll(group+' button')];
    buttons.forEach((b,i)=>b.onclick=()=>{
      buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
      change(i,b);
    });
  }
  choice('.modes',(_,b)=>{
    document.querySelectorAll('.experiment').forEach(el=>el.hidden=el.id!==b.getAttribute('aria-controls'));
  });
  let request=0, state=0;
  const codes=['000000','100000','110000','111000','000100','000110','000111'];
  function show(n) {
    state=n;
    $('#state').textContent='State '+'ABCDEFG'[n]+' · '+(n===0?'Idle':n<4?'Left':'Right');
    $('#bits').textContent=codes[n];
    document.querySelectorAll('.lamps i').forEach((el,i)=>el.classList.toggle('on',codes[n][i]==='1'));
  }
  choice('.directions',i=>{request=i;});
  $('#advance').onclick=()=>show(state===0?(request===1?4:1):state%3===0?0:state+1);
  $('#rst').onclick=()=>show(0);
  choice('.load',i=>{
    $('#volts').textContent=i?'20 V':'22 V';
    $('.gauge i').style.width=i?'90.909%':'100%';
  });
  const sun=$('#sun');
  sun.oninput=()=>{
    const incident=Number(sun.value), power=incident*5*.96/1000;
    $('#sun-value').textContent=incident+' W/m²';
    $('#ac').textContent=Math.min(4,power).toFixed(2)+' kW';
    $('#clipping').textContent=power>4?'Inverter limit reached · '+(power-4).toFixed(2)+' kW clipped':'Below inverter limit · no clipping';
  };
  sun.oninput();
  const clear=$('#reset-query');
  function update(){
    clear.hidden=!!$('.project:not([hidden])');
  }
  $('#search').addEventListener('input',()=>queueMicrotask(update));
  $('#filters').addEventListener('click',update);
  clear.onclick=()=>{$('#search').value='';$('#filters button').click();$('#search').focus();};
  document.querySelectorAll('.project details').forEach(notes=>{
    notes.addEventListener('toggle',()=>notes.closest('article').classList.toggle('expanded',notes.open));
  });
})();

(() => {
  const byId = id => document.getElementById(id);
  document.querySelectorAll('[data-mode]').forEach(a => a.onclick = () =>
    document.querySelector('.modes [aria-controls="'+a.dataset.mode+'"]').click());
  document.querySelectorAll('a[href="#wifi"]').forEach(a => a.onclick = () => {
    if(byId('wifi').hidden){
      byId('search').value='';
      byId('filters').querySelector('button').click();
    }
  });
  const floor=byId('floor'), canvas=floor.querySelector('canvas'), ctx=canvas.getContext('2d');
  let x=3,y=3,wall=false;
  const signal=(i,j)=>-42-20*Math.log10(Math.max(1,Math.hypot(i-x,j-y)))
    -(wall && (i<6)!==(x<6) ? 7 : 0);
  function draw(){
    for(let i=0;i<24;i++)for(let j=0;j<12;j++){
      const t=Math.max(0,Math.min(1,(signal(i,j)+76)/23));
      ctx.fillStyle='hsl('+(232-72*t)+' 63% '+(29+19*t)+'%)';
      ctx.fillRect(i*640/24,j*640/24,27,27);
      ctx.strokeStyle='#ffffff23';
      ctx.strokeRect(i*640/24,j*640/24,640/24,640/24);
    }
    ctx.fillStyle='#ffbf60';
    if(wall) ctx.fillRect(156,0,8,320);
    function marker(i,j,name){
      const px=(i+.5)*640/24,py=(j+.5)*640/24;
      ctx.beginPath();ctx.arc(px,py,21,0,2*Math.PI);
      ctx.fillStyle=name.startsWith('R')?'#fff':'#101c35';ctx.fill();
      ctx.font='bold 26px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillStyle=name.startsWith('R')?'#101c35':'white';ctx.fillText(name,px,py+1);
    }
    let count=0;
    for(const [i,j,name] of [[3,8,'A'],[19,3,'B']]){
      const db=Number(signal(i,j).toFixed(1));
      if(db>=-65) count++;
      byId('desk'+name).textContent=name+' '+db+' dBm'+(db>=-65?' ✓':'');
      if(x!==i||y!==j) marker(i,j,name);
    }
    marker(x,y,x===3&&y===8?'RA':x===19&&y===3?'RB':'R');
    byId('score').textContent=count===2?'2/2 ✓ Covered!':count+'/2';
    byId('wall').textContent=wall?'Wall on':'Wall off';
    byId('wall').setAttribute('aria-pressed',wall);
    floor.setAttribute('aria-label','Router R, column '+(x+1)+', row '+(y+1)+'. Move with arrows. '+byId('deskA').textContent+', '+byId('deskB').textContent);
  }
  function move(i,j){x=Math.max(1,Math.min(22,i));y=Math.max(1,Math.min(10,j));draw();}
  floor.onclick=e=>{
    const r=canvas.getBoundingClientRect();
    if(e.detail) move(Math.floor(24*(e.clientX-r.left)/r.width),Math.floor(12*(e.clientY-r.top)/r.height));
    else move(11,6);
  };
  floor.onkeydown=e=>{
    const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(d){e.preventDefault();move(x+d[0],y+d[1]);}
  };
  byId('wall').onclick=()=>{wall=!wall;draw();};
  byId('restart').onclick=()=>{wall=false;move(3,3);};
  draw();

  const inputs=[0,0], seen=new Set();
  const switches=[[96,42,'pA'],[224,42,'pB'],[160,99,'nA'],[160,144,'nB']].map(([cx,cy,name])=>{
    const g=document.createElementNS('http://www.w3.org/2000/svg','g');
    g.setAttribute('transform','translate('+cx+' '+cy+')');
    g.innerHTML='<circle r="3"/><circle cy="31" r="3"/><path stroke="currentColor" stroke-width="3"/><text x="-43" y="20">'+name+'</text>';
    byId('nand').append(g);
    return g;
  });
  function render(){
    const key=inputs.join(''), result=Number(key!=='11');
    seen.add(key);
    byId('pairs').textContent=seen.size+'/4 pairs tried';
    byId('gate').textContent='Y = '+result+(result?' · High':' · Low ✓');
    switches.forEach((g,i)=>{
      const on=inputs[i%2]===Number(i>=2);
      g.classList.toggle('closed',on);
      g.querySelector('path').setAttribute('d',on?'M0 0V31':'M0 0L17 24');
    });
    ['A','B'].forEach((name,i)=>{
      const b=byId('in'+name);
      b.textContent=name+' = '+inputs[i];
      b.setAttribute('aria-pressed',!!inputs[i]);
      b.onclick=()=>{inputs[i]^=1;render();};
    });
    byId('truth').innerHTML=['00','01','10','11'].map(pair=>{
      const tag=pair===key?'strong':'span';
      return '<'+tag+'>'+pair+'→'+(seen.has(pair)?Number(pair!=='11'):'?')+'</'+tag+'>';
    }).join('');
  }
  render();
})();
