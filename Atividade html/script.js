// Função responsável pela simulacao do login do usuário
function fazerLogin() {
    // Exibe uma mensagem na tela avisando que o login foi realizado
    // alert() mostra uma caixa de aviso no navegador
    alert("Login efetuado");
}
//Adiciona uma verificacao de evento para o teclado
document.addEventListener("keydown", function(event){
    //verifica se a tecla clicada foi o enter
    if(event.key === "Enter"){
        //chama a funcao de login como se o botao fosse apertado
        fazerLogin();
    }
});