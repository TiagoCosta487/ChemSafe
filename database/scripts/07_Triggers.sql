
USE chemsafe;

-- =====================================================
-- CHEMSAFE
-- 07 - TRIGGERS
-- =====================================================
--
-- O ChemSafe executa as validacoes principais no backend:
--
-- 1. Hierarquia dos locais:
--    backend/src/routes/locais.js
--
-- 2. Ordenacao dos pares de incompatibilidade:
--    backend/src/routes/incompatibilidades.js
--
-- 3. Validacao de produtos e campos:
--    executada pelas respetivas rotas.
--
-- Os CHECK constraints da base de dados continuam a
-- proteger regras fundamentais, mesmo em operacoes
-- executadas fora da aplicacao.
--
-- Nao sao criados triggers neste ficheiro.
--
-- Motivo:
-- Os triggers antigos normalizavam os IDs dos produtos
-- sem trocar os respetivos ambitos de aplicacao.
-- Isso poderia associar informacao ao produto errado.
--
-- A validacao da hierarquia ja e realizada pelo backend.
--
-- =====================================================

SELECT
    'Validacoes de hierarquia e incompatibilidades geridas pelo backend.'
    AS estado_triggers;
