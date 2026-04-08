# Cenário de Negócio e Restrições

## Contexto operacional

O estudo de caso é sobre a parte do projeto referente ao painel de pedidos utilizado pelo cliente em uma operação com volume diário relativamente alto.

### Algumas informações sobre o brief do projeto na época

* O sistema recebe entre **3.500 a 8.000 pedidos por dia** dependendo do período;
* O sistema permite a visualização de aproximadamente **250 pedidos simultaneamente visíveis** por filtro ativo;
* Atualização automática a cada poucos segundos;
* Uso contínuo por **turnos longos**, com a tela aberta por várias horas;
* Execução em máquinas corporativas heterogêneas, incluindo equipamentos mais antigos;
* Necessidade de resposta rápida para ações como filtrar, pesquisar e atualizar status.

---

## Restrições técnicas

O sistema não opera no melhor cenário possível. Ele convive com limitações dentro do ambiente interno e externo da empresa.

### Ambiente

* notebooks com CPU limitada;
* baixo volume de memória disponível para o navegador;
* múltiplas abas abertas simultaneamente;
* versões de navegador nem sempre atualizadas;
* rede instável em determinados horários ou localidades.

### Restrições de software

* ausência de framework moderno no front-end;
* base de código concentrada em poucos arquivos grandes;
* dívida técnica acumulada;
* dificuldade histórica para instrumentar medições;
* integração com APIs sujeitas a timeout, latência variável e respostas fora de ordem.

---

## Riscos de negócio no cenário legado

* operadores perdem produtividade por lentidão;
* usuários passam a recarregar a página com frequência;
* ações duplicadas podem acontecer por falta de feedback confiável;
* incidentes ficam difíceis de diagnosticar;
* o time técnico trabalha de forma reativa, apagando incêndios.

---

## Meta da intervenção técnica

A refatoração busca gerar ganhos mensuráveis em quatro frentes:

1. **tempo de resposta percebido**;
2. **estabilidade em uso prolongado**;
3. **redução de erros operacionais**;
4. **capacidade de medir e sustentar evolução futura**.
5. **não mudar de stack**.
6. **implementar meios auditáveis para priorizar mudanças e seus impactos**.

---

## Escopo funcional do caso

O painel contempla um conjunto de interações suficiente para expor problemas reais de front-end legado:

* listagem de pedidos;
* filtros por status;
* busca textual;
* atualização automática periódica;
* atualização manual;
* abertura de detalhes;
* mudança de status;
* indicadores resumidos na tela.
