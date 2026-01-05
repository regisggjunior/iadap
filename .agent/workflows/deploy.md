---
description: Como fazer deploy do IADAP em staging e produção
---

# 🚀 Deploy IADAP - Guia Completo

## Visão Geral da Arquitetura

O IADAP possui **dois ambientes** rodando simultaneamente:

| Ambiente | Container | Porta | URL | Uso |
|----------|-----------|-------|-----|-----|
| **Produção** | `iadap_main` | 5001 | https://site.iadap.com.br | Usuários finais |
| **Staging** | `iadap_dev_live` | 5003 | https://staging.iadap.com.br | Testes e validação |

---

## 📋 Pré-requisitos

- Docker e Docker Compose instalados
- Acesso à rede `traefik` e `compose_iadap_network`
- Arquivo `.env.production` configurado
- Traefik rodando como proxy reverso (porta 80/443)

---

## 🔄 Fluxo de Trabalho Recomendado

```
1. Editar código fonte
        ↓
2. Hot Reload automático em Staging (~2-5s)
        ↓
3. Validar em https://staging.iadap.com.br
        ↓
4. Aprovar alterações
        ↓
5. Deploy em Produção (build completo)
```

---

## 🧪 AMBIENTE DE STAGING

### Iniciar Staging (se não estiver rodando)
```bash
cd /var/www/iadap
docker compose --env-file .env.production -f docker-compose.dev.yml up -d
```

### Verificar Status do Staging
```bash
docker ps --filter "name=iadap_dev_live"
docker logs iadap_dev_live --tail 50
```

### Hot Reload
O staging usa **Next.js Turbopack** em modo desenvolvimento. Qualquer alteração nos arquivos dentro de `/var/www/iadap/src/` será refletida automaticamente em ~2-5 segundos.

**NÃO é necessário reiniciar o container para ver alterações de código!**

### Reiniciar Staging (se necessário)
```bash
docker compose --env-file .env.production -f docker-compose.dev.yml restart
```

### Parar Staging
```bash
docker compose --env-file .env.production -f docker-compose.dev.yml down
```

---

## 🚀 DEPLOY EM PRODUÇÃO

### ⚠️ IMPORTANTE: Checklist Pré-Deploy
- [ ] Todas as alterações validadas em staging
- [ ] Nenhum erro no console do navegador em staging
- [ ] Funcionalidades testadas manualmente
- [ ] Horário de baixo tráfego (se possível)

### Comando de Deploy em Produção
```bash
cd /var/www/iadap

# Remove container antigo e faz build + deploy
docker rm -f iadap_main && \
docker compose --env-file .env.production -f docker-compose.production.v2.yml up -d --build
```

### Acompanhar Build
```bash
# Ver logs do build em tempo real
docker logs iadap_main -f
```

### Verificar Status Pós-Deploy
```bash
# Verificar se container está healthy
docker ps --filter "name=iadap_main"

# Testar health check
curl -I http://localhost:5001/api/health

# Testar acesso externo
curl -I https://site.iadap.com.br
```

---

## 📁 Arquivos de Configuração

### docker-compose.dev.yml (Staging)
- Dockerfile: `Dockerfile.dev`
- Mode: Development (npm run dev)
- Hot Reload: Sim (Turbopack)
- Recursos: CPU 0.80, RAM 1GB
- Porta: 5003 → 3000

### docker-compose.production.v2.yml (Produção)
- Dockerfile: `Dockerfile.node20`
- Mode: Production (standalone build)
- Hot Reload: Não
- Porta: 5001 → 3000
- Health Check: Ativo

---

## ⚠️ CUIDADOS IMPORTANTES

### Não Afetar Outras Aplicações
1. **NUNCA** use `docker system prune` sem filtros
2. Use APENAS os comandos com `-f` especificando o arquivo compose correto
3. Os containers do IADAP usam a network `traefik` que é compartilhada
4. O PostgreSQL (`postgres_main`) é compartilhado - **NUNCA** reinicie sem necessidade

### Containers Compartilhados (NÃO REINICIAR)
- `traefik_main` - Proxy reverso de TODAS as aplicações
- `postgres_main` - Database compartilhado
- `portainer_main` - Gestão Docker
- `esquematizo-production` - Outra aplicação em produção

### Rollback de Emergência
Se algo der errado em produção:
```bash
# Para o container com problema
docker stop iadap_main

# Verifica a imagem anterior
docker images | grep iadap

# Inicia com a imagem anterior (se disponível)
docker start iadap_main

# Se precisar rebuild completo
docker compose --env-file .env.production -f docker-compose.production.v2.yml up -d --build
```

---

## 🔧 Troubleshooting

### Staging não responde (502 Bad Gateway)
```bash
# Verificar se container está rodando
docker ps --filter "name=iadap_dev_live"

# Ver logs para erros
docker logs iadap_dev_live --tail 100

# Reiniciar container
docker compose --env-file .env.production -f docker-compose.dev.yml restart
```

### Produção não responde
```bash
# Verificar health
docker inspect iadap_main --format='{{.State.Health.Status}}'

# Ver logs
docker logs iadap_main --tail 100

# Verificar se porta está mapeada
curl -I http://localhost:5001
```

### Build falha
```bash
# Ver logs completos do build
docker compose --env-file .env.production -f docker-compose.production.v2.yml logs

# Limpar cache de build (usar com cuidado)
docker builder prune -f
```

---

## 📊 Monitoramento

### Verificar Recursos dos Containers
```bash
docker stats iadap_main iadap_dev_live --no-stream
```

### Health Check Manual
```bash
# Produção
curl http://localhost:5001/api/health

# Staging
curl http://localhost:5003/api/health
```

---

*Documentação atualizada em: 22/12/2025*
