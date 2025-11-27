function fncalcular() {
    
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);

    
    let soma = n1 + n2;
    let subtracao = n1 - n2;
    let multiplicacao = n1 * n2;
    let divisao = n1 / n2;
    let exponenciacao = n1 ** n2
    let modulacao = n1 % n2

    
    document.getElementById("resultado").innerHTML = `
        <p><strong>Soma:</strong> ${soma}</p>
        <p><strong>Subtração:</strong> ${subtracao}</p>
        <p><strong>Multiplicação:</strong> ${multiplicacao}</p>
        <p><strong>Divisão:</strong> ${divisao}</p>
        <p><strong>Exponenciação:</strong> ${exponenciacao}</p>
        <p><strong>Modulação:</strong> ${modulacao}</p>

    `
}