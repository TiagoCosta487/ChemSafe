
USE chemsafe;

-- =========================================================
-- CHEMSAFE | 03 - VERIFICACAO DA BASE DE DADOS
-- =========================================================
-- Consultas exclusivamente de leitura. Executar depois de
-- instalar as estruturas principais e os scripts 08, 10, 11
-- e 12. Nao altera nem elimina registos.
-- =========================================================

SELECT DATABASE() AS base_de_dados,
       VERSION() AS versao_mysql,
       NOW() AS data_verificacao;

SHOW TABLES;

-- 1. CONTAGEM DAS TABELAS PRINCIPAIS E COMPLEMENTARES
SELECT 'Conta' AS tabela, COUNT(*) AS total FROM Conta
UNION ALL SELECT 'Perfil', COUNT(*) FROM Perfil
UNION ALL SELECT 'ProdutoQuimico', COUNT(*) FROM ProdutoQuimico
UNION ALL SELECT 'Lista', COUNT(*) FROM Lista
UNION ALL SELECT 'Perigo', COUNT(*) FROM Perigo
UNION ALL SELECT 'LocalArmazenamento', COUNT(*) FROM LocalArmazenamento
UNION ALL SELECT 'ListaProduto', COUNT(*) FROM ListaProduto
UNION ALL SELECT 'ProdutoPerigo', COUNT(*) FROM ProdutoPerigo
UNION ALL SELECT 'Armazenamento', COUNT(*) FROM Armazenamento
UNION ALL SELECT 'FichaSeguranca', COUNT(*) FROM FichaSeguranca
UNION ALL SELECT 'Incompatibilidade', COUNT(*) FROM Incompatibilidade
UNION ALL SELECT 'CandidatoPubChem', COUNT(*) FROM CandidatoPubChem
UNION ALL SELECT 'ProdutoNIST', COUNT(*) FROM ProdutoNIST
UNION ALL SELECT 'PropriedadeNIST', COUNT(*) FROM PropriedadeNIST
UNION ALL SELECT 'ProdutoSVHC', COUNT(*) FROM ProdutoSVHC
UNION ALL SELECT 'ProdutoAutorizacao', COUNT(*) FROM ProdutoAutorizacao
UNION ALL SELECT 'ProdutoRestricao', COUNT(*) FROM ProdutoRestricao
UNION ALL SELECT 'ReferenciaArmazenamento', COUNT(*) FROM ReferenciaArmazenamento;

-- 2. PRODUTOS SEM CAS E CAS DUPLICADOS
SELECT produto_ID, nome_comum
FROM ProdutoQuimico
WHERE CAS IS NULL OR TRIM(CAS) = '';

SELECT CAS, COUNT(*) AS ocorrencias
FROM ProdutoQuimico
WHERE CAS IS NOT NULL
GROUP BY CAS
HAVING COUNT(*) > 1;

-- 3. RELACOES SEM REGISTO PAI (DEVERAO DEVOLVER ZERO LINHAS)
SELECT p.perfil_ID, p.conta_ID
FROM Perfil p LEFT JOIN Conta c ON c.conta_ID = p.conta_ID
WHERE c.conta_ID IS NULL;

SELECT lp.lista_ID, lp.produto_ID
FROM ListaProduto lp
LEFT JOIN Lista l ON l.lista_ID = lp.lista_ID
LEFT JOIN ProdutoQuimico p ON p.produto_ID = lp.produto_ID
WHERE l.lista_ID IS NULL OR p.produto_ID IS NULL;

SELECT pp.produtoPerigo_ID, pp.produto_ID, pp.perigo_ID
FROM ProdutoPerigo pp
LEFT JOIN ProdutoQuimico p ON p.produto_ID = pp.produto_ID
LEFT JOIN Perigo h ON h.perigo_ID = pp.perigo_ID
WHERE p.produto_ID IS NULL OR h.perigo_ID IS NULL;

SELECT a.armazenamento_ID, a.produto_ID, a.local_ID
FROM Armazenamento a
LEFT JOIN ProdutoQuimico p ON p.produto_ID = a.produto_ID
LEFT JOIN LocalArmazenamento l ON l.local_ID = a.local_ID
WHERE p.produto_ID IS NULL OR l.local_ID IS NULL;

SELECT i.incompatibilidade_ID, i.produto_A_ID, i.produto_B_ID
FROM Incompatibilidade i
LEFT JOIN ProdutoQuimico a ON a.produto_ID = i.produto_A_ID
LEFT JOIN ProdutoQuimico b ON b.produto_ID = i.produto_B_ID
WHERE a.produto_ID IS NULL OR b.produto_ID IS NULL
   OR i.produto_A_ID >= i.produto_B_ID;

-- 4. VALORES POTENCIALMENTE INVALIDOS
SELECT armazenamento_ID, produto_ID, local_ID, quantidade, unidade
FROM Armazenamento
WHERE quantidade < 0 OR unidade IS NULL OR TRIM(unidade) = '';

SELECT local_ID, nome, temperatura_min, temperatura_max
FROM LocalArmazenamento
WHERE temperatura_min IS NOT NULL
  AND temperatura_max IS NOT NULL
  AND temperatura_min > temperatura_max;

-- 5. RASTREABILIDADE PUBCHEM
SELECT candidato_ID, pubchem_CID, estado,
       administrador_ID, data_decisao, produto_ID
FROM CandidatoPubChem
WHERE (estado = 'pendente' AND data_decisao IS NOT NULL)
   OR (estado IN ('aceite', 'rejeitado') AND data_decisao IS NULL)
   OR (estado = 'aceite' AND produto_ID IS NULL);

-- Decisoes concluidas sem administrador associado.
-- Enquanto as rotas PubChem nao forem atualizadas, esta consulta
-- pode apresentar registos; nao e um erro de estrutura SQL.
SELECT candidato_ID, estado, administrador_ID, data_decisao
FROM CandidatoPubChem
WHERE estado IN ('aceite', 'rejeitado')
  AND administrador_ID IS NULL;

-- 6. REGISTOS NIST SEM PROPRIEDADES
SELECT n.nist_ID, n.produto_ID, n.identificador_NIST
FROM ProdutoNIST n
LEFT JOIN PropriedadeNIST p ON p.nist_ID = n.nist_ID
WHERE p.propriedade_NIST_ID IS NULL;

-- 7. CONTAGEM DE FICHAS DE SEGURANCA POR PRODUTO
SELECT p.produto_ID, p.nome_comum,
       COUNT(f.ficha_ID) AS total_fichas
FROM ProdutoQuimico p
LEFT JOIN FichaSeguranca f ON f.produto_ID = p.produto_ID
GROUP BY p.produto_ID, p.nome_comum
ORDER BY p.nome_comum;

-- 8. REFERENCIAS DE ARMAZENAMENTO POR LOCAL
SELECT l.local_ID, l.nome,
       COUNT(r.referencia_ID) AS total_referencias
FROM LocalArmazenamento l
LEFT JOIN ReferenciaArmazenamento r ON r.local_ID = l.local_ID
GROUP BY l.local_ID, l.nome
ORDER BY l.nome;
