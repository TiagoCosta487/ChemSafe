# Entradas do sistema e respectiva origem

Informações que os utilizadores ou fontes externas fornecem ao sistema.

|Entrada|	Descrição|	Origem|
|:---|:---|:---|
|Dados de conta	|Email, palavra-passe e informações de registo.	|Utilizador|
|Dados de produto|	Nome, CAS, fórmula química e propriedades físico-químicas.	|Utilizador / fonte externa|
|Dados de perigo|	Classificações GHS e respetiva documentação.	|Fonte documental / administrador|
|Dados de armazenamento|	Produto, local, quantidade e unidade.	|Utilizador|
|Fichas de segurança|	Documentos associados aos produtos químicos.	|Fornecedor / utilizador|
|Incompatibilidades|	Produtos envolvidos, motivo e fonte documental.	|Fonte documental / administrador|
|Dados dos locais|	Nome, tipo, capacidade e condições ambientais.	|Administrador|


# Saídas do sistema e respectivos destinos

Informações e resultados disponibilizados pelo sistema.

|Saída|	Descrição| Destino |
|:---|:---|:---|
|Informação dos produtos|	Apresentação das características e propriedades dos produtos químicos.|Utilizador / Administrador|
|Classificações de perigo|	Consulta dos perigos e respetivos pictogramas GHS.|Utilizador / Administrador|
|Fichas de segurança|	Disponibilização dos documentos associados aos produtos.|Utilizador / Administrador|
|Inventário químico|	Listagem dos produtos armazenados e respetivas quantidades.|Utilizador / Administrador|
|Localização dos produtos|	Identificação dos locais onde cada produto se encontra armazenado.|Utilizador / Administrador|
|Incompatibilidades|	Apresentação das incompatibilidades documentadas e validadas.|Utilizador / Administrador|
|Gestão de locais|	Consulta dos espaços e respetivas capacidades |Utilizador/ Administrador|



# Tabela das pré-condições e pós-condições
| Operações | Pré-condições | Pós-condições |
|:---|:---|:---|
|Dados de conta	|Email ainda não associado a nenhuma conta; email e palavra-passe fornecidos.	|Conta criada com papel = ‘utilizador’ e data_criacao registada; palavra-passe guardada sob a forma de hash; perfil associado criado |
|Dados de produto|Utilizador autenticado; substância pura (não é mistura); nome_comum, formula_quimica, massa_molar e estado_fisico fornecidos; CAS, se indicado, ainda não registado.|	Produto registado em ProdutoQuimico com produto_ID único; disponível para associação a perigos, locais, fichas e incompatibilidades.|
|Dados de perigo|	Administrador autenticado; codigo_H ainda inexistente no catálogo; classe_perigo, categoria_perigo e descricao fornecidos. Para associar a um produto: produto existente e par (produto, perigo) ainda não registado.|	Perigo registado no catálogo; quando associado, registo criado em ProdutoPerigo com fonte e data_validacao.|
|Dados de armazenamento|Utilizador autenticado; produto e local existentes; quantidade ≥ 0; unidade e data_registo fornecidas.	|Registo criado em Armazenamento; inventário e localização do produto atualizados.|	
|Fichas de segurança|Utilizador autenticado; produto existente; versao, fornecedor, idioma, documento e data_emissao fornecidos; data_revisao ≥ data_emissao, se indicada.	|Ficha registada e associada ao produto (relação 1:N).	|
|Incompatibilidades|	Administrador autenticado; dois produtos existentes e distintos (produto_A_ID ≠ produto_B_ID); motivo e fonte documental fornecidos; par ainda não registado (normalizado com A < B).|	Incompatibilidade registada em Incompatibilidade, com data_validacao; disponível para consulta.|
|Dados dos locais|Administrador autenticado; nome único; nome e tipo_local fornecidos; local_pai_ID, se indicado, referencia um local existente e diferente do próprio.|	Local registado e integrado na hierarquia de locais; disponível para registos de armazenamento.	|
|Informação dos produtos|Utilizador autenticado; produto existente.|	Propriedades do produto apresentadas; dados não alterados.|
|Classificações de perigo|Utilizador autenticado; produto existente com pelo menos um perigo associado.|	Códigos H, classe, categoria, pictograma e palavra-sinal apresentados; dados não alterados.|
|Fichas de segurança|	Utilizador autenticado; produto existente com pelo menos uma ficha registada.|	Documento(s) disponibilizado(s), com indicação de versão, fornecedor e idioma.|
|Inventário químico|	Utilizador autenticado; pelo menos um registo de armazenamento existente.	|Listagem de produtos, locais e quantidades apresentada; dados não alterados.|
|Localização dos produtos|Utilizador autenticado; produto existente com pelo menos um registo de armazenamento.|	Locais e quantidades onde o produto se encontra apresentados.|
|Incompatibilidades|Utilizador autenticado; produto existente com incompatibilidades registadas.|	Incompatibilidades apresentadas com motivo e fonte documental; dados não alterados.|
|Gestão de locais|Administrador autenticado; pelo menos um local registado.|	Locais, hierarquia, capacidades e temperaturas recomendadas apresentados; dados não alterados.|
