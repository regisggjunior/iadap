# IADAP — Deploy (Produção)

## Pré-requisitos
- Traefik ativo (network `traefik`)
- Postgres na rede `compose_iadap_network` (`postgres_main:5432`)

## 1) Preparar env de produção
```
cd /var/www/iadap
cp .env.production.example .env.production
# Edite NEXTAUTH_SECRET e confirme NEXTAUTH_URL/DATABASE_URL
nano .env.production
```

## 2) Subir serviço principal (Node 20 + Traefik)
```
docker compose --env-file .env.production -f docker-compose.production.v2.yml up -d --build
```
Aguarde o health ficar OK e o Traefik registrar o router `iadap-main`.

## 3) Transferir tráfego do canário (se houver)
- Se `iadap_canary` estiver servindo produção, remova as labels de produção do canário (deixe só o router de staging) e mantenha apenas `iadap-main` atendendo:
```
# Editar docker-compose.staging.yml para manter só as labels de staging
# Em seguida, aplique:
docker compose -f docker-compose.staging.yml up -d
```

## 4) Limpar container antigo/porta 5001 (opcional)
Se existir algum serviço antigo expondo `5001`, pare e remova:
```
docker ps | grep iadap_main && docker stop iadap_main && docker rm iadap_main || true
```

## Verificação
```
# Roteamento via Traefik (HTTP)
curl -I https://site.iadap.com.br
# Health interno do container
curl http://127.0.0.1:3000/api/health
```

## Rollback
- Para voltar ao canário: restaure as labels de produção no `docker-compose.staging.yml` e rode `up -d` nele.
- Os arquivos anteriores permanecem intactos.

