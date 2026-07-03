let nome=prompt("Digite o nome do visitante:");
let idade=Number(prompt("Digite a idade do visitante:"));
let valorIngresso=100;
let categoria="";
let valorFinal=valorIngresso;
if (idade<5) {
    valorFinal=0;
    categoria="Bebê";
}
else if (idade>=5 && idade <=12) {
    valorFinal = valorIngresso * 0.5;
    categoria = "Infantil";
}
else if (idade>= 13 && idade <=17) {
    valorFinal = valorIngresso * 0.8;
    categoria = "Juvenil";
}
else if (idade>=60) {
    valorFinal=valorIngresso * 0.7;
    categoria="Sênior";
}
else {
    valorFinal=valorIngresso;
    categoria="Adulto";
}
document.getElementById("resultado").innerHTML=(`
    <h2>Bilheteria DevParkLeal</h2>
    <p><strong>Visitante:</strong> ${nome}</p>
    <p><strong>Categoria:</strong> ${categoria}</p>
    <p><strong>Valor do ingresso:</strong> R$ ${valorFinal.toFixed(2)}</p>`
);