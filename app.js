let Colection = document.querySelector('.Colection');
let About = document.querySelector('.About');
let Contacts = document.querySelector('.Contacts');
let text = document.querySelectorAll('.text');
let textarea = document.querySelector('.textarea');
let advantages =document.querySelector('.advantages');
let Choose = document.querySelector('.Choose');
let products = document.querySelector('.products');
let All = document.querySelector('.All');
window.onload = function (){
 All.style.display = 'none';
};
Colection.addEventListener('click', () => {
    console.log('Клік спрацював!');
    text.forEach((singleText) => {
        singleText.style.display = 'block';
    });
    textarea.style.display = 'none';
    advantages.style.display ='none';
    Choose.style.display = 'none';
    All.style.display = 'grid';
    products.style.display = 'grid';
});
About.addEventListener('click', () => {
    text.forEach((singleText) => {
        singleText.style.display = 'block';
    });
    textarea.style.display = 'block';
    advantages.style.display='grid';
    Choose.style.display = 'flex';
    All.style.display = 'none';
    products.style.display = 'grid';
})


