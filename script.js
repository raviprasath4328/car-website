const menu = document.querySelector('#mobile-menu');
const nav = document.querySelector('#nav-menu');

menu.addEventListener('click', () => {
    // This "toggles" the class. If it's there, it removes it. If not, it adds it.
    menu.classList.toggle('is-active');
    nav.classList.toggle('active');
});
function toggleMenu(){

let menu = document.getElementById("navMenu");

menu.classList.toggle("active");

}