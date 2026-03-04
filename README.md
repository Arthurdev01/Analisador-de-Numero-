# Analisador de Número

Um aplicativo web interativo para analisar números entre 1 e 100, calculando estatísticas como maior valor, menor valor, soma e média.

## 🎯 Funcionalidades

- ➕ Adicionar números entre 1 e 100
- 🚫 Validação de números duplicados
- 📋 Exibir lista de números adicionados
- 📊 Calcular estatísticas automaticamente:
  - **Total de números** cadastrados
  - **Maior valor** informado
  - **Menor valor** informado
  - **Soma** de todos os valores
  - **Média** dos valores digitados

## 🚀 Como Usar

1. Abra o arquivo `modelo.html` no seu navegador
2. Digite um número entre 1 e 100 no campo de entrada
3. Clique no botão **"Adicionar"** para inserir o número na lista
4. Repita quantas vezes desejar
5. Clique em **"Finalizar"** para ver as análises estatísticas

## 📁 Estrutura do Projeto

```
analisadorDeNumero/
├── modelo.html      # Página principal (HTML)
├── script.js        # Lógica da aplicação (JavaScript)
├── style.css        # Estilos e design (CSS)
└── README.md        # Este arquivo
```

## 🛠️ Tecnologias

- **HTML5** - Estrutura da página
- **CSS3** - Estilização moderna com gradiente e animações
- **JavaScript (Vanilla)** - Lógica da aplicação

## 📝 Funcionalidades Detalhadas

### Adicionar Números
- Valida se o número está entre 1 e 100
- Verifica duplicatas antes de adicionar
- Exibe mensagens de alerta para erros
- Limpa o campo de entrada automaticamente

### Análise de Dados
- Usa `Math.max()` para encontrar o maior valor
- Usa `Math.min()` para encontrar o menor valor
- Calcula a soma usando `for...of`
- Calcula a média dividindo a soma pela quantidade

## 💡 Exemplo de Uso

1. Adicione os números: 25, 42, 18, 50, 35
2. Clique em "Finalizar"
3. Resultados exibidos:
   - Ao todo, temos 5 numeros cadastrados
   - O Maior valor informado foi 50
   - O Menor valor informado foi 18
   - Somando todos os valores, temos 170
   - A media dos valores digitados é 34

## 👨‍💻 Créditos

Projeto desenvolvido durante o curso **CursoEmVideo**

## 📄 Licença

Este projeto é fornecido como material educacional.
