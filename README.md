# Case para Tech Lead HTML/JavaScript Vanilla

## Before vs After em um Painel Operacional com JavaScript Vanilla

Este repositório apresenta um case técnico ocorrido em um cliente. Esse case conta com um cenário real de manutenção e evolução de um front-end legado em **JS Vanilla**, com foco em temas diretamente aderentes a esta vaga.

O objetivo é demonstrar capacidade de:

* diagnosticar problemas reais em código legado;
* propor melhorias com impacto mensurável;
* trabalhar performance em ambiente restrito;
* reduzir riscos de memory leak e concorrência descontrolada;
* aplicar resiliência e observabilidade no cliente;
* conduzir uma refatoração pragmática sem trocar de stack.

---

## Contexto do case

A aplicação é um **painel operacional de pedidos** usado pelo atendimento / logística de uma empresa multinacional.

### Premissas do cenário

* entre **3.500 e 8.000 pedidos por dia**;
* até **300 pedidos visíveis simultaneamente**;
* tela aberta por muitas horas durante o expediente;
* atualização automática periódica;
* uso em máquinas corporativas com recursos limitados;
* variação de latência e falhas intermitentes de rede.

Esse era o contexto no momento da minha entrada no projeto, e como já podemos ver temos problemas típicos de aplicações legadas que dependem fortemente de DOM, timers, eventos e comunicação assíncrona.

---

## Estrutura do projeto

```text
tech-lead-js-vanilla-case/
├─ docs/
│  ├─ 00-indice-do-case-tech-lead-js-vanilla.md
│  ├─ 01-visao-geral-do-case.md
│  ├─ 02-cenario-de-negocio-e-restricoes.md
│  ├─ 03-como-avaliar-before-vs-after.md
│  └─ 04-resultados-esperados.md
├─ before/
│  ├─ index.html
│  ├─ styles.css
│  └─ app.js
├─ after/
│  ├─ index.html
│  ├─ styles.css
│  ├─ app.js
│  ├─ services/
│  │  ├─ api.js
│  │  └─ metrics.js
│  ├─ ui/
│  │  ├─ renderer.js
│  │  └─ events.js
│  └─ core/
│     ├─ scheduler.js
│     ├─ resilience.js
│     └─ state.js
├─ scripts/
│  └─ benchmark.js
└─ package.json
```

---

## Objetivo da comparação

O projeto foi dividido em duas versões:

### `before/`

O painel antigo. Funcional, porém frágil. A versão legada concentra problemas como:

* renderização completa e frequente da interface;
* rebinding de listeners a cada render;
* múltiplos timers sem governança;
* flood de chamadas;
* ausência de controle de concorrência;
* respostas obsoletas sobrescrevendo estado atual;
* risco de vazamento de memória;
* ausência de métricas operacionais.

### `after/`

É a refatoração aplicada, mantendo **JS Vanilla** e atacando os pontos de maior risco técnico. As principais direções de engenharia aplicadas foram:

* separação de responsabilidades;
* renderização incremental;
* event delegation;
* debounce e throttle;
* single-flight polling;
* descarte de respostas obsoletas;
* retry com backoff;
* timeout e circuit breaker leve;
* cleanup explícito de eventos e timers;
* observabilidade mínima no cliente.

---

## O que este case demonstra

### 1. Domínio de JavaScript Vanilla

Sem depender de frameworks para abstrair problemas de base.

### 2. Entendimento de event loop e custo da thread principal

Com atenção especial ao impacto de renderização, timers, fila de tarefas e responsividade da interface.

### 3. Entendimento de garbage collection e memory leaks

A partir da prevenção de retenção indevida de referências, listeners e timers órfãos.

### 4. Manipulação de DOM em ambiente restrito

Com foco em reduzir trabalho desnecessário e melhorar o comportamento em sessões longas.

### 5. Resiliência inspirada em sistemas distribuídos

Aplicando conceitos como retry, backoff, descarte de resposta obsoleta e circuit breaker também no cliente.

### 6. Observabilidade

Transformando sintomas em evidência mensurável.

---

## Como executar

### Opção 1 — execução simples

Abrir o `index.html` de cada pasta diretamente no navegador:

* `before/index.html`
* `after/index.html`

### Opção 2 — servidor local

Servir o projeto com qualquer servidor estático simples.

Exemplos:

```bash
npx serve .
```

ou

```bash
python -m http.server 8080
```

---

## Como testar o BEFORE

Na versão legado, observe:

* re-renderizações frequentes;
* handlers sendo recriados;
* degradação após uso contínuo;
* comportamento inconsistente sob falhas;
* ausência de proteção contra concorrência.

Experimentos sugeridos:

* digitar rapidamente na busca;
* alternar filtros repetidamente;
* manter a tela aberta por vários minutos;
* clicar em atualizar várias vezes em sequência.

---

## Como testar o AFTER

Na versão refatorada, observe:

* menor redundância de chamadas;
* maior estabilidade em uso contínuo;
* menor custo de atualização visual;
* controle mais previsível de polling;
* recuperação mais organizada diante de falhas transitórias;
* métricas operacionais disponíveis.

Para inspecionar métricas da versão `after/`, use no console:

```javascript
window.__CASE_AFTER__.getMetrics()
```

Para snapshot via benchmark:

```javascript
window.__CASE_BENCHMARK__.runAfterSnapshot()
```

---

## Indicadores a comparar

A avaliação entre before e after deve considerar:

* tempo médio de renderização;
* volume de chamadas HTTP;
* número de listeners ativos;
* número de renders;
* retries executados;
* taxa de erro;
* descarte de respostas obsoletas;
* estabilidade em sessão longa;
* comportamento percebido em máquina modesta.

---

## Leituras esperadas do resultado

Em um cenário como este, o ganho mais importante não é apenas “ficar mais rápido”.

O ganho principal é a combinação de:

* **previsibilidade**;
* **estabilidade**;
* **redução de risco operacional**;
* **capacidade de medir impacto técnico**.

---

## Conclusão

Este case foi é uma situação muito comum em empresas: um sistema que funciona, mas cuja base técnica passou a limitar evolução, performance e confiabilidade.

A ação executada e apresentado no `after/` demonstra uma resposta de nível sênior/lead:

* pragmática;
* mensurável;
* aderente à stack existente;
* orientada a impacto real.
