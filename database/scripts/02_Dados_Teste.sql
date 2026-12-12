
USE chemsafe;

-- =========================================================
-- CHEMSAFE | 02 - DADOS DE TESTE
-- =========================================================
-- Dados demonstrativos para uma BASE DE DADOS DE TESTE.
-- Este script nao cria contas com hashes ficticios e nao
-- regista FDS ficticias. As contas de teste devem ser criadas
-- atraves do endpoint de registo do proprio ChemSafe.
--
-- Pode ser executado novamente sem duplicar os registos
-- demonstrativos identificados por CAS, codigo H ou nome.
-- Nao executar na base de dados principal sem revisao.
-- =========================================================

-- 1. PRODUTOS QUIMICOS
INSERT INTO ProdutoQuimico
(nome_comum, nome_IUPAC, CAS, formula_quimica,
 massa_molar, massa_volumica, estado_fisico, ativo)
SELECT dados.nome_comum, dados.nome_IUPAC, dados.CAS,
       dados.formula_quimica, dados.massa_molar,
       dados.massa_volumica, dados.estado_fisico, 1
FROM (
    SELECT 'Etanol' nome_comum, 'Etanol' nome_IUPAC,
           '64-17-5' CAS, 'C2H6O' formula_quimica,
           46.068 massa_molar, 0.789 massa_volumica,
           'liquido' estado_fisico
    UNION ALL SELECT 'Acetona', 'Propanona', '67-64-1', 'C3H6O',
           58.080, 0.791, 'liquido'
    UNION ALL SELECT 'Acido cloridrico', 'Cloreto de hidrogenio',
           '7647-01-0', 'HCl', 36.461, NULL, 'liquido'
    UNION ALL SELECT 'Hidroxido de sodio', 'Hidroxido de sodio',
           '1310-73-2', 'NaOH', 40.000, 2.130, 'solido'
) AS dados
WHERE NOT EXISTS (
    SELECT 1 FROM ProdutoQuimico p
    WHERE p.CAS = dados.CAS
);

-- 2. PERIGOS GHS DEMONSTRATIVOS
INSERT INTO Perigo
(codigo_H, classe_perigo, categoria_perigo, descricao)
SELECT dados.codigo_H, dados.classe_perigo,
       dados.categoria_perigo, dados.descricao
FROM (
    SELECT 'H225' codigo_H, 'Liquidos inflamaveis' classe_perigo,
           'Categoria 2' categoria_perigo,
           'Liquido e vapor facilmente inflamaveis' descricao
    UNION ALL SELECT 'H319', 'Lesoes oculares', 'Categoria 2',
           'Provoca irritacao ocular grave'
    UNION ALL SELECT 'H336', 'Toxicidade especifica', 'Categoria 3',
           'Pode provocar sonolencia ou vertigens'
    UNION ALL SELECT 'H290', 'Corrosao de metais', 'Categoria 1',
           'Pode ser corrosivo para os metais'
    UNION ALL SELECT 'H314', 'Corrosao cutanea', 'Categoria 1',
           'Provoca queimaduras na pele e lesoes oculares graves'
    UNION ALL SELECT 'H335', 'Toxicidade especifica', 'Categoria 3',
           'Pode provocar irritacao das vias respiratorias'
) AS dados
WHERE NOT EXISTS (
    SELECT 1 FROM Perigo p WHERE p.codigo_H = dados.codigo_H
);

-- 3. ASSOCIACOES PRODUTO-PERIGO
-- Estas associacoes sao apenas demonstrativas, nao substituem
-- classificacoes oficiais verificadas para cada fornecedor.
INSERT INTO ProdutoPerigo
(produto_ID, perigo_ID, classe_perigo, categoria_perigo,
 tipo_classificacao, fonte, data_validacao, estado_validacao)
SELECT p.produto_ID, h.perigo_ID,
       h.classe_perigo, h.categoria_perigo,
       'demonstrativa',
'Dados demonstrativos de teste',
NULL,
'por_verificar'
FROM (
    SELECT '64-17-5' CAS, 'H225' codigo_H
    UNION ALL SELECT '64-17-5', 'H319'
    UNION ALL SELECT '67-64-1', 'H225'
    UNION ALL SELECT '67-64-1', 'H319'
    UNION ALL SELECT '67-64-1', 'H336'
    UNION ALL SELECT '7647-01-0', 'H290'
    UNION ALL SELECT '7647-01-0', 'H314'
    UNION ALL SELECT '7647-01-0', 'H335'
    UNION ALL SELECT '1310-73-2', 'H314'
) AS relacao
INNER JOIN ProdutoQuimico p ON p.CAS = relacao.CAS
INNER JOIN Perigo h ON h.codigo_H = relacao.codigo_H
WHERE NOT EXISTS (
    SELECT 1 FROM ProdutoPerigo pp
    WHERE pp.produto_ID = p.produto_ID
      AND pp.perigo_ID = h.perigo_ID
      AND pp.tipo_classificacao = 'demonstrativa'
      AND pp.fonte = 'Dados demonstrativos de teste'
);

-- 4. LOCAIS DE ARMAZENAMENTO
INSERT INTO LocalArmazenamento (nome, tipo_local, descricao)
SELECT 'Laboratorio Principal', 'Laboratorio',
       'Local principal de armazenamento demonstrativo'
