const findProject = () => {
  setMenu(false);
  select('#search').focus({preventScroll:true});
  select('#work').scrollIntoView();
};
select('#find').onclick = findProject;
document.addEventListener('keydown', e=>{
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase()==='k' && !select('dialog').open){
    e.preventDefault();
    findProject();
  }
});
const localTime = new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dhaka', timeStyle:'medium'});
function tick(){select('#clock').textContent='Dhaka, BD • '+localTime.format(new Date())}
tick();
setInterval(tick,1000);
select('#message').onsubmit = e=>{
  e.preventDefault();
  const data=new FormData(e.currentTarget);
  const body=data.get('message')+'\n\n'+data.get('sender')+'\n'+data.get('email');
  location.href='mailto:sahmedeee7@gmail.com?subject=Portfolio%20inquiry&body='+encodeURIComponent(body);
};
