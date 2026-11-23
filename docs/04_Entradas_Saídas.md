# Entradas e saídas do sistema

Para o sistema existem dois papéis fundamentais: o utilizador e o administrador, à qual o administrador tem permissões adicionais de gestão da plataforma. Daí, na coluna da origem, sempre que aparecer 'utilizador', isto inclui o utilizador comum e o administrador. Para operações exclusivas ao administrador, a origem será somente 'administrador'.


## Entradas do sistema e respectiva origem
A tabela de entradas identifica a informação recebida pelo sistema e a respetiva origem. Estas entradas organizam-se em três conjuntos principais. O primeiro corresponde à gestão de contas e perfis, incluindo credenciais de acesso, dados de registo, informações de perfil e atribuição de papéis. O segundo abrange a gestão da biblioteca de produtos químicos, incluindo substâncias, classificações de perigo, fichas de segurança, incompatibilidades documentadas e locais de armazenamento. A introdução e atualização destes dados são da responsabilidade do Administrador, com base em fontes documentais externas. 

O terceiro conjunto corresponde às listas pessoais, geridas pelo Utilizador, bem como os registos de armazenamento, geridos pelo Administrador. A consulta do inventário e da biblioteca química encontra-se disponível aos utilizadores da plataforma.

|Entrada|	Descrição|	Origem|
|:---|:---|:---|
|Dados de conta	|Email, palavra-passe e dados necessários ao registo e atualização da conta	|Utilizador|
|Dados de perfil|	Nome de utilizador, avatar e idioma (atualização)|	Utilizador |
|Atribuição de papel|	Conta e papel a atribuir, com consulta/remoção de contas|	Administrador|
|Dados de lista|	Nome e descrição da lista (criação e atualização)|	Utilizador|
|Produtos da lista|	Lista e produto a associar|	Utilizador|
|Crtitérios de pesquisa | Termos de pesquisa, identificadores e critérios de filtragem aplicados à consulta da biblioteca química | Utilizador |
|Dados do produto|	Nome comum, nome IUPAC, identificadores químicos, fórmula química e propriedades físico-químicas (criação e atualização)	|Fontes documentais/ Administrador|
|Dados de perigo|	Códigos H, classes, categorias, descrições e elementos de identificação de perigo; associação dos perigos aos produtos químicos, incluindo fonte e data de validação|Fontes documentais / Administrador|
|Fichas de segurança|	Documentos de segurança e respetivos metadados, incluindo versão, fornecedor, idioma e datas (criação e atualização)	|Fontes documentais / Administrador|
|Incompatibilidades|	Produtos envolvidos, motivo e fonte documental (criação e atualização)	|Fontes documentais / Administrador|
|Dados dos locais|	Nome, tipo, capacidade, condições ambientais e hierarquia dos locais (criação e atualização) |Administrador|
|Dados de armazenamento|	Produto, local, quantidade, unidade e datas de registo e de validade (criação e atualização)|	Administrador|



## Saídas do sistema e respectivos destinos
As saídas do sistema correspondem à informação disponibilizada durante a consulta da biblioteca química, do perfil, das listas e do inventário, bem como às respostas geradas após a realização de operações na plataforma.

|Saída|	Descrição| Destino |
|:---|:---|:---|
|Resultados de pesquisa |Apresentação dos produtos encontrados de acordo com os termos e critérios de pesquisa aplicados | Utilizador|
|Informação dos produtos|	Apresentação das características e propriedades dos produtos químicos.|Utilizador|
|Perfil do utilizador|	Apresentação dos dados do perfil|	Utilizador|
|Listas de produtos|	Apresentação das listas da conta e dos produtos que cada uma contém|	Utilizador |
|Inventário químico|	Listagem dos produtos armazenados, respetivas quantidades e locais de armazenamento |Utilizador|
|Classificações de perigo|	Consulta dos perigos associados aos produtos, incluindo códigos H, classes, categorias, pictogramas e palavra-sinal, quando aplicáveis |Utilizador |
|Localização dos produtos|	Identificação dos locais onde cada produto se encontra armazenado e respetivas quantidades |Utilizador|
|Locais de armazenamento|	Consulta dos espaços de armazenamento, respetiva hierarquia, capacidades e condições ambientais |Utilizador|
|Fichas de segurança|	Disponibilização dos documentos associados aos produtos |Utilizador|
|Incompatibilidades|	Apresentação das incompatibilidades registadas, acompanhadas do motivo e da fonte documental|Utilizador|
|Alertas de incompatibilidades|	Notificações informativas relativas a incompatibilidades identificadas entre produtos presentes nos registos de armazenamento|	Utilizador|
|Gestão de contas| Apresentação das contas registadas e respetiva informação necessária à sua gestão| Administrador|
|Confirmações e mensagens de erro| Resultado de cada operação, incluindo confirmação de sucesso ou indicação do motivo de falha, por exemplo, violação de unicidade |Utilizador / Administrador|



