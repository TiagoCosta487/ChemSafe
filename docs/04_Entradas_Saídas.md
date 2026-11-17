# Entradas e saídas do sistema

Para o sistema existem dois papéis fundamentais: o utilizador e o administrador, à qual o administrador tem permissões adicionais de gestão da plataforma. Daí, na coluna da origem, sempre que aparecer 'utilizador', isto inclui o utilizador comum e o administrador. Para operações exclusivas ao administrador, a origem será somente 'administrador'.


## Entradas do sistema e respectiva origem
A tabela de entradas identifica a informação que o sistema recebe e a respetiva origem. As entradas organizam-se em três conjuntos. O primeiro respeita à gestão de contas: credenciais de acesso, dados de conta, dados de perfil e atribuição de papéis, que têm origem no Utilizador ou no Administrador. O segundo corresponde à biblioteca universal de compostos, que inclui produtos, perigos e a sua associação, fichas de segurança, incompatibilidades e locais de armazenamento. A criação, atualização e remoção destes elementos são exclusivas do Administrador, que recolhe a informação junto de fontes externas e documentais, como fornecedores e regulamentação GHS. O terceiro conjunto reúne os dados que o Utilizador gere, nomeadamente as listas de produtos e os registos de armazenamento. As remoções, que apenas exigem a identificação do elemento, estão agrupadas numa única entrada.

|Entrada|	Descrição|	Origem|
|:---|:---|:---|
|Dados de conta	|Email, palavra-passe e informações de registo.	|Utilizador|
|Dados de perfil|	Nome de utilizador, avatar e idioma (atualização)|	Utilizador |
|Atribuição de papel|	Conta e papel a atribuir|	Administrador|
|Dados de lista|	Nome e descrição da lista (criação e atualização)|	Utilizador|
|Produtos da lista|	Lista e produto a associar|	Utilizador|
|Dados de produto|	Nome, CAS, fórmula química e propriedades físico-químicas (criação e atualização)	|Administrador / fonte externa|
|Dados de perigo|	Classificações GHS e respetiva documentação e associação a produtos, com fonte e data de validação (criação e atualização)	|Fonte documental / administrador|
|Dados de armazenamento|	Produto, local, quantidade e unidade.	|Utilizador|
|Fichas de segurança|	Documentos associados aos produtos químicos (criação e atualização)	|Fornecedor / administrador|
|Incompatibilidades|	Produtos envolvidos, motivo e fonte documental (criação e atualização)	|Fonte documental / administrador|
|Dados dos locais|	Nome, tipo, capacidade e condições ambientais (criação e atualização)	|Administrador|
|Dados de armazenamento|	Produto, local, quantidade, unidade e datas de registo e de validade (criação e atualização)|	Utilizador|



## Saídas do sistema e respectivos destinos
A tabela de saídas descreve a informação que o sistema disponibiliza a utilizadores autenticados, quer sejam Utilizadores, quer Administradores. Todas as saídas são consultas que não alteram os dados e agrupam-se em quatro tipos: informação da biblioteca (produtos, perigos e pictogramas GHS, fichas, incompatibilidades e locais), informação de inventário (inventário químico e localização dos produtos), informação pessoal (perfil e listas) e confirmações das operações realizadas. O acesso universal à biblioteca reflete-se no destino comum das saídas, enquanto a restrição das alterações ao Administrador é assegurada nas entradas e nas pré-condições das operações.

|Saída|	Descrição| Destino |
|:---|:---|:---|
|Informação dos produtos|	Apresentação das características e propriedades dos produtos químicos.|Utilizador|
|Perfil do utilizador|	Apresentação dos dados do perfil|	Utilizador|
|Listas de produtos|	Apresentação das listas da conta e dos produtos que cada uma contém|	Utilizador |
|Inventário químico|	Listagem dos produtos armazenados e respetivas quantidades.|Utilizador|
|Classificações de perigo|	Consulta dos perigos e respetivos pictogramas GHS.|Utilizador |
|Localização dos produtos|	Identificação dos locais onde cada produto se encontra armazenado.|Utilizador|
|Locais de armazenamento|	Consulta dos espaços e respetivas capacidades |Utilizador|
|Fichas de segurança|	Disponibilização dos documentos associados aos produtos.|Utilizador|
|Incompatibilidades|	Apresentação das incompatibilidades documentadas e validadas.|Utilizador|
|Confirmações e mensagens de erro|	Resultado de cada operação (sucesso ou motivo de falha, por exemplo violação de unicidade)|	Utilizador|



