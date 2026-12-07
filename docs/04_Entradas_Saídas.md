# Entradas e saídas do sistema

O ChemSafe possui dois papéis fundamentais: o utilizador e o administrador. Ambos podem consultar a biblioteca química e as funcionalidades disponibilizadas aos utilizadores, mas o administrador dispõe de permissões adicionais para gerir os dados e a configuração da plataforma.

Na coluna da origem, sempre que aparece «Utilizador», esta designação inclui o utilizador comum e o administrador. Nas operações exclusivas de gestão, a origem indicada é apenas «Administrador».

## Entradas do sistema e respetiva origem

A tabela de entradas identifica a informação recebida pelo sistema e a respetiva origem. Estas entradas organizam-se em quatro conjuntos principais.

O primeiro corresponde à gestão de contas e perfis, incluindo credenciais de acesso, dados de registo, informações de perfil e atribuição de papéis.

O segundo abrange a gestão da biblioteca de produtos químicos, incluindo substâncias, classificações de perigo, fichas de segurança e incompatibilidades documentadas. A introdução e atualização destes dados são da responsabilidade do Administrador, com base em fontes documentais externas.

O terceiro conjunto corresponde à gestão dos locais e dos registos de armazenamento, também da responsabilidade do Administrador.

Por último, existem entradas relacionadas com as listas pessoais, geridas pelos utilizadores, e com a integração de informação proveniente de fontes externas, como o PubChem, o NIST e a ECHA.

| Entrada | Descrição | Origem |
|:---|:---|:---|
| Dados de conta | Email, palavra-passe e dados necessários ao registo e atualização da conta. | Utilizador |
| Dados de perfil | Nome de utilizador, avatar e idioma preferencial. | Utilizador |
| Atribuição de papel | Identificação da conta e papel a atribuir, bem como operações de gestão das contas. | Administrador |
| Dados de lista | Nome, descrição e cor da lista (criação e atualização). | Utilizador |
| Produtos da lista | Identificação da lista e dos produtos a associar ou remover. | Utilizador |
| Critérios de pesquisa | Termos de pesquisa, identificadores e critérios de filtragem aplicados à consulta da biblioteca química. | Utilizador |
| Dados do produto | Nome comum, nome IUPAC, identificadores químicos, fórmula química e propriedades físico-químicas (criação e atualização). | Fontes documentais / Administrador |
| Dados de perigo | Códigos H, classes, categorias, descrições e elementos de identificação de perigo; associação dos perigos aos produtos químicos, incluindo fonte e data de validação. | Fontes documentais / Administrador |
| Fichas de segurança | Documentos de segurança e respetivos metadados, incluindo versão, fornecedor, idioma e datas (criação e atualização). | Fontes documentais / Administrador |
| Incompatibilidades | Produtos envolvidos, motivo, fonte documental e data de validação, quando aplicável. | Fontes documentais / Administrador |
| Dados dos locais | Nome, tipo, capacidade, unidade de capacidade, condições ambientais, descrição e hierarquia dos locais. | Administrador |
| Dados de armazenamento | Produto, local, quantidade, unidade e datas de registo e de validade. | Administrador |
| Candidatos do PubChem | Identificação dos compostos encontrados, propriedades físico-químicas e dados originais provenientes da fonte externa. | PubChem / Administrador |
| Decisões de importação | Aprovação ou rejeição de candidatos do PubChem e respetiva justificação, quando aplicável. | Administrador |
| Dados do NIST | Identificadores, nomes, fórmulas, informação estrutural e propriedades físico-químicas provenientes do NIST. | Fontes externas / Administrador |
| Dados regulamentares da ECHA | Informação relativa a substâncias SVHC, substâncias sujeitas a autorização e substâncias sujeitas a restrições. | Fontes externas / Administrador |
| Referências de armazenamento | Entidade responsável, título, endereço da fonte, secção, recomendação e data de consulta. | Fontes documentais / Administrador |

## Saídas do sistema e respetivos destinos

As saídas do sistema correspondem à informação disponibilizada durante a consulta da biblioteca química, do perfil, das listas e do inventário, bem como às respostas geradas após a realização de operações na plataforma.