WHERE NOT EXISTS (
    SELECT 1 FROM LocalArmazenamento
    WHERE nome = 'Laboratorio Principal'
);

INSERT INTO LocalArmazenamento
(nome, tipo_local, descricao, local_pai_ID)
SELECT 'Armario de inflamaveis', 'Armario',
       'Local demonstrativo para inflamaveis', pai.local_ID
FROM LocalArmazenamento pai
WHERE pai.nome = 'Laboratorio Principal'
  AND NOT EXISTS (
      SELECT 1 FROM LocalArmazenamento
      WHERE nome = 'Armario de inflamaveis'
  );

INSERT INTO LocalArmazenamento
(nome, tipo_local, descricao, local_pai_ID)
SELECT 'Armario de acidos', 'Armario',
       'Local demonstrativo para acidos', pai.local_ID
FROM LocalArmazenamento pai
WHERE pai.nome = 'Laboratorio Principal'
  AND NOT EXISTS (
      SELECT 1 FROM LocalArmazenamento
      WHERE nome = 'Armario de acidos'
  );

INSERT INTO LocalArmazenamento
(nome, tipo_local, descricao, local_pai_ID)
SELECT 'Armario de bases', 'Armario',
       'Local demonstrativo para bases', pai.local_ID
FROM LocalArmazenamento pai
WHERE pai.nome = 'Laboratorio Principal'
  AND NOT EXISTS (
      SELECT 1 FROM LocalArmazenamento
      WHERE nome = 'Armario de bases'
  );

-- 5. INVENTARIO DEMONSTRATIVO
INSERT INTO Armazenamento (produto_ID, local_ID, quantidade, unidade)
SELECT p.produto_ID, l.local_ID, dados.quantidade, dados.unidade
FROM (
    SELECT '64-17-5' CAS, 'Armario de inflamaveis' local_nome, 5.000 quantidade, 'L' unidade
    UNION ALL SELECT '67-64-1', 'Armario de inflamaveis', 3.000, 'L'
    UNION ALL SELECT '7647-01-0', 'Armario de acidos', 2.000, 'L'
    UNION ALL SELECT '1310-73-2', 'Armario de bases', 1.000, 'kg'
) dados
INNER JOIN ProdutoQuimico p ON p.CAS = dados.CAS
INNER JOIN LocalArmazenamento l ON l.nome = dados.local_nome
WHERE NOT EXISTS (
    SELECT 1 FROM Armazenamento a
    WHERE a.produto_ID = p.produto_ID AND a.local_ID = l.local_ID
);

-- 6. LISTA DEMONSTRATIVA (apenas se ja existir uma conta utilizador)
INSERT INTO Lista (conta_ID, nome, descricao)
SELECT c.conta_ID, 'Produtos de Teste',
       'Lista demonstrativa criada pelo script de dados de teste'
FROM Conta c
WHERE c.papel = 'utilizador'
  AND NOT EXISTS (
      SELECT 1 FROM Lista l
      WHERE l.conta_ID = c.conta_ID AND l.nome = 'Produtos de Teste'
  );

INSERT INTO ListaProduto (lista_ID, produto_ID)
SELECT l.lista_ID, p.produto_ID
FROM Lista l
INNER JOIN Conta c ON c.conta_ID = l.conta_ID
INNER JOIN ProdutoQuimico p ON p.CAS IN ('64-17-5', '67-64-1')
WHERE l.nome = 'Produtos de Teste'
  AND c.papel = 'utilizador'
  AND NOT EXISTS (
      SELECT 1 FROM ListaProduto lp
      WHERE lp.lista_ID = l.lista_ID AND lp.produto_ID = p.produto_ID
  );

-- 7. INCOMPATIBILIDADE DEMONSTRATIVA ACIDO-BASE
INSERT INTO Incompatibilidade
(produto_A_ID, produto_B_ID, motivo, fonte, data_validacao)
SELECT LEAST(a.produto_ID, b.produto_ID),
       GREATEST(a.produto_ID, b.produto_ID),
       'Exemplo demonstrativo de incompatibilidade acido-base.',
       'Dados demonstrativos de teste', CURRENT_DATE()
FROM ProdutoQuimico a
CROSS JOIN ProdutoQuimico b
WHERE a.CAS = '7647-01-0'
  AND b.CAS = '1310-73-2'
  AND a.produto_ID <> b.produto_ID
  AND NOT EXISTS (
      SELECT 1 FROM Incompatibilidade i
      WHERE i.produto_A_ID = LEAST(a.produto_ID, b.produto_ID)
        AND i.produto_B_ID = GREATEST(a.produto_ID, b.produto_ID)
  );

-- 8. VERIFICACAO RESUMIDA
SELECT 'Produtos demonstrativos' AS elemento, COUNT(*) AS total
FROM ProdutoQuimico WHERE CAS IN ('64-17-5','67-64-1','7647-01-0','1310-73-2')
UNION ALL
SELECT 'Perigos demonstrativos', COUNT(*)
FROM Perigo WHERE codigo_H IN ('H225','H319','H336','H290','H314','H335')
UNION ALL
SELECT 'Locais demonstrativos', COUNT(*)
FROM LocalArmazenamento
WHERE nome IN ('Laboratorio Principal','Armario de inflamaveis','Armario de acidos','Armario de bases');
