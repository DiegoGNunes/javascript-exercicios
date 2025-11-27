function fncadastrar(){
    //criar variáveis
    let nome="", idade=0
    //pegar o conteúdo digitado nos campos
    nome = document.getElementById("nome").value
    idade = document.getElementById("idade").value

    //mostrar com uma mensgem amigável as informações
    document.getElementById("resultado").innerText = `Olá, ${nome} sua idade é ${idade} anos`
    //limpar os campos
    document.getElementById("nome").value = ""
    document.getElementById("idade").value = ""
}