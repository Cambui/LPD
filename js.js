function avaliar() {
    let respostas = document.querySelectorAll("select");
    let somatorio = 0;    
    let div_resultado = document.getElementById("div_resultado");
    let resultado = document.getElementById("resultado");

    for (i = 0; i < respostas.length; i++) {
        if (respostas[i].value == "") {
            alert("Responda a questão " + (i + 1));
            respostas[i].focus();
            return;
        }

        somatorio += parseInt(respostas[i].value);
    }

    //media = somatorio / respostas.length;

    console.log(somatorio);

    if (somatorio <= 50) {
        resultado.className = "alert alert-info h3 fw-bold";
        resultado.innerText = "Resultado: Sem sinal de uso abusivo";
    } else if (somatorio <= 75) {
        resultado.className = "alert alert-warning h3 fw-bold";
        resultado.innerText = "Resultado: Possível dependência do TC de nivel leve";
    } else if (somatorio <= 100) {
        resultado.className = "alert alert-warning h3 fw-bold";
        resultado.innerText = "Resultado: Possível dependência do TC de nivel moderado";
    } else if (somatorio > 100) {
        resultado.className = "alert alert-danger h3 fw-bold";
        resultado.innerText = "Resultado: Possível dependência do TC de nivel grave";
    }

    div_resultado.style.display = "block";
}

let container = document.getElementById("container");

let questoes = [
    'Com que frequência você utiliza o TC ao longo do dia?',
    'Com que frequência você precisa levar o TC ao sair?',    
    'Com que frequência você, quando esquece o TC, costuma voltar para buscá-lo?',    
    'Com que frequência você sente ansiedade quando percebe que está sem o TC ou sem bateria?',    
    'Com que frequência você sente angústia quando percebe que está sem o TC ou sem bateria?',    
    'Com que frequência você sente pânico em alguma situação por não ter o TC por perto ou quando fica sem bateria para se comunicar?',    
    'Com que frequência você tem medo de sair sem o TC e passar mal na rua e não ter como pedir "socorro" imediato ou fazer contato com alguém de sua confiança?',    
    'Com que frequência você se sente rejeitado quando ninguém liga para você no TC?',    
    'Com que frequência você sente baixa autoestima quando vê que seus amigos recebem mais ligações no TC do que você?',    
    'Com que frequência você, com o TC, gosta de poder ser encontrado a qualquer hora?',    
    'Com que frequência você mantém o TC sempre por perto mesmo em casa?',    
    'Com que frequência você mantém o TC ligado 24h por dia?',    
    'Com que frequência você dorme com o TC ligado próximo a você?',    
    'Com que frequência você sente nervosismo por não ter o TC por perto quando fica sem bateria para se comunicar?',    
    'Com que frequência você não desliga ou não coloca no modo silencioso o seu TC quando está com amigos?',    
    'Com que frequência você não desliga ou não coloca no modo silencioso o seu TC quando está com seu par?',    
    'Com que frequência você não desliga ou não coloca no modo silencioso o seu TC quando está com a família?',    
    'Com que frequência você insere na agenda no TC o número de um médico com medo de passar mal na rua?',    
    'Com que frequência você insere na agenda no TC o número de um psicólogo com medo de passar mal na rua?',    
    'Com que frequência você insere na agenda no TC o número de um hospital com medo de passar mal na rua?',    
    'Com que frequência você acessa a internet no TC?',    
    'Com que frequência você joga no TC?',    
    'Com que frequência você não empresta o seu TC para alguém próxima por um dia?',    
    'Com que frequência você se sente inseguro sem o TC em mãos ou sem bateria?',    
    'Com que frequência você tem a sensação de estar acompanhado com o TC?',    
];

for (i = 0; i < questoes.length; i++) {
    let questao = 
    '<hr>' +
    '<div>' +
        '<h3>Questão ' + [i+1] + '</h3>' +
        '<p>' + questoes[i] +'</p>' +
        '<select name="" id="q' + [i+1] + '" class="form-select w-50 mx-auto">' +
            '<option value="">Selecione</option>' +
            '<option value="0">Não se aplica</option>' +
            '<option value="1">Nunca</option>' +
            '<option value="2">Quase nunca</option>' +
            '<option value="3">Às vezes</option>' + 
            '<option value="4">Quase sempre</option>' +
            '<option value="5">Sempre</option>' +
        '</select>' +
    '</div>';
    
    container.innerHTML += questao;
}



