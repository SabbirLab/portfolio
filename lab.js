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
