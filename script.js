function gerarSenha() {
    let tamanho = document.getElementById("tamanho").value;
  
    let caracteres = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*";
  
    let senha = "";
  
    for (let i = 0; i < tamanho; i++) {
      let aleatorio = Math.floor(Math.random() * caracteres.length);
      senha += caracteres[aleatorio];
    }
  
    document.getElementById("resultado").value = senha;
  }