var barre = document.querySelector(".barre");
var navigation = document.querySelector(".navigation");

barre.addEventListener('click', ()=>{
    navigation.classList.toggle("declencher");
})