## Tabela das pré-condições e pós-condições
| Operações | Pré-condições | Pós-condições |
|:---|:---|:---|
|| **Conta e acesso** |
|Registar conta|	Email ainda não associado a nenhuma conta; email, palavra-passe e nome_utilizador fornecidos|	Conta criada com papel = ‘utilizador’ e data_criacao registada; palavra-passe guardada sob a forma de hash; perfil associado criado|
|Iniciar sessão|	Conta existente; email e palavra-passe fornecidos|	Se as credenciais forem válidas, sessão iniciada com o papel da conta; caso contrário, acesso recusado|
|Atribuir papel|	Administrador autenticado; conta existente; papel válido|	Papel da conta atualizado|
|Atualizar perfil|	Utilizador autenticado; perfil da própria conta; nome_utilizador preenchido|	Perfil atualizado (nome_utilizador, avatar, idioma)|
|Consultar perfil|	Utilizador autenticado|	Dados do perfil da própria conta apresentados; dados não alterados|
||**Listas**|
|Criar lista|	Utilizador autenticado; nome fornecido; nome ainda não utilizado noutra lista da mesma conta|	Lista criada e associada à conta, com data_criacao registada|
|Atualizar lista|	Utilizador autenticado; lista pertencente à conta; nome, se alterado, ainda não utilizado noutra lista da mesma conta|	Lista atualizada|
|Remover lista|	Utilizador autenticado; lista pertencente à conta|	Lista removida, bem como as respetivas ligações em ListaProduto; produtos da biblioteca não afetados|
|Adicionar produto à lista|	Utilizador autenticado; lista pertencente à conta; produto existente; par (lista, produto) ainda não registado|	Registo criado em ListaProduto com data_adicao|
|Remover produto da lista|	Utilizador autenticado; lista pertencente à conta; produto presente na lista|	Registo de ListaProduto removido; produto mantido na biblioteca|
|Consultar listas|	Utilizador autenticado| Listas da conta e respetivos produtos apresentados, ou indicação de que não existem; dados não alterados|
||**Produtos e perigos**|
|Registar produto|	Administrador autenticado; substância pura (não é mistura); nome_comum, formula_quimica, massa_molar (> 0) e estado_fisico fornecidos; CAS e pubchem_ID, se indicados, ainda não registados|	Produto registado em ProdutoQuimico com produto_ID único; disponível para consulta, inclusão em listas e associação a perigos, locais, fichas e incompatibilidades|
|Atualizar produto|	Administrador autenticado; produto existente; campos obrigatórios preenchidos; CAS e pubchem_ID, se alterados, não registados noutro produto|	Produto atualizado; alterações refletidas nas consultas, listas, inventário e associações|
|Remover produto|	Administrador autenticado; produto existente; sem registos em Armazenamento|	Produto removido, bem como as suas ligações em ProdutoPerigo, FichaSeguranca, Incompatibilidade e ListaProduto|
|Registar perigo|	Administrador autenticado; codigo_H ainda inexistente no catálogo; classe_perigo, categoria_perigo e descricao fornecidos; pictograma_GHS e palavra_sinal fornecidos, quando aplicáveis|	Perigo registado no catálogo; disponível para associação a produtos|
|Atualizar perigo|	Administrador autenticado; perigo existente; campos obrigatórios preenchidos; codigo_H, se alterado, inexistente noutro perigo|	Perigo atualizado; alterações refletidas nos produtos associados|
|Remover perigo|	Administrador autenticado; perigo existente; sem associações em ProdutoPerigo|	Perigo removido do catálogo|
|Associar perigo a produto|	Administrador autenticado; produto e perigo existentes; fonte e data_validacao fornecidas; par (produto, perigo) ainda não registado|	Registo criado em ProdutoPerigo; perigo incluído nas classificações do produto|
|Atualizar associação produto-perigo|	Administrador autenticado; associação existente; fonte e data_validacao fornecidas|	Registo de ProdutoPerigo atualizado|
|Remover associação produto-perigo|	Administrador autenticado; associação existente|	Registo de ProdutoPerigo removido; produto e perigo mantidos no catálogo|
||**Locais, fichas de segurança e incompatibilidades**|
|Registar ficha de segurança|	Administrador autenticado; produto existente; versao, fornecedor, idioma, documento e data_emissao fornecidos; data_revisao ≥ data_emissao, se indicada|	Ficha registada e associada ao produto (relação 1:N)|
|Atualizar ficha de segurança|	Administrador autenticado; ficha existente; campos obrigatórios preenchidos; data_revisao ≥ data_emissao, se indicada| Ficha atualizada|
|Remover ficha de segurança|	Administrador autenticado; ficha existente|	Ficha removida; produto mantido na biblioteca|
|Registar incompatibilidade|	Administrador autenticado; dois produtos existentes e distintos (produto_A_ID ≠ produto_B_ID); motivo e fonte documental fornecidos; par ainda não registado (normalizado com A < B)| Incompatibilidade registada em Incompatibilidade, com data_validacao; disponível para consulta|
|Atualizar incompatibilidade|	Administrador autenticado; incompatibilidade existente; motivo e fonte documental fornecidos; par, se alterado, distinto, normalizado com A < B e ainda não registado|	Incompatibilidade atualizada, com data_validacao atualizada|
|Remover incompatibilidade|	Administrador autenticado; incompatibilidade existente|	Incompatibilidade removida; produtos mantidos na biblioteca|
|Registar local|	Administrador autenticado; nome ainda não registado; nome e tipo_local fornecidos; temperatura_min ≤ temperatura_max, se indicadas; local_pai_ID, se indicado, referencia um local existente|	Local registado e integrado na hierarquia de locais; disponível para registos de armazenamento|
|Atualizar local|	Administrador autenticado; local existente; nome e tipo_local preenchidos; temperatura_min ≤ temperatura_max, se indicadas; local_pai_ID, se alterado, referencia um local existente, diferente do próprio e que não seja seu descendente|	Local atualizado; hierarquia de locais atualizada|
|Remover local|	Administrador autenticado; local existente; sem registos em Armazenamento; sem locais filhos|	Local removido; hierarquia de locais atualizada|
||**Armazenamento**|
|Registar armazenamento|	Utilizador autenticado; produto e local existentes; quantidade ≥ 0; unidade e data_registo fornecidas; data_validade ≥ data_registo, se indicada|	Registo criado em Armazenamento; inventário e localização do produto atualizados|
|Atualizar armazenamento|Utilizador autenticado; registo existente; produto e local, se alterados, existentes; quantidade ≥ 0; unidade preenchida; data_validade ≥ data_registo, se indicada|	Registo atualizado; inventário e localização do produto atualizados|
|Remover armazenamento|	Utilizador autenticado; registo existente|	Registo removido; inventário e localização do produto atualizados|
||**Consultar biblioteca e inventário**|
|Consultar informação dos produtos|	Utilizador autenticado; produto existente|	Propriedades do produto apresentadas; dados não alterados|
|Consultar classificações de perigo|	Utilizador autenticado; produto existente| Códigos H, classe, categoria, pictograma e palavra-sinal apresentados, ou indicação de que não existem perigos associados; dados não alterados|
|Consultar fichas de segurança|	Utilizador autenticado; produto existente|	Documento(s) disponibilizado(s), com indicação de versão, fornecedor e idioma, ou indicação de que não existem fichas; dados não alterados|
|Consultar incompatibilidades|	Utilizador autenticado; produto existente|	Incompatibilidades apresentadas com motivo e fonte documental, ou indicação de que não existem registos; dados não alterados|
|Consultar locais|	Utilizador autenticado|	Locais, hierarquia, capacidades e temperaturas recomendadas apresentados, ou indicação de que não existem locais; dados não alterados|
|Consultar inventário químico|	Utilizador autenticado|	Listagem de produtos, locais e quantidades apresentada, ou indicação de que não existem registos; dados não alterados|
|Consultar localização dos produtos|	Utilizador autenticado; produto existente|	Locais e quantidades onde o produto se encontra armazenado apresentados, ou indicação de que não existem registos; dados não alterados|








