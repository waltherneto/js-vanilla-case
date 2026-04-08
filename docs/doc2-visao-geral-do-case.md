# Visão Geral do Case

## Nome do case

**Painel Operacional de Pedidos em Ambiente Restrito — Refatoração Completa em JS Vanilla**

## Resumo executivo

A aplicação é de um painel operacional usado por equipes de atendimento / logística para acompanhar pedidos em tempo quase real. Esse tipo de tela costuma permanecer aberta por muitas horas, recebe atualizações frequentes, precisa responder bem mesmo em máquinas modestas e normalmente convive com legados, integrações instáveis e pressão por resposta rápida.

---

## Situação inicial

O sistema original foi desenvolvido com foco em entrega rápida, mas sem disciplina técnica suficiente para crescimento sustentável. Ao longo do tempo, novas regras foram adicionadas diretamente no mesmo arquivo principal, tornando o comportamento da aplicação difícil de prever, medir e manter.

Como consequência, surgiram problemas percebidos em ambiente real, como:

* lentidão crescente ao longo do uso;
* aumento de consumo de memória;
* travamentos em máquinas de baixo desempenho;
* renderizações excessivas;
* inconsistência visual após múltiplas atualizações;
* comportamento instável em falhas de rede;
* dificuldade para identificar causa-raiz de incidentes.

---

## Objetivo da refatoração

O objetivo da refatoração foi transformar o front-end legado em uma base mais previsível, resiliente e mensurável, preservando o uso de **JS vanilla** e respeitando restrições comuns de projetos corporativos com legado, navegadores limitados e times mistos em senioridade.

---

## Principais eixos de melhoria

A evolução foi organizada em cinco frentes principais:

### 1. Performance de renderização

Redução de trabalho desnecessário no DOM, evitando recriações completas da interface e priorizando atualizações incrementais.

### 2. Estabilidade de execução

Controle explícito de timers, listeners, concorrência e falhas transitórias de rede.

### 3. Segurança operacional

Prevenção de vazamentos de memória, descarte de respostas obsoletas e comportamento mais previsível em uso prolongado.

### 4. Observabilidade

Criação de métricas simples para medir tempo de render, volume de chamadas, taxa de erro, tentativas de retry e comportamento degradado.

### 5. Manutenibilidade técnica

Separação de responsabilidades, redução de acoplamento e criação de uma base mais fácil de evoluir por um time com diferentes níveis de experiência.

---

## O que torna este case aderente à vaga

Vejo que esse caso apresentou muitos dos pontos centrais que a oportunidade de vaga apresenta como necessidade:

* JavaScript vanilla em profundidade;
* event loop e impactos de agendamento de tarefas;
* garbage collection e prevenção de memory leaks;
* manipulação de DOM em ambiente restrito;
* performance em contexto low-end;
* comunicação síncrona e assíncrona com API;
* resiliência inspirada em sistemas distribuídos;
* métricas e observabilidade aplicada ao front-end;
* influência técnica sobre qualidade de código e direção arquitetural.

---

## Situação que estávamos enfrentando nesse caso

O `before/` era como um sistema funcional, porém bem frágil e basicamente sem nenhuma tomada de decisão de arquitetura pensada previamente.

O `after/` foi a evolução do cenário inicial: atacando os pontos de maior risco técnico e maior impacto operacional a partir de uma análise de desempenho e gargalos, priorizando as evoluções a partir de um relacionamento esforço x impacto que equilibrou-se no decorrer do projeto.
