
console.log(document.getElementsByTagName('p'));

let liElements = document.getElementsByTagName('li');
for (let li of liElements) {
  console.log(li.textContent);
}

let h2Elements = document.getElementsByTagName('h2');
for (let h2 of h2Elements) {
  h2.style.color = 'purple';
}

console.log('Number of div tags:', document.getElementsByTagName('div').length);

let imgElements = document.getElementsByTagName('img');
for (let img of imgElements) {
  img.style.width = '200px';
}

let sectionElements = document.getElementsByTagName('section');
for (let sec of sectionElements) {
  sec.style.border = '2px solid red';
}

let h1Elements = document.getElementsByTagName('h1');
for (let h1 of h1Elements) {
  h1.style.fontSize = '32px';
}

let tableElements = document.getElementsByTagName('table');
for (let table of tableElements) {
  table.style.backgroundColor = 'lightyellow';
}

let buttonElements = document.getElementsByTagName('button');
for (let btn of buttonElements) {
  btn.classList.add('rounded');
}

let footerElements = document.getElementsByTagName('footer');
for (let foot of footerElements) {
  foot.style.display = 'none';
}


let firstH1 = document.querySelector('h1');
if (firstH1) firstH1.textContent = 'Changed First H1';

let highlightEl = document.querySelector('.highlight');
if (highlightEl) highlightEl.style.fontWeight = 'bold';

let mainEl = document.querySelector('#main');
if (mainEl) mainEl.style.backgroundColor = 'lightblue';

let firstInput = document.querySelector('input');
if (firstInput) firstInput.value = 'Hello';

let cardP = document.querySelector('.card p');
if (cardP) cardP.style.textDecoration = 'underline';

let cardTitle = document.querySelector('.card .title');
if (cardTitle) cardTitle.style.fontFamily = 'Arial, sans-serif';

let firstBtn = document.querySelector('button.btn');
if (firstBtn) firstBtn.textContent = 'Clicked';

let labelEl = document.querySelector('label');
if (labelEl) labelEl.style.color = 'green';

let navLi = document.querySelector('.nav > li');
if (navLi) console.log(navLi.textContent);

let firstImgSection = document.querySelector('section img');
if (firstImgSection) firstImgSection.src = 'https://via.placeholder.com/300';



let items = document.querySelectorAll('.item');
console.log(items);

let menuItems = document.querySelectorAll('.menu-item');
for (let item of menuItems) {
  item.style.color = 'blue';
}

let aTags = document.querySelectorAll('a');
for (let a of aTags) {
  a.style.textDecoration = 'underline';
}

let linkEls = document.querySelectorAll('.link');
for (let link of linkEls) {
  link.classList.add('hovered');
}

let inputs = document.querySelectorAll('input');
for (let input of inputs) {
  input.value = '';
}

let notifications = document.querySelectorAll('.notification');
for (let note of notifications) {
  note.style.backgroundColor = 'pink';
}

let cards = document.querySelectorAll('.card');
console.log('Number of cards:', cards.length);

let errors = document.querySelectorAll('.error');
for (let err of errors) {
  err.textContent = 'Fixed';
}

let emojis = document.querySelectorAll('.emoji');
for (let emoji of emojis) {
  emoji.innerHTML += ' 😊';
}

let tds = document.querySelectorAll('td');
for (let td of tds) {
  td.style.border = '1px solid gray';
}
