#!/bin/bash
# =============================================================================
# IADAP - Script de Deploy para Produção
# =============================================================================
#
# Uso: ./deploy-prod.sh
#
# Este script faz o deploy do IADAP para produção.
# Certifique-se de ter validado as alterações em staging antes!
#
# URL Staging: https://staging.iadap.com.br
# URL Produção: https://site.iadap.com.br
# =============================================================================

set -e

echo "=============================================="
echo "  IADAP - Deploy para Produção"
echo "=============================================="
echo ""

# Verificar se estamos no diretório correto
if [ ! -f "docker-compose.production.v2.yml" ]; then
    echo "❌ ERRO: Execute este script no diretório /var/www/iadap"
    exit 1
fi

# Confirmação
echo "⚠️  ATENÇÃO: Você está prestes a fazer deploy em PRODUÇÃO!"
echo ""
echo "Checklist:"
echo "  [ ] Alterações validadas em staging.iadap.com.br"
echo "  [ ] Nenhum erro no console do navegador"
echo "  [ ] Funcionalidades testadas manualmente"
echo ""
read -p "Deseja continuar? (s/N): " confirm

if [ "$confirm" != "s" ] && [ "$confirm" != "S" ]; then
    echo "Deploy cancelado."
    exit 0
fi

echo ""
echo "🚀 Iniciando deploy..."
echo ""

# Parar container atual
echo "📦 Removendo container antigo..."
docker rm -f iadap_main || true

# Build e deploy
echo "🔨 Iniciando build (pode levar 3-5 minutos)..."
docker compose --env-file .env.production -f docker-compose.production.v2.yml up -d --build

echo ""
echo "⏳ Aguardando container ficar healthy..."
sleep 10

# Verificar status
echo ""
echo "📊 Status do container:"
docker ps --filter "name=iadap_main" --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

# Health check
echo ""
echo "🔍 Health check:"
curl -s http://localhost:5001/api/health | head -c 200
echo ""

echo ""
echo "=============================================="
echo "  ✅ Deploy concluído!"
echo "=============================================="
echo ""
echo "URLs:"
echo "  - Produção: https://site.iadap.com.br"
echo "  - Health:   curl http://localhost:5001/api/health"
echo ""
echo "Logs: docker logs iadap_main --tail 50"
echo ""
