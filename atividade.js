/* Função para verificar os dados do formulário */
function verificar() {
  let nome = document.getElementById("nome").value;
  let idade = document.getElementById("idade").value;
  let email = document.getElementById("email").value;
  let telefone = document.getElementById("telefone").value;
  let curso = document.getElementById("curso").value;
  let dataNascimento = document.getElementById("dataNascimento").value;
  let turno = document.getElementById("turno").value;
  let p = document.getElementById("mensagem");

  /* Condições para verificar se os campos estão vazios */

  if (nome == "") {
    document.body.style.backgroundColor = "#246d54";
    p.innerHTML = "Digite o seu nome!";
    p.style.color = "red";
  } else if (idade == "" || idade <= 0) {
    document.body.style.backgroundColor = "#246d54";
    p.innerHTML = "Valor inválido para a idade!";
    p.style.color = "red";
  } else if (email == "") {
    document.body.style.backgroundColor = "#246d54";
    p.innerHTML = "Digite o seu e-mail!";
    p.style.color = "red";
  } else if (telefone == "") {
    document.body.style.backgroundColor = "#246d54";
    p.innerHTML = "Digite o seu telefone!";
    p.style.color = "red";
  } else if (curso == "") {
    document.body.style.backgroundColor = "#246d54";
    p.innerHTML = "Selecione um curso!";
    p.style.color = "red";
  } else if (dataNascimento == "") {
    document.body.style.backgroundColor = "#246d54";
    p.innerHTML = "Digite a sua data de nascimento!";
    p.style.color = "red";
  } else if (turno == "") {
    document.body.style.backgroundColor = "#246d54";
    p.innerHTML = "Selecione um turno!";
    p.style.color = "red";
  } else {
    /* declarando a classe de acordo com a idade do usuário e, dependendo da condição, o valor da variável "classe"
    será atualizado. */
    let classe;

    if (idade > 0 && idade <= 11) {
      classe = "Criança";
    } else if (idade >= 12 && idade <= 17) {
      classe = "Adolescente";
    } else if (idade >= 18 && idade <= 59) {
      classe = "Adulto";
    } else {
      classe = "Idoso";
    }
    //Evento Onclick (mudar a cor para verde claro e exibir a mensagem de sucesso)
    document.body.style.backgroundColor = "#DFF2BF";
    p.innerHTML = "Cadastro realizado com sucesso! Classificação: " + classe;
    p.style.color = "green";
  }
}

/* Função para limpar os campos do formulário */
function limpar() {
  let nome = (document.getElementById("nome").value = "");
  let idade = (document.getElementById("idade").value = "");
  let email = (document.getElementById("email").value = "");
  let telefone = (document.getElementById("telefone").value = "");
  let curso = (document.getElementById("curso").value = "");
  let dataNascimento = (document.getElementById("dataNascimento").value = "");
  let turno = (document.getElementById("turno").value = "");
  let p = document.getElementById("mensagem");
  let msg = document.getElementById("msg");
  msg.innerHTML = "";
  p.innerHTML = "";
  document.body.style.backgroundColor = "#246d54";
}
//Evento Onload
function carregarPagina() {
  let p = document.getElementById("load");
  p.innerHTML = "Página carregada com sucesso!";
}
//Evento Onmouseover e Onmouseout
function corInicial() {
  document.getElementById("titulo").style.color = "#b15837";
}
function corFinal() {
  document.getElementById("titulo").style.color = "black";
}
//Eventos Onfocus e Onblur
function focusInput1() {
  document.getElementById("nome").style.backgroundColor = "#FFF9C4";
}
function blurInput1() {
  document.getElementById("nome").style.backgroundColor = "white";
}
function focusInput2() {
  document.getElementById("idade").style.backgroundColor = "#FFF9C4";
}
function blurInput2() {
  document.getElementById("idade").style.backgroundColor = "white";
}
function focusInput3() {
  document.getElementById("email").style.backgroundColor = "#FFF9C4";
}
function blurInput3() {
  document.getElementById("email").style.backgroundColor = "white";
}
function focusInput4() {
  document.getElementById("telefone").style.backgroundColor = "#FFF9C4";
}
function blurInput4() {
  document.getElementById("telefone").style.backgroundColor = "white";
}
function focusInput5() {
  document.getElementById("curso").style.backgroundColor = "#FFF9C4";
}
function blurInput5() {
  document.getElementById("curso").style.backgroundColor = "white";
}
function focusInput6() {
  document.getElementById("dataNascimento").style.backgroundColor = "#FFF9C4";
}
function blurInput6() {
  document.getElementById("dataNascimento").style.backgroundColor = "white";
}
function focusInput7() {
  document.getElementById("turno").style.backgroundColor = "#FFF9C4";
}
function blurInput7() {
  document.getElementById("turno").style.backgroundColor = "white";
}
//Evento Onchange
function exibir() {
  let curso = document.getElementById("curso").value;
  let msg = document.getElementById("msg");
  msg.innerHTML = "Curso selecionado: " + curso;
}