| Saída | Descrição | Destino |
|:---|:---|:---|
| Resultados de pesquisa | Apresentação dos produtos encontrados de acordo com os termos e critérios de pesquisa aplicados. | Utilizador |
| Informação dos produtos | Apresentação das características e propriedades dos produtos químicos. | Utilizador |
| Perfil do utilizador | Apresentação dos dados do perfil e das respetivas preferências. | Utilizador |
| Listas de produtos | Apresentação das listas da conta e dos produtos que cada uma contém. | Utilizador |
| Inventário químico | Listagem dos produtos armazenados, respetivas quantidades e locais de armazenamento. | Utilizador |
| Classificações de perigo | Consulta dos perigos associados aos produtos, incluindo códigos H, classes, categorias, pictogramas e palavra-sinal, quando aplicáveis. | Utilizador |
| Localização dos produtos | Identificação dos locais onde cada produto se encontra armazenado e respetivas quantidades. | Utilizador |
| Locais de armazenamento | Consulta dos espaços de armazenamento, respetiva hierarquia, capacidades e condições ambientais. | Utilizador |
| Fichas de segurança | Disponibilização dos documentos associados aos produtos. | Utilizador |
| Incompatibilidades | Apresentação das incompatibilidades registadas, acompanhadas do motivo e da fonte documental. | Utilizador |
| Alertas de incompatibilidades | Notificações informativas relativas a incompatibilidades identificadas entre produtos presentes nos registos de armazenamento. | Utilizador |
| Informação regulamentar | Apresentação de informação complementar relativa às listas SVHC, de autorização e de restrições da ECHA. | Utilizador |
| Propriedades NIST | Apresentação das propriedades físico-químicas importadas do NIST, incluindo valores, unidades e referências disponíveis. | Utilizador |
| Gestão de contas | Apresentação das contas registadas e da informação necessária à sua gestão. | Administrador |
| Gestão de candidatos PubChem | Apresentação dos candidatos importados e dos respetivos estados de validação. | Administrador |
| Confirmações e mensagens de erro | Resultado de cada operação, incluindo confirmação de sucesso ou indicação do motivo de falha, por exemplo, violação de unicidade ou tentativa de eliminar registos com dependências. | Utilizador / Administrador |

## Tabela das pré-condições e pós-condições

As pré-condições correspondem aos requisitos que têm de ser cumpridos antes da realização de uma operação. As pós-condições descrevem o resultado esperado após a sua execução.

### Conta e acesso

| Operação | Pré-condições | Pós-condições |
|:---|:---|:---|
| Registar conta | Email, palavra-passe e nome_utilizador fornecidos; email ainda não associado a outra conta; dados de registo válidos. | Conta criada com papel = `utilizador` e data_criacao registada; palavra-passe guardada sob a forma de hash; perfil associado criado. |
| Iniciar sessão | Conta existente; email e palavra-passe fornecidos. | Se as credenciais forem válidas, sessão iniciada com o papel da conta; caso contrário, acesso recusado. |
| Atribuir papel | Administrador autenticado; conta existente; papel válido. | Papel da conta atualizado. |
| Consultar contas | Administrador autenticado. | Informação das contas registadas apresentada; dados não alterados. |
| Remover conta | Administrador autenticado; conta existente; ausência de registos dependentes que impeçam a eliminação. | Conta removida, caso não existam dependências que impeçam a operação. |
| Atualizar perfil | Utilizador autenticado; perfil pertencente à própria conta; nome_utilizador preenchido. | Perfil atualizado (nome_utilizador, avatar e idioma). |
| Consultar perfil | Utilizador autenticado. | Dados do perfil da própria conta apresentados; dados não alterados. |

### Listas

| Operação | Pré-condições | Pós-condições |
|:---|:---|:---|
| Criar lista | Utilizador autenticado; nome fornecido; nome ainda não utilizado noutra lista da mesma conta. | Lista criada e associada à conta, com data_criacao registada. |
| Atualizar lista | Utilizador autenticado; lista pertencente à conta; nome, se alterado, ainda não utilizado noutra lista da mesma conta. | Lista atualizada. |
| Remover lista | Utilizador autenticado; lista pertencente à conta. | Lista removida, bem como as respetivas ligações em ListaProduto; produtos da biblioteca não afetados. |
| Adicionar produto à lista | Utilizador autenticado; lista pertencente à conta; produto existente; par (lista, produto) ainda não registado. | Registo criado em ListaProduto com data_adicao. |
| Remover produto da lista | Utilizador autenticado; lista pertencente à conta; produto presente na lista. | Registo de ListaProduto removido; produto mantido na biblioteca. |
| Consultar listas | Utilizador autenticado. | Listas da conta e respetivos produtos apresentados, ou indicação de que não existem; dados não alterados. |

### Produtos e perigos

