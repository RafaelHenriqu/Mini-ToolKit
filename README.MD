# 🧰 Toolkit CLI (Node.js)

Um pequeno toolkit feito em Node.js com foco em estudo e prática de conceitos básicos. O projeto roda no terminal e oferece algumas utilidades simples como geração de senha e criptografia de texto.

## 📌 Sobre o projeto

Este projeto foi desenvolvido com o objetivo de praticar lógica de programação e uso de entrada/saída no terminal com Node.js.

Ele foi intencionalmente mantido simples, evitando complexidade desnecessária. Algumas ideias iniciais foram descartadas para manter o foco no aprendizado prático.

## ⚙️ Funcionalidades

- 🔑 **Gerador de senha**
  - Cria uma senha aleatória de 16 caracteres
  - Utiliza letras maiúsculas, minúsculas e números

- ✉️ **Criptografia simples**
  - Codifica um texto utilizando Base64

- 🌐 **Opção reservada (em branco)**
  - Inicialmente seria um conversor (binário, hexadecimal, etc.)
  - Foi deixada vazia propositalmente para futuras atualizações

## 🚀 Como executar

### Pré-requisitos
- Node.js instalado

### Rodando o projeto

node index.js

## 🧠 Estrutura do código

O projeto utiliza:

- `readline` para interação com o usuário via terminal
- Funções simples para cada funcionalidade
- Uso básico de ANSI escape codes para estilização no terminal

## 📖 Decisões de desenvolvimento

- ❌ **Conversor numérico removido**
  - A ideia inicial incluía conversões (binário, hexadecimal, etc.)
  - Foi descartada por ser repetitiva e pouco desafiadora

- ❌ **Sistema de tradução com JSON**
  - Também planejado inicialmente
  - Removido para evitar complexidade desnecessária
  - Já foi implementado em outros projetos

- ✔️ **Foco no essencial**
  - O objetivo foi praticar sem Overengineering

## ⏱️ Tempo de desenvolvimento

- Aproximadamente **3 dias**
- Poderia ter sido finalizado em 1 dia, mas foi pausado por:
  - Outros projetos (ex: desenvolvimento de jogo no Roblox)

## 🔮 Possíveis melhorias futuras

- Implementar a opção 🌐 (conversor)
- Melhorar a criptografia (ex: algoritmos reais)
- Adicionar validações de entrada
- Interface mais amigável
- Modularização do código

## ⚠️ Observações

- A "criptografia" usada não é segura (Base64 ≠ criptografia real)
- Projeto voltado apenas para estudo

## 📄 Licença

Livre para uso e modificação para fins de estudo.