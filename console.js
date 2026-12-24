(() => {
  const $ = selector => document.querySelector(selector);
  const term = $('#terminal'), input = $('#line'), output = $('#output');
  $('#year').textContent = new Date().getFullYear();
  $('#destination').onchange = event => {
    $('#github-admin').href = 'https://github.com/SabbirLab/portfolio/' + event.target.value;
  };
  function openPanel(id) {
    document.getElementById(id).showModal();
    if (id === 'terminal') input.focus();
  }
  document.querySelectorAll('[data-panel]').forEach(btn => {
    btn.onclick = () => openPanel(btn.dataset.panel);
  });
  document.querySelectorAll('.utility').forEach(panel => {
    panel.querySelector('.dismiss').onclick = () => panel.close();
  });
  function write(text, style = '') {
    const line = document.createElement('div');
    line.className = style;
    line.textContent = text;
    output.append(line);
    while (output.childElementCount > 90) output.firstChild.remove();
    output.scrollTop = output.scrollHeight;
  }
  const history = [];
  let cursor = 0;
  const pages = new Map(Object.entries({home:'home', about:'about', skills:'about', projects:'work', research:'research', experience:'experience', education:'education', certificates:'certificates', contact:'contact'}));
  const cards = [...document.querySelectorAll('.project')];
  const joinText = selector => [...document.querySelectorAll(selector)].map(el => el.textContent.trim()).join(' · ');
  function run(raw) {
    input.value = '';
    input.focus();
    const command = raw.trim();
    if (!command) return;
    history.push(command);
    if (history.length > 50) history.shift();
    cursor = history.length;
    write('$ ' + command, 'entered');
    const [verb,...args] = command.toLowerCase().split(/\s+/);
    const arg = args.join(' ');
    switch (verb) {
      case 'help': return write('about · skills · research · contact\nprojects [keyword]   e.g. projects matlab\nopen 2               view project #2\ngo <section>         ' + [...pages.keys()].join(', ') + '\ntheme · admin · clear · exit');
      case 'about': case 'whoami': return write($('.copy h1').textContent + ' — ' + $('.discipline').textContent + '\n' + $('.copy p:not(.discipline)').textContent);
      case 'skills': return write(joinText('.skill-list span'));
      case 'research': return write(joinText('.interests h3'));
      case 'contact': return write($('.direct a').getAttribute('href').slice(7) + '\n' + $('.quick [title=LinkedIn]').href);
      case 'projects': {
        const rows = cards.map((card,i) => card.textContent.toLowerCase().includes(arg) ? (i+1)+'. '+card.querySelector('h3').textContent : '').filter(Boolean);
        return write(rows.length ? rows.join('\n')+'\nUse open followed by a number.' : 'No matches. Try projects without a keyword.');
      }
      case 'open': {
        const card = /^\d+$/.test(arg) && cards[Number(arg)-1];
        if (!card) return write('Choose a project number from 1 to '+cards.length+'.');
        term.close();
        $('#search').value='';
        $('#filters button').click();
        card.querySelector('details').open=true;
        card.querySelector('summary').focus({preventScroll:true});
        return card.scrollIntoView({block:'start'});
      }
      case 'go':
        if (!pages.has(arg)) return write('Unknown section. Type help to see the list.');
        term.close();
        return document.getElementById(pages.get(arg)).scrollIntoView();
      case 'theme': $('#theme').click(); return write('Theme switched.');
      case 'admin': term.close(); return openPanel('admin');
      case 'clear': return output.replaceChildren();
      case 'exit': return term.close();
      default: write('Unknown portfolio command. Type help.');
    }
  }
  $('#command').onsubmit = e => {e.preventDefault();run(input.value);};
  $('#shortcuts').querySelectorAll('button').forEach(b => b.onclick=()=>run(b.textContent));
  input.onkeydown = e => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    cursor=Math.min(history.length,Math.max(0,cursor+(e.key==='ArrowUp'?-1:1)));
    input.value=history[cursor]||'';
  };
  write('Sabbir Ahmed  /  EEE portfolio', 'welcome');
  write('Type help for commands or choose a shortcut below.\nTry projects matlab, then open 4.\n\n↑ ↓  History     Esc  Close');
})();
