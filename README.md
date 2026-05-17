# Refatorar Verificação de Auth Duplicada para Middleware

## Objetivo

API onde cada rota protegida copia e cola verificação de JWT (15 rotas, 15 cópias idênticas). Extraia para middleware autenticar() reutilizável com teste.

## Como resolver

1. Leia os comentários `// BUG:` ou `// TODO:` no código
2. Corrija os problemas identificados
3. Teste com `npm start`
4. Faça commit e push da solução

## Teste local

```bash
npm install
npm start
```
