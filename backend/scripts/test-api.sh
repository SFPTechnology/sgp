#!/bin/bash

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 SGP API Testing Script${NC}"
echo "================================"

# Mock JWT token for testing (normally would be obtained from /auth/login)
# In production, this should be replaced with a real token
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6InVzZXItMTIzIiwiZW1haWwiOiJ0ZXN0QGV4YW1wbGUuY29tIn0.signature"

BASE_URL="http://localhost:3001"

# Test 1: Health check
echo -e "\n${BLUE}Test 1: Health Check${NC}"
curl -X GET "$BASE_URL/health" -H "Content-Type: application/json"

# Test 2: Create project
echo -e "\n\n${BLUE}Test 2: Create Project (POST /api/projects)${NC}"
curl -X POST "$BASE_URL/api/projects" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "Modernização do ERP",
    "description": "Atualizar sistema de ERP para v2024",
    "objective": "Melhorar performance e UX",
    "metadata": {
      "what": "Implementar novo módulo de vendas",
      "why": "Aumentar eficiência em 30%",
      "when_start": "2026-04-01T00:00:00Z",
      "when_end": "2026-06-30T00:00:00Z",
      "where_location": "São Paulo, SP",
      "who_stakeholders": ["CEO", "CTO", "Sales Manager"],
      "how_approach": "Agile com sprints de 2 semanas",
      "how_much_budget": 50000.00
    }
  }'

# Note: Save the project ID from the response for the next tests
echo -e "\n${GREEN}✅ API testing complete!${NC}"
echo -e "${BLUE}💡 Remember to use the project ID from Test 2 in subsequent requests${NC}"
