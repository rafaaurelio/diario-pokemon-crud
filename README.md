# 🔴 Diário de Capturas Pokémon (Pokédex Pessoal)

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![JSON Server](https://img.shields.io/badge/JSON_Server-323330?style=for-the-badge&logo=json&logoColor=white)

Uma aplicação Web *Single Page Application* (SPA) desenvolvida para gerenciar uma equipe de Pokémon. O projeto consiste em um CRUD completo (Create, Read, Update, Delete) integrado a uma API REST simulada (JSON Server) e à PokéAPI oficial.

## 🎯 Objetivo do Projeto
Este projeto foi desenvolvido como requisito de avaliação da disciplina de Desenvolvimento de Aplicações Orientada a Componentes, aplicando os conceitos fundamentais do ecossistema React, componentização, rotas e consumo de APIs.

## ✨ Funcionalidades (CRUD Completo)

- **Create (Registro Inteligente):** Cadastro de novas capturas. Ao digitar o nome do Pokémon, o sistema consome a PokéAPI para buscar automaticamente a sprite (imagem) oficial e a tipagem do monstrinho.
- **Read (Listagem):** Exibição de todos os Pokémon capturados em formato de cards, mostrando nome, nível, tipo principal e o local da captura.
- **Update (Edição):** Reaproveitamento do formulário de criação para atualizar os dados de um Pokémon já registrado (como nível e local).
- **Delete (Libertação):** Remoção de um Pokémon do banco de dados local com alerta de confirmação prévia para evitar exclusões acidentais.

## 🎨 UX, UI e Design Thinking
O projeto foi desenhado com um forte foco em usabilidade e na resolução prática e criativa de problemas de interface (Design Thinking):
* **Dark Mode Customizado:** Paleta de cores baseada em tons de chumbo e cinza superfície, com contrastes em neon e o Vermelho Vinho (`#8B0000`) para reduzir o cansaço visual e destacar os dados.
* **Feedback Visual:** Botões padronizados com animações de *Pulse Glow* para direcionar a atenção do usuário à ação principal (Call to Action).

## 🛠️ Arquitetura e Tecnologias

A arquitetura do projeto respeita a **separação de responsabilidades**, isolando a lógica de requisições HTTP dos componentes de interface.

* **Frontend:** React.js (via Vite)
* **Estilização:** CSS3 Puro (Uso de variáveis CSS para o Dark Mode)
* **Roteamento:** React Router DOM (v6)
* **Comunicação de Rede:** Axios
* **Mock Backend:** JSON Server
* **API de Suporte:** [PokéAPI](https://pokeapi.co/)

---

## 🚀 Como executar o projeto localmente

Siga os passos abaixo para rodar a aplicação e o servidor de banco de dados na sua máquina.

### 1. Pré-requisitos
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado.

### 2. Instalação das dependências
Clone este repositório e, no terminal da pasta do projeto, execute:
```bash
npm install
```

### 3. Iniciando o Banco de Dados (JSON Server)
Abra um terminal e inicie o servidor falso que simula a nossa API REST na porta 3000:
```bash
npx json-server --watch db.json --port 3000
```

### 4. Iniciando a Aplicação React (Vite)
Mantenha o terminal do JSON Server rodando, abra um novo terminal na pasta do projeto e inicie a interface:
```bash
npm run dev
```
