// Calculadora de Partidas Rankeadas

// Função para determinar o nível do jogador baseado nas vitórias
function determinarNivel(vitorias) {
    let nivel;
    
    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else if (vitorias >= 101) {
        nivel = "Imortal";
    }
    
    return nivel;
}

// Função principal que calcula o saldo e retorna o resultado
function calcularPartidasRankeadas(vitorias, derrotas) {
    // Calculando o saldo de rankeadas (vitórias - derrotas)
    let saldoVitorias = vitorias - derrotas;
    
    // Determinando o nível do jogador
    let nivel = determinarNivel(vitorias);
    
    // Retornando o objeto com saldo e nível
    return {
        saldo: saldoVitorias,
        nivel: nivel
    };
}

// Função para exibir a mensagem final
function exibirResultado(resultado) {
    console.log(`O Herói tem de saldo de ${resultado.saldo} está no nível de ${resultado.nivel}`);
}

// ============================================
// Testando a calculadora com diferentes jogadores
// ============================================

// Array de jogadores para demonstrar o uso de laço de repetição
const jogadores = [
    { nome: "Jogador 1", vitorias: 5, derrotas: 3 },
    { nome: "Jogador 2", vitorias: 15, derrotas: 8 },
    { nome: "Jogador 3", vitorias: 35, derrotas: 10 },
    { nome: "Jogador 4", vitorias: 70, derrotas: 20 },
    { nome: "Jogador 5", vitorias: 85, derrotas: 15 },
    { nome: "Jogador 6", vitorias: 95, derrotas: 5 },
    { nome: "Jogador 7", vitorias: 150, derrotas: 30 }
];

console.log("========================================");
console.log("  CALCULADORA DE PARTIDAS RANKEADAS");
console.log("========================================\n");

// Usando laço de repetição para processar todos os jogadores
for (let i = 0; i < jogadores.length; i++) {
    let jogador = jogadores[i];
    
    console.log(`--- ${jogador.nome} ---`);
    console.log(`Vitórias: ${jogador.vitorias} | Derrotas: ${jogador.derrotas}`);
    
    // Chamando a função e armazenando o resultado em uma variável
    let resultado = calcularPartidasRankeadas(jogador.vitorias, jogador.derrotas);
    
    // Exibindo o resultado
    exibirResultado(resultado);
    console.log("");
}

console.log("========================================");

