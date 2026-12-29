# Desafio de Código: Geração de Biomas em um Mundo de Blocos

- **Módulo:** 6 — Refinando Sua Técnica com Desafios de Código Básicos em Lógica
- **Linguagem:** JavaScript

## Descrição

Simule golpes de picareta em uma rocha para coletar minérios em sequência cíclica (`Carvao`, `Ferro`, `Diamante`, `Pedra`).

> **Nota sobre o template da DIO:** o template original usa `i % minerais.length`, o que começaria no índice `1` (`Ferro`) quando `i = 1`. Para atender aos exemplos esperados (`1: Carvao`, `2: Ferro`, `3: Diamante`, `4: Pedra`), usamos `(i - 1) % minerais.length`.

## Entrada

Número inteiro positivo representando a quantidade de golpes.

## Saída

Para cada golpe `i`, exiba:

```text
{i}: {mineral}
```

## Exemplos

| Entrada | Saída |
| :--- | :--- |
| `4` | `1: Carvao`<br>`2: Ferro`<br>`3: Diamante`<br>`4: Pedra` |
| `3` | `1: Carvao`<br>`2: Ferro`<br>`3: Diamante` |
| `2` | `1: Carvao`<br>`2: Ferro` |
