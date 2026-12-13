# Calculadora de raízes quadráticas

Aplicação web para calcular as raízes reais de uma equação do segundo grau:

```text
ax² + bx + c = 0
```

Informe os coeficientes `a`, `b` e `c` nos respectivos campos. A calculadora usa o discriminante `Δ = b² − 4ac` para determinar o resultado:

- Se `Δ > 0`, exibe as duas raízes reais distintas (`X′` e `X″`).
- Se `Δ = 0`, exibe a única raiz real (`X′`), que tem multiplicidade dois.
- Se `Δ < 0`, informa que não existem raízes reais.

O coeficiente `a` deve ser diferente de zero para que a equação seja quadrática. Todos os campos precisam ser preenchidos com valores numéricos. Use **Limpar** para apagar os coeficientes e o resultado atual.

## Executar localmente

É necessário ter Node.js e npm instalados. No terminal, acesse a pasta do projeto e instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Abra no navegador o endereço local exibido pelo Vite.

## Outros comandos

```bash
npm run build    # Gera a versão de produção em dist/
npm run preview  # Pré-visualiza a versão de produção
npm run lint     # Verifica o código com ESLint
```

## Tecnologias

- React
- Vite
