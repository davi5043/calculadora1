function somar() {
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value

    const valor1 = parseFloat(numero1)
    const valor2 = parseFloat(numero2)

    if (isNaN(valor1) || isNaN(valor2)) {
        window.document.getElementById("resultadoSoma").innerHTML = `Digite  números válidos!`
        return
    }

    const resultado = valor1 + valor2
    window.document.getElementById("resultadoSoma").innerHTML = `Resultado: ${resultado}`
}

function subtrair() {
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value

    const valor1 = parseFloat(numero1)
    const valor2 = parseFloat(numero2)

    if (isNaN(valor1) || isNaN(valor2)) {
        window.document.getElementById("resultadoSubtracao").innerHTML = `Digite números válidos!`
        return
    }

    const resultado = valor1 - valor2
    window.document.getElementById("resultadoSubtracao").innerHTML = `Resultado: ${resultado}`
}

function multiplicar() {
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value

    const valor1 = parseFloat(numero1)
    const valor2 = parseFloat(numero2)

    if (isNaN(valor1) || isNaN(valor2)) {
        window.document.getElementById("resultadoMultiplicacao").innerHTML = `Digite  números válidos!`
        return
    }

    const resultado = valor1 * valor2
    window.document.getElementById("resultadoMultiplicacao").innerHTML = `Resultado: ${resultado}`
}

function dividir() {
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value

    const valor1 = parseFloat(numero1)
    const valor2 = parseFloat(numero2)

    if (isNaN(valor1) || isNaN(valor2)) {
        window.document.getElementById("resultadoDivisao").innerHTML = `Digite  números válidos!`
        return
    }

    if (valor2 === 0) {
        window.document.getElementById("resultadoDivisao").innerHTML = `Não é possível dividir por zero.`
        return
    }

    const resultado = valor1 / valor2
    window.document.getElementById("resultadoDivisao").innerHTML = `Resultado: ${resultado}`
}

function potencia() {
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value

    const valor1 = parseFloat(numero1)
    const valor2 = parseFloat(numero2)

    if (isNaN(valor1) || isNaN(valor2)) {
        window.document.getElementById("resultadoPotencia").innerHTML = `Digite  números válidos!`
        return
    }

    const resultado = Math.pow(valor1, valor2)
    window.document.getElementById("resultadoPotencia").innerHTML = `Resultado: ${resultado}`
}

function resto() {
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value

    const valor1 = parseFloat(numero1)
    const valor2 = parseFloat(numero2)

    if (isNaN(valor1) || isNaN(valor2)) {
        window.document.getElementById("resultadoResto").innerHTML = `Digite  números válidos!`
        return
    }

    if (valor2 === 0) {
        window.document.getElementById("resultadoResto").innerHTML = `Não é possível dividir por zero.`
        return
    }

    const resultado = valor1 % valor2
    window.document.getElementById("resultadoResto").innerHTML = `Resultado: ${resultado}`
}
