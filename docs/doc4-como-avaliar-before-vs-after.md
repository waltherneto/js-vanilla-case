# Como Avaliar o BEFORE vs AFTER

## Objetivo da avaliação

Esse repositório foi criado para que a comparação entre a versão legado e a versão refatorada possa ser feita de forma objetiva, e não apenas por percepção subjetiva de qualidade.

A ideia é permitir que o avaliador consiga observar diferenças concretas de comportamento entre os dois cenários.

---

## Estratégia de avaliação

A comparação deve ser realizada executando os dois ambientes sob as mesmas condições, com o mesmo volume de dados e a mesma sequência de interações.

### Cenário-base sugerido

* carga inicial com **300 registros**;
* atualização automática a cada poucos segundos;
* uso contínuo durante **10 a 15 minutos**;
* aplicação repetida de filtros e buscas;
* abertura e fechamento de detalhes;
* alternância rápida entre estados da interface;
* simulação de falhas intermitentes de rede.

---

## Indicadores que devem ser comparados

### 1. Tempo médio de renderização

Mede quanto tempo a interface leva para atualizar a lista após mudança de dados, filtro ou busca.

### 2. Quantidade de renders completos

Verifica quantas vezes a interface inteira é reconstruída desnecessariamente.

### 3. Número de listeners ativos

Ajuda a detectar crescimento indevido de handlers ao longo do uso.

### 4. Volume de chamadas HTTP

Permite identificar flood de requisições e ausência de controle de concorrência.

### 5. Taxa de erro e recuperação

Mostra como a aplicação se comporta diante de falhas transitórias.

### 6. Crescimento de memória ao longo do tempo

Ajuda a perceber sinais de vazamento ou retenção indevida de objetos e referências.

### 7. Responsividade percebida em máquina modesta

Observa atrasos visíveis em scroll, clique, filtro e interação geral.

---

## Evidências esperadas no BEFORE

Na versão legado, espera-se observar sinais como:

* aumento gradual da lentidão;
* crescimento de listeners e timers ativos;
* múltiplas requisições concorrentes para a mesma intenção do usuário;
* respostas antigas sobrescrevendo estado mais novo;
* maior volume de re-renderização desnecessária;
* pior comportamento em sessões longas.

---

## Evidências esperadas no AFTER

Na versão refatorada, espera-se observar:

* menor custo médio por atualização;
* comportamento mais estável ao longo do tempo;
* menor quantidade de trabalho de DOM;
* controle explícito de eventos e timers;
* menor redundância de chamadas à API;
* recuperação mais consistente diante de falhas transitórias;
* base mais previsível para manutenção futura.

---

## Forma de apresentação para entrevista

A comparação pode ser defendida em três camadas:

### Camada 1 — Sintoma

O que o usuário percebe no legado.

### Camada 2 — Causa técnica

Qual mecanismo do código gera o problema.

### Camada 3 — Correção e impacto

Qual melhoria foi aplicada e qual efeito mensurável ela produz.

---

## Resultado da avaliação

O sucesso deste repositório não depende apenas de "funcionar". O sucesso depende de demonstrar que a versão `after/` apresenta uma melhora sustentada em:

* eficiência;
* previsibilidade;
* resiliência;
* capacidade de observação;
* maturidade técnica da solução.
