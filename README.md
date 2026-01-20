# 🎮 Calculadora de Partidas Rankeadas

Uma aplicação em JavaScript que calcula o saldo de partidas rankeadas e determina o nível de um jogador baseado em suas vitórias.

---

## 📋 Sobre o Projeto

Este projeto foi desenvolvido para calcular o desempenho de jogadores em partidas rankeadas, determinando seu nível (rank) com base no número de vitórias e calculando o saldo entre vitórias e derrotas.

---

## 🚀 Funcionalidades

- ✅ Cálculo do saldo de partidas (vitórias - derrotas)
- ✅ Determinação automática do nível do jogador
- ✅ Suporte para múltiplos jogadores
- ✅ Exibição formatada dos resultados

---

## 🏆 Sistema de Ranks

| Vitórias        | Nível        |
|-----------------|--------------|
| Menos de 10     | 🪨 Ferro     |
| 11 a 20         | 🥉 Bronze    |
| 21 a 50         | 🥈 Prata     |
| 51 a 80         | 🥇 Ouro      |
| 81 a 90         | 💎 Diamante  |
| 91 a 100        | 🏅 Lendário  |
| 101 ou mais     | 👑 Imortal   |

---

## 🛠️ Tecnologias Utilizadas

- **JavaScript (Node.js)**

### Conceitos Aplicados:
- Variáveis (`let`, `const`)
- Operadores aritméticos e de comparação
- Estruturas de decisão (`if/else if`)
- Laços de repetição (`for`)
- Funções

---

## 📦 Como Executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado na máquina

### Execução

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/Calculadora-de-partidas-Rankeadas.git
```

2. Acesse a pasta do projeto:
```bash
cd Calculadora-de-partidas-Rankeadas
```

3. Execute o arquivo:
```bash
node calculadora.js
```

---

## 📄 Exemplo de Saída

```
========================================
  CALCULADORA DE PARTIDAS RANKEADAS
========================================

--- Jogador 1 ---
Vitórias: 5 | Derrotas: 3
O Herói tem de saldo de 2 está no nível de Ferro

--- Jogador 2 ---
Vitórias: 15 | Derrotas: 8
O Herói tem de saldo de 7 está no nível de Bronze

--- Jogador 3 ---
Vitórias: 35 | Derrotas: 10
O Herói tem de saldo de 25 está no nível de Prata

--- Jogador 4 ---
Vitórias: 70 | Derrotas: 20
O Herói tem de saldo de 50 está no nível de Ouro

--- Jogador 5 ---
Vitórias: 85 | Derrotas: 15
O Herói tem de saldo de 70 está no nível de Diamante

--- Jogador 6 ---
Vitórias: 95 | Derrotas: 5
O Herói tem de saldo de 90 está no nível de Lendário

--- Jogador 7 ---
Vitórias: 150 | Derrotas: 30
O Herói tem de saldo de 120 está no nível de Imortal

========================================
```

---

## 📁 Estrutura do Projeto

```
Calculadora-de-partidas-Rankeadas/
│
├── calculadora.js    # Arquivo principal com a lógica
└── README.md         # Documentação do projeto
```

---

## 🧩 Funções Principais

### `determinarNivel(vitorias)`
Recebe o número de vitórias e retorna o nível correspondente do jogador.

### `calcularPartidasRankeadas(vitorias, derrotas)`
Calcula o saldo de partidas e determina o nível, retornando um objeto com ambos os valores.

### `exibirResultado(resultado)`
Exibe a mensagem formatada com o saldo e nível do jogador.

---

## 📝 Licença

Este projeto está sob a licença MIT. Sinta-se livre para usar e modificar.

---

## 👤 Autor

Desenvolvido como exercício de lógica de programação em JavaScript.

---

⭐ Se este projeto foi útil, considere dar uma estrela no repositório!