| Operação | Pré-condições | Pós-condições |
|:---|:---|:---|
| Registar produto | Administrador autenticado; substância pura (não é mistura); nome_comum, formula_quimica, massa_molar (> 0) e estado_fisico fornecidos; CAS e pubchem_ID, se indicados, ainda não registados. | Produto registado em ProdutoQuimico com produto_ID único; disponível para consulta, inclusão em listas e associação a perigos, locais, fichas e incompatibilidades. |
| Atualizar produto | Administrador autenticado; produto existente; campos obrigatórios preenchidos; CAS e pubchem_ID, se alterados, não registados noutro produto. | Produto atualizado; alterações refletidas nas consultas, listas, inventário e associações. |
| Remover produto | Administrador autenticado; produto existente; ausência de registos dependentes que impeçam a eliminação, nomeadamente em Armazenamento, ProdutoPerigo, FichaSeguranca, Incompatibilidade ou ListaProduto. | Produto removido, caso não existam dependências que impeçam a operação. Caso existam, a eliminação é recusada; o produto pode ser desativado no catálogo. |
| Registar perigo | Administrador autenticado; codigo_H ainda inexistente no catálogo; classe_perigo, categoria_perigo e descricao fornecidos; pictograma_GHS e palavra_sinal fornecidos, quando aplicáveis. | Perigo registado no catálogo; disponível para associação a produtos. |
| Atualizar perigo | Administrador autenticado; perigo existente; campos obrigatórios preenchidos; codigo_H, se alterado, inexistente noutro registo. | Dados do perigo atualizados no catálogo; alterações refletidas nas consultas e na informação dos produtos aos quais se encontra associado. |
| Remover perigo | Administrador autenticado; perigo existente; sem associações em ProdutoPerigo. | Perigo removido do catálogo; produtos mantidos. |
| Associar perigo a produto | Administrador autenticado; produto e perigo existentes; fonte e data_validacao fornecidas. | Registo criado em ProdutoPerigo; perigo associado ao produto, com a respetiva fonte e data de validação. |
| Atualizar associação produto-perigo | Administrador autenticado; associação existente; campos obrigatórios da associação preenchidos, incluindo fonte e data_validacao. | Associação em ProdutoPerigo atualizada; alterações refletidas nas classificações de perigo consultáveis do produto. |
| Remover associação produto-perigo | Administrador autenticado; associação existente. | Registo de ProdutoPerigo removido; produto e perigo mantidos no catálogo. |

### Fichas de segurança, incompatibilidades e locais

| Operação | Pré-condições | Pós-condições |
|:---|:---|:---|
| Registar ficha de segurança | Administrador autenticado; produto existente; versao, fornecedor, idioma, documento e data_emissao fornecidos; data_revisao ≥ data_emissao, se indicada; combinação de produto, fornecedor, versão e idioma ainda não registada. | Ficha de segurança registada e associada ao produto, ficando disponível para consulta. |
| Atualizar ficha de segurança | Administrador autenticado; ficha existente; campos obrigatórios preenchidos; data_revisao ≥ data_emissao, se indicada; combinação de produto, fornecedor, versão e idioma sem duplicação. | Dados e documento da ficha de segurança atualizados; alterações disponíveis na consulta da respetiva ficha. |
| Remover ficha de segurança | Administrador autenticado; ficha existente. | Ficha removida; produto mantido na biblioteca. |
| Registar incompatibilidade | Administrador autenticado; dois produtos existentes e distintos; motivo e fonte documental fornecidos; par ainda não registado, com os identificadores normalizados de modo a garantir A < B. | Incompatibilidade registada em Incompatibilidade, com motivo e fonte documental associados e data_validacao, caso aplicável; disponível para consulta. |
| Atualizar incompatibilidade | Administrador autenticado; incompatibilidade existente; motivo e fonte documental fornecidos; par, se alterado, distinto, normalizado com A < B e ainda não registado. | Incompatibilidade atualizada, com os dados e a data_validacao correspondentes. |
| Remover incompatibilidade | Administrador autenticado; incompatibilidade existente. | Incompatibilidade removida; produtos mantidos na biblioteca. |
| Registar local | Administrador autenticado; nome ainda não registado; nome e tipo_local fornecidos; temperatura_min ≤ temperatura_max, se ambas indicadas; local_pai_ID, se indicado, referencia um local existente. | Local registado e integrado na hierarquia de locais; disponível para registos de armazenamento. |
| Atualizar local | Administrador autenticado; local existente; nome e tipo_local preenchidos; temperatura_min ≤ temperatura_max, se ambas indicadas; local_pai_ID, se alterado, referencia um local existente, diferente do próprio e que não seja seu descendente. | Local atualizado; hierarquia de locais atualizada. |
| Remover local | Administrador autenticado; local existente; sem registos em Armazenamento e sem locais filhos. | Local removido; referências documentais associadas eliminadas automaticamente, quando aplicável. |

### Armazenamento

