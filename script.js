// ==========================================
// EFEITO DE DIGITAÇÃO
// ==========================================

function ativaLetra(elemento) {

    if (!elemento) return;

    const arrTexto = elemento.innerHTML.split('');

    elemento.innerHTML = '';

    arrTexto.forEach((letra, i) => {

        setTimeout(() => {
            elemento.innerHTML += letra;
        }, 75 * i);

    });
}

const titulo = document.querySelector('.digitando');

ativaLetra(titulo);


// ==========================================
// MENU MOBILE
// ==========================================

const menu = document.querySelector('nav i');
const navegacao = document.querySelector('.navegacao-primaria');

if (menu && navegacao) {

    menu.addEventListener('click', () => {

        menu.classList.toggle('fa-bars');
        menu.classList.toggle('fa-xmark');

        navegacao.classList.toggle('ativo');

    });

}


// ==========================================
// FECHAR MENU AO CLICAR EM UM LINK
// ==========================================

const linksMenu = document.querySelectorAll('.navegacao-primaria a');

linksMenu.forEach((link) => {

    link.addEventListener('click', () => {

        navegacao.classList.remove('ativo');

        if (menu) {
            menu.classList.remove('fa-xmark');
            menu.classList.add('fa-bars');
        }

    });

});


// ==========================================
// PROJETOS
// ==========================================

const listaProjetos = document.querySelectorAll(
    '.projects_armazenamento ul li'
);

const botoesProjetos = document.querySelectorAll(
    '.project_navegacao li'
);


// Deixa os projetos visíveis inicialmente

listaProjetos.forEach((projeto) => {

    projeto.classList.add('ativo');

});


// ==========================================
// ANIMAÇÃO AO APARECER NA TELA
// ==========================================

const elementos = document.querySelectorAll(
    '.sobre, .services, .projects'
);

const observador = new IntersectionObserver(
    (entradas) => {

        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {

                entrada.target.classList.add('ativo');

            }

        });

    },
    {
        threshold: 0.15
    }
);


elementos.forEach((elemento) => {

    observador.observe(elemento);

});