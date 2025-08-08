# Chatbot de Viagens com API Gemini

Este projeto é um chatbot interativo desenvolvido para sites de pacotes de viagem. Ele utiliza a API Gemini da Google para fornecer respostas inteligentes sobre destinos turísticos, além de realizar análise de imagens e sentimentos com base em opiniões de clientes.

## Funcionalidades

- **Perguntas livres**: Responde a perguntas gerais sobre destinos turísticos.
- **Comparação de destinos**: Compara destinos com base em categorias específicas.
- **Análise de imagens**: Processa imagens de destinos turísticos.
- **Análise de sentimentos**: Analisa opiniões de clientes extraídas de arquivos de texto.

## Estrutura do Projeto

- `index.js`: Arquivo principal do projeto.
- `modelo.js`: Configuração e inicialização do modelo.
- `pergunta.js`: Lida com perguntas específicas.
- `perguntaLivre.js`: Gerencia perguntas abertas.
- `processaImagem.js`: Processa imagens enviadas.
- `consultaDestino.js`: Realiza consultas sobre destinos turísticos.
- `categorizador.js`: Compara destinos por categorias.

## Como Executar

1. Certifique-se de ter o Node.js instalado.
2. Instale as dependências com o comando:
   ```bash
   npm install
   ```
3. Inicie o projeto com:
   ```bash
   node index.js
   ```

## Requisitos

- Node.js
- API Gemini da Google

## Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou enviar pull requests.

## Licença

Este projeto está licenciado sob a [MIT License](LICENSE).