| Operação | Pré-condições | Pós-condições |
|:---|:---|:---|
| Registar armazenamento | Administrador autenticado; produto e local existentes; quantidade superior a zero; unidade fornecida; combinação produto/local ainda não registada; data_validade não anterior à data de registo, se indicada. | Registo criado em Armazenamento; data_registo preenchida automaticamente quando não indicada; inventário e localização do produto atualizados. |
| Atualizar armazenamento | Administrador autenticado; registo existente; produto e local, se alterados, existentes; quantidade superior a zero; unidade preenchida; combinação produto/local sem duplicação; data_validade não anterior à data de registo, se indicada. | Registo atualizado; inventário e localização do produto atualizados. |
| Remover armazenamento | Administrador autenticado; registo existente. | Registo removido; inventário e localização do produto atualizados. |

### Consulta da biblioteca e do inventário

| Operação | Pré-condições | Pós-condições |
|:---|:---|:---|
| Pesquisar produtos | Utilizador autenticado; termo de pesquisa ou critérios de filtragem fornecidos, quando aplicável. | Produtos correspondentes aos critérios de pesquisa apresentados, ou indicação de que não foram encontrados resultados; dados não alterados. |
| Consultar informação dos produtos | Utilizador autenticado; produto existente. | Informação do produto químico apresentada; dados não alterados. |
| Consultar classificações de perigo | Utilizador autenticado; produto existente. | Classificações de perigo associadas ao produto apresentadas, incluindo códigos H, classes, categorias e elementos de identificação aplicáveis, ou indicação de que não existem associações; dados não alterados. |
| Consultar fichas de segurança | Utilizador autenticado; produto existente. | Documentos disponibilizados, com indicação de versão, fornecedor e idioma, ou indicação de que não existem fichas; dados não alterados. |
| Consultar incompatibilidades | Utilizador autenticado; produto existente. | Incompatibilidades apresentadas com motivo e fonte documental, ou indicação de que não existem registos; dados não alterados. |
| Consultar informação regulamentar | Utilizador autenticado; produto existente. | Informação regulamentar disponível sobre o produto, incluindo registos SVHC, de autorização e de restrição, ou indicação de que não existem registos; dados não alterados. |
| Consultar propriedades NIST | Utilizador autenticado; produto existente e registo NIST associado. | Propriedades físico-químicas disponíveis apresentadas, incluindo valores, unidades e referências; ou indicação de que não existem dados importados. |
| Consultar locais | Utilizador autenticado. | Locais, hierarquia, capacidades e condições de temperatura apresentados, ou indicação de que não existem locais; dados não alterados. |
| Consultar inventário químico | Utilizador autenticado. | Listagem de produtos, locais e quantidades apresentada, ou indicação de que não existem registos; dados não alterados. |
| Consultar localização dos produtos | Utilizador autenticado; produto existente. | Locais e quantidades onde o produto se encontra armazenado apresentados, ou indicação de que não existem registos; dados não alterados. |

### Importação e gestão de informação externa

| Operação | Pré-condições | Pós-condições |
|:---|:---|:---|
| Pesquisar compostos no PubChem | Administrador autenticado; termo de pesquisa fornecido. | Resultados provenientes do PubChem apresentados para análise e eventual importação. |
| Registar candidato PubChem | Administrador autenticado; composto identificado na fonte externa; pubchem_CID ainda não registado em CandidatoPubChem. | Candidato registado com estado `pendente`, dados originais e data de consulta; disponível para validação administrativa. |
| Aprovar candidato PubChem | Administrador autenticado; candidato existente com estado `pendente`; informação necessária à criação do produto válida; identificadores únicos no catálogo. | Candidato passa ao estado `aceite`; produto criado em ProdutoQuimico e associado ao candidato; administrador e data da decisão registados. |
| Rejeitar candidato PubChem | Administrador autenticado; candidato existente com estado `pendente`; motivo de rejeição, quando aplicável. | Candidato passa ao estado `rejeitado`; decisão e respetiva data ficam registadas. |
| Importar dados do NIST | Administrador autenticado; produto existente; registo e informação disponíveis na fonte externa. | Registo criado ou atualizado em ProdutoNIST e propriedades associadas em PropriedadeNIST. |
| Importar dados da ECHA | Administrador autenticado; produto existente; informação regulamentar disponível na fonte externa. | Informação importada e associada ao produto nas tabelas ProdutoSVHC, ProdutoAutorizacao ou ProdutoRestricao, conforme aplicável. |
| Registar referência de armazenamento | Administrador autenticado; local existente; entidade, título, URL, recomendação e data de consulta fornecidos. | Referência criada em ReferenciaArmazenamento e associada ao local correspondente. |
| Atualizar referência de armazenamento | Administrador autenticado; referência existente; dados obrigatórios preenchidos. | Referência documental atualizada. |
| Remover referência de armazenamento | Administrador autenticado; referência existente. | Referência removida; local de armazenamento mantido. |

As operações de importação e validação de dados externos permitem complementar a informação do catálogo, mantendo o controlo administrativo sobre os dados introduzidos. A aprovação de candidatos do PubChem é realizada antes da sua integração no catálogo principal.