var contador = 0

var visor = document.getElementById('visor')

var botaoDiminuir = document.getElementById('botao-diminuir')
botaoDiminuir.addEventListener('click', diminuir)

var botaoAumentar = document.getElementById('botao-aumentar')
botaoAumentar.addEventListener('click', aumentar)

var botaoZerar = document.getElementById('botao-zerar')
botaoZerar.addEventListener('click', zerar)

function diminuir() {
    contador -= 1
    visor.innerText = contador
}

function aumentar() {
    contador += 1
    visor.innerText = contador
}

function zerar() {
    contador = 0
    visor.innerText = contador
}