## Tabela das pré-condições e pós-condições
| Operações | Pré-condições | Pós-condições |
|:---|:---|:---|
| **Conta e acesso** |
|Registar conta|	Email, palavra-passe e nome_utilizador fornecidos; email ainda não associado a outra conta; dados de registo válidos|	Conta criada com papel = ‘utilizador’ e data_criacao registada; palavra-passe guardada sob a forma de hash; perfil associado criado|
|Iniciar sessão|	Conta existente; email e palavra-passe fornecidos|	Se as credenciais forem válidas, sessão iniciada com o papel da conta; caso contrário, acesso recusado|
|Atribuir papel|	Administrador autenticado; conta existente; papel válido|	Papel da conta atualizado|
|Atualizar perfil|	Utilizador autenticado; perfil da própria conta; nome_utilizador preenchido|	Perfil atualizado (nome_utilizador, avatar, idioma)|
|Consultar perfil|	Utilizador autenticado|	Dados do perfil da própria conta apresentados; dados não alterados|

|**Listas**|
|Criar lista|	Utilizador autenticado; nome fornecido; nome ainda não utilizado noutra lista da mesma conta|	Lista criada e associada à conta, com data_criacao registada|
|Atualizar lista|	Utilizador autenticado; lista pertencente à conta; nome, se alterado, ainda não utilizado noutra lista da mesma conta|	Lista atualizada|
|Remover lista|	Utilizador autenticado; lista pertencente à conta|	Lista removida, bem como as respetivas ligações em ListaProduto; produtos da biblioteca não afetados|
|Adicionar produto à lista|	Utilizador autenticado; lista pertencente à conta; produto existente; par (lista, produto) ainda não registado|	Registo criado em ListaProduto com data_adicao|
|Remover produto da lista|	Utilizador autenticado; lista pertencente à conta; produto presente na lista|	Registo de ListaProduto removido; produto mantido na biblioteca|
|Consultar listas|	Utilizador autenticado| Listas da conta e respetivos produtos apresentados, ou indicação de que não existem; dados não alterados|

|**Produtos e perigos**|
|Registar produto|	Administrador autenticado; substância pura (não é mistura); nome_comum, formula_quimica, massa_molar (> 0) e estado_fisico fornecidos; CAS e pubchem_ID, se indicados, ainda não registados|	Produto registado em ProdutoQuimico com produto_ID único; disponível para consulta, inclusão em listas e associação a perigos, locais, fichas e incompatibilidades|
|Atualizar produto|	Administrador autenticado; produto existente; campos obrigatórios preenchidos; CAS e pubchem_ID, se alterados, não registados noutro produto|	Produto atualizado; alterações refletidas nas consultas, listas, inventário e associações|
|Remover produto|	Administrador autenticado; produto existente; sem registos em Armazenamento|	Produto removido, bem como as suas ligações em ProdutoPerigo, FichaSeguranca, Incompatibilidade e ListaProduto|
|Registar perigo|	Administrador autenticado; codigo_H ainda inexistente no catálogo; classe_perigo, categoria_perigo e descricao fornecidos; pictograma_GHS e palavra_sinal fornecidos, quando aplicáveis|	Perigo registado no catálogo; disponível para associação a produtos|
|Atualizar perigo|	Administrador autenticado; perigo existente; campos obrigatórios preenchidos; codigo_H, se alterado, inexistente noutro registo|	Dados do perigo atualizados no catálogo; alterações refletidas nas consultas e na informação dos produtos aos quais se encontra associado.|
|Remover perigo|	Administrador autenticado; perigo existente; sem associações em ProdutoPerigo|	Perigo removido do catálogo; produtos mantidos|
|Associar perigo a produto|	Administrador autenticado; produto e perigo existentes; fonte fornecida; par (produto, perigo) ainda não registado; data_validacao fornecida quando a associação é formalmente validada|	Registo criado em ProdutoPerigo; perigo associado ao produto, com a respetiva fonte e data de validação, quando aplicável|
|Atualizar associação produto-perigo|	Administrador autenticado; associação existente; fonte e data_validacao fornecidas|	Associação em ProdutoPerigo atualizada; alterações refletidas nas classificações de perigo consultáveis do produto|
|Remover associação produto-perigo|	Administrador autenticado; associação existente|	Registo de ProdutoPerigo removido; produto e perigo mantidos no catálogo|

|**Locais, fichas de segurança e incompatibilidades**|
|Registar ficha de segurança|	Administrador autenticado; produto existente; versao, fornecedor, idioma, documento e data_emissao fornecidos; data_revisao ≥ data_emissao, se indicada|	Ficha de segurança registada e associada ao produto, ficando disponível para consulta|
|Atualizar ficha de segurança|	Administrador autenticado; ficha existente; campos obrigatórios preenchidos; data_revisao ≥ data_emissao, se indicada| Dados e documento da ficha de segurança atualizados; alterações disponíveis na consulta da respetiva ficha|
|Remover ficha de segurança|	Administrador autenticado; ficha existente|	Ficha removida; produto mantido na biblioteca|
|Registar incompatibilidade|	Administrador autenticado; dois produtos existentes e distintos (produto_A_ID ≠ produto_B_ID); motivo e fonte documental fornecidos; par ainda não registado, com os identificadores normalizados de modo a garantir A < B.| Incompatibilidade registada em Incompatibilidade, com motivo e fonte documental associados e data_validacao, caso aplicável; disponível para consulta|
|Atualizar incompatibilidade|	Administrador autenticado; incompatibilidade existente; motivo e fonte documental fornecidos; par, se alterado, distinto, normalizado com A < B e ainda não registado|	Incompatibilidade atualizada, com data_validacao atualizada|
|Remover incompatibilidade|	Administrador autenticado; incompatibilidade existente|	Incompatibilidade removida; produtos mantidos na biblioteca|
|Registar local|	Administrador autenticado; nome ainda não registado; nome e tipo_local fornecidos; temperatura_min ≤ temperatura_max, se indicadas; local_pai_ID, se indicado, referencia um local existente|	Local registado e integrado na hierarquia de locais; disponível para registos de armazenamento|
|Atualizar local|	Administrador autenticado; local existente; nome e tipo_local preenchidos; temperatura_min ≤ temperatura_max, se indicadas; local_pai_ID, se alterado, referencia um local existente, diferente do próprio e que não seja seu descendente|	Local atualizado; hierarquia de locais atualizada|
|Remover local|	Administrador autenticado; local existente; sem registos em Armazenamento; sem locais filhos|	Local removido; hierarquia de locais atualizada|

|**Armazenamento**|
|Registar armazenamento|	Administrador autenticado; produto e local existentes; quantidade ≥ 0; unidade e data_registo fornecidas; data_validade ≥ data_registo, se indicada|	Registo criado em Armazenamento; inventário e localização do produto atualizados|
|Atualizar armazenamento| Administrador autenticado; registo existente; produto e local, se alterados, existentes; quantidade ≥ 0; unidade preenchida; data_validade ≥ data_registo, se indicada|	Registo atualizado; inventário e localização do produto atualizados|
|Remover armazenamento|	Administrador autenticado; registo existente|	Registo removido; inventário e localização do produto atualizados|

|**Consultar biblioteca e inventário**|
|Pesquisar produtos|	Utilizador autenticado; termo de pesquisa ou critérios de filtragem fornecidos, quando aplicável|	Produtos correspondentes aos critérios de pesquisa apresentados, ou indicação de que não foram encontrados resultados; dados não alterados|
| Consultar informação dos produtos | Utilizador autenticado; produto existente| Informação apresentada de cada produto químico pesquisado|
|Consultar classificações de perigo|	Utilizador autenticado; produto existente| Classificações de perigo associadas ao produto apresentadas, incluindo códigos H, classes, categorias e elementos de identificação aplicáveis, ou indicação de que não existem associações; dados não alterados|
|Consultar fichas de segurança|	Utilizador autenticado; produto existente|	Documento(s) disponibilizado(s), com indicação de versão, fornecedor e idioma, ou indicação de que não existem fichas; dados não alterados|
|Consultar incompatibilidades|	Utilizador autenticado; produto existente|	Incompatibilidades apresentadas com motivo e fonte documental, ou indicação de que não existem registos; dados não alterados|
|Consultar locais|	Utilizador autenticado|	Locais, hierarquia, capacidades e temperaturas recomendadas apresentados, ou indicação de que não existem locais; dados não alterados|
|Consultar inventário químico|	Utilizador autenticado|	Listagem de produtos, locais e quantidades apresentada, ou indicação de que não existem registos; dados não alterados|
|Consultar localização dos produtos|	Utilizador autenticado; produto existente|	Locais e quantidades onde o produto se encontra armazenado apresentados, ou indicação de que não existem registos; dados não alterados|








