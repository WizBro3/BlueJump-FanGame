const guide = document.querySelector('.guide');
const help = document.getElementById('help');
guide.addEventListener('click', () => {
  help.hidden = !help.hidden;
  guide.setAttribute('aria-expanded', String(!help.hidden));
});

const dialog = document.querySelector('dialog');
const photo = dialog.querySelector('.large');
const save = dialog.querySelector('.save');
const group = dialog.querySelector('[role="group"]');
const prints = [...document.querySelectorAll('.prints article')];
let selected = 0;

function show(index) {
  selected = index;
  const print = prints[index];
  const preview = print.querySelector('img');
  photo.src = preview.src;
  photo.alt = preview.alt;
  const link = print.querySelector('a');
  save.href = link.href;
  save.setAttribute('aria-label', link.getAttribute('aria-label'));
  [...group.children].forEach((button, i) => {
    button.setAttribute('aria-pressed', String(i === selected));
  });
}

prints.forEach((print, index) => {
  const button = document.createElement('button');
  button.textContent = print.querySelector('h3').textContent;
  button.addEventListener('click', () => show(index));
  group.append(button);
  print.querySelector('.preview').addEventListener('click', () => {
    show(index);
    dialog.showModal();
  });
});

dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    const step = event.key === 'ArrowLeft' ? -1 : 1;
    show((selected + prints.length + step) % prints.length);
  }
});
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
