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
  location.href=select('.direct a').getAttribute('href')+'?subject=Portfolio%20inquiry&body='+encodeURIComponent(body);
};

const motionControl = select('#motion');
const portraitCard = select('.profile');
motionControl.hidden = false;
motionControl.addEventListener('click', () => {
  const paused = portraitCard.classList.toggle('paused');
  motionControl.setAttribute('aria-label', paused ? 'Play card animation' : 'Pause card animation');
  motionControl.querySelector('path').setAttribute('d', paused ? 'M5 3L17 10L5 17Z' : 'M5 4h3v12H5zm7 0h3v12h-3z');
});

// Project links should also work after visitors search or select a category.
function revealProject(hash) {
  const project = document.getElementById(hash.slice(1));
  if (!project?.classList.contains('project')) return;
  if (project.hidden) {
    select('#search').value = '';
    select('#filters button').click();
  }
  project.querySelector('details').open = true;
  project.focus({preventScroll:true});
  project.scrollIntoView({block:'start'});
}
document.querySelectorAll('a[href^="#"]').forEach(link => {
  if (document.getElementById(link.hash.slice(1))?.classList.contains('project')) {
    link.addEventListener('click', event => {
      if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey)
        revealProject(link.hash);
    });
  }
});
window.addEventListener('hashchange', () => revealProject(location.hash));
if (location.hash) revealProject(location.hash);
