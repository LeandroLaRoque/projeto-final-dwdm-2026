// Menu hambúrguer: ao clicar no botão, mostra ou esconde o menu
const botao = document.querySelector('.menu-toggle');
const menu = document.querySelector('.itens');

botao.addEventListener('click', function () {
    menu.classList.toggle('aberto');
});
