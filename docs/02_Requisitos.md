# Descrição dos requisitos do ChemSafe

## 1. Requisitos funcionais

Os requisitos funcionais descrevem as funcionalidades que o sistema ChemSafe deve disponibilizar aos seus utilizadores. A plataforma contempla dois papéis principais: o utilizador e o administrador. Ambos podem consultar a biblioteca química e utilizar as funcionalidades gerais da aplicação, enquanto o administrador dispõe de permissões adicionais para gerir os dados, as contas e a informação integrada no sistema.

| ID | Requisito funcional | Descrição |
|:---|:---|:---|
| RF01 | Registo de contas | O sistema deve permitir o registo de novas contas, solicitando email, palavra-passe e nome de utilizador. Após o registo, deve ser criado um perfil associado à conta, sendo atribuído automaticamente o papel de utilizador. |
| RF02 | Autenticação | O sistema deve permitir que os utilizadores iniciem e terminem sessão através das respetivas credenciais de acesso. |
| RF03 | Controlo de permissões | O sistema deve distinguir os papéis de utilizador e administrador, restringindo o acesso às operações de gestão às contas com permissões administrativas. |
| RF04 | Gestão de perfil | O sistema deve permitir que cada utilizador consulte e atualize os dados do seu perfil, incluindo o nome de utilizador, o avatar e o idioma preferencial. |
| RF05 | Gestão de produtos químicos | O sistema deve permitir ao administrador registar, consultar, atualizar e remover produtos químicos da biblioteca, incluindo os respetivos identificadores e propriedades físico-químicas. O catálogo destina-se ao registo de substâncias puras, não abrangendo misturas. |
| RF06 | Consulta da biblioteca química | O sistema deve permitir aos utilizadores pesquisar produtos químicos e consultar a respetiva informação, incluindo propriedades físico-químicas e informação complementar proveniente de fontes externas, quando disponível. |
| RF07 | Gestão de perigos | O sistema deve permitir ao administrador gerir o catálogo de perigos, incluindo códigos H, classes, categorias, descrições, pictogramas GHS e palavras-sinal. |
| RF08 | Gestão de fichas de segurança | O sistema deve permitir ao administrador registar, consultar, atualizar e remover fichas de dados de segurança (FDS), associando cada documento ao respetivo produto químico. Os utilizadores devem poder consultar e aceder às fichas disponíveis. |
| RF09 | Gestão de locais de armazenamento | O sistema deve permitir ao administrador registar, consultar, atualizar e remover locais de armazenamento, incluindo a respetiva hierarquia, capacidade, condições ambientais e descrição. Os utilizadores devem poder consultar os locais registados. |
| RF10 | Gestão de registos de armazenamento | O sistema deve permitir ao administrador registar, consultar, atualizar e remover registos de armazenamento, associando produtos químicos aos respetivos locais e indicando quantidades, unidades e datas relevantes. Os utilizadores devem poder consultar a informação do inventário e a localização dos produtos. |
| RF11 | Consulta do inventário químico | O sistema deve permitir aos utilizadores consultar o inventário químico, incluindo os produtos armazenados, as respetivas quantidades e os locais onde se encontram registados. |
| RF12 | Gestão de incompatibilidades | O sistema deve permitir ao administrador registar, consultar, atualizar e remover incompatibilidades entre produtos químicos, indicando o motivo, a fonte documental e a data de validação, quando aplicável. Os utilizadores devem poder consultar as incompatibilidades registadas, distinguindo as que se encontram validadas das que ainda não foram validadas. |
| RF13 | Gestão de produtos e respetivas associações | O sistema deve permitir ao administrador gerir os produtos químicos e as respetivas associações a perigos, fichas de segurança, incompatibilidades e registos de armazenamento, respeitando as dependências existentes entre os dados. |
| RF14 | Gestão de contas | O sistema deve permitir ao administrador consultar as contas registadas, alterar os respetivos papéis e remover contas, respeitando as dependências e os dados associados. |
| RF15 | Gestão do catálogo de perigos | O sistema deve permitir ao administrador manter atualizado o catálogo de perigos, garantindo a identificação dos respetivos códigos H e a informação necessária à sua consulta e associação aos produtos químicos. |
| RF16 | Associação de perigos a produtos | O sistema deve permitir ao administrador associar perigos aos produtos químicos, registando a respetiva classificação, fonte documental e data de validação. Deve também permitir atualizar e remover essas associações. |
| RF17 | Alertas de incompatibilidade | O sistema deve gerar alertas informativos quando forem identificadas incompatibilidades validadas entre produtos presentes nos registos de armazenamento. Os alertas devem ter em consideração a quantidade efetivamente armazenada, não considerando como presença física os registos cuja quantidade seja igual a zero. |
| RF18 | Consulta de locais e armazenamento | O sistema deve permitir aos utilizadores consultar a distribuição dos produtos pelos locais de armazenamento, incluindo as respetivas quantidades, a hierarquia dos locais e as condições ambientais registadas. |
| RF19 | Gestão de listas pessoais | O sistema deve permitir aos utilizadores criar, consultar, atualizar e remover listas pessoais, incluindo a definição do nome, descrição e cor de cada lista. |
| RF20 | Gestão dos produtos nas listas | O sistema deve permitir aos utilizadores adicionar produtos químicos às suas listas pessoais, remover produtos e consultar o respetivo conteúdo, impedindo associações duplicadas na mesma lista. |
| RF21 | Remoção da própria conta | O sistema deve permitir que um utilizador solicite a remoção da sua própria conta, bem como dos dados pessoais e das listas associadas, respeitando as dependências e a integridade dos restantes registos. |
| RF22 | Gestão de fontes externas | O sistema deve permitir ao administrador gerir a integração de informação proveniente de fontes externas, nomeadamente PubChem, NIST e ECHA, bem como referências documentais relacionadas com o armazenamento seguro. Esta gestão deve incluir, conforme a fonte, pesquisa, importação, validação, atualização e remoção de informação. |
| RF23 | Consulta de informação externa | O sistema deve permitir aos utilizadores consultar informação complementar previamente integrada no ChemSafe, incluindo propriedades físico-químicas provenientes do NIST, informação regulamentar da ECHA e referências documentais relacionadas com o armazenamento, quando disponíveis. |

## 2. Requisitos não funcionais

Os requisitos não funcionais definem as características de qualidade, segurança, desempenho e utilização que o sistema deve cumprir.

| ID | Requisito não funcional | Descrição |
|:---|:---|:---|
| RNF01 | Suporte multilingue | A interface do sistema deve disponibilizar conteúdos em diferentes idiomas, permitindo ao utilizador selecionar o idioma preferencial entre os disponibilizados pela aplicação. |
| RNF02 | Segurança das palavras-passe | As palavras-passe devem ser armazenadas sob a forma de hashes, não podendo ser guardadas ou disponibilizadas em texto simples. |
| RNF03 | Segurança e controlo de acessos | O sistema deve implementar mecanismos de autenticação e autorização no servidor, garantindo que cada utilizador apenas acede aos dados e operações para os quais possui permissões. Os dados pessoais e as listas devem estar protegidos contra o acesso por outras contas não autorizadas. |
| RNF04 | Consistência das unidades e propriedades físico-químicas | As propriedades físico-químicas devem ser apresentadas com unidades consistentes e devidamente identificadas. Quando os valores dependerem de condições experimentais, estas devem ser indicadas sempre que a informação esteja disponível na fonte. |
| RNF05 | Usabilidade | A interface deve permitir localizar a informação principal de um produto químico num máximo de três interações, considerando um percurso normal de consulta a partir da área principal da aplicação. |
| RNF06 | Desempenho | Em condições normais de utilização e para operações comuns, o sistema deve procurar apresentar respostas num período máximo de dois segundos, excluindo operações dependentes do tempo de resposta de serviços externos. |
| RNF07 | Cópias de segurança | A base de dados deve permitir a realização de cópias de segurança periódicas, de modo a possibilitar a recuperação da informação em caso de perda ou corrupção de dados. |
| RNF08 | Compatibilidade | A aplicação deve ser compatível com as versões recentes dos principais navegadores, nomeadamente Google Chrome, Mozilla Firefox e Microsoft Edge. |
| RNF09 | Proteção de dados pessoais | O sistema deve respeitar os princípios aplicáveis do Regulamento Geral sobre a Proteção de Dados (RGPD), nomeadamente no tratamento, acesso, conservação e eliminação de dados pessoais. |
| RNF10 | Integridade transacional | As operações que envolvam alterações relacionadas em várias tabelas devem preservar a consistência dos dados. Quando uma operação exigir várias alterações dependentes, estas devem ser executadas de forma atómica, evitando estados parcialmente atualizados. |
| RNF11 | Feedback ao utilizador | O sistema deve apresentar mensagens claras de confirmação ou de erro após a realização de operações, identificando, sempre que possível, a causa de uma falha e a forma de a corrigir. |

## 3. Requisitos de integridade

Os requisitos de integridade definem as regras que devem ser respeitadas para garantir a consistência, validade e coerência da informação armazenada e processada pelo ChemSafe.

### 3.1. Integridade de entidade

| ID | Requisito de integridade | Descrição |
|:---|:---|:---|
| RI01 | Identificação única das entidades | Cada registo das entidades do sistema deve possuir um identificador único, garantindo a sua identificação inequívoca. |
| RI02 | Unicidade dos identificadores | Os identificadores primários das entidades não podem ser nulos nem repetidos. |
| RI03 | Identificação das associações | A entidade ListaProduto deve possuir uma chave primária composta pelos atributos (lista_ID, produto_ID). A entidade ProdutoPerigo deve possuir um identificador próprio e único (produtoPerigo_ID). |

### 3.2. Integridade referencial

| ID | Requisito de integridade | Descrição |
|:---|:---|:---|
| RI04 | Associação entre conta e perfil | Cada perfil deve estar associado a uma conta existente, não podendo existir mais do que um perfil associado à mesma conta. O processo de registo deve garantir a criação do perfil correspondente. |
| RI05 | Associação do armazenamento | Cada registo de armazenamento deve referenciar um produto químico e um local de armazenamento existentes. |
| RI06 | Associação das fichas de segurança | Cada ficha de segurança deve estar associada a um produto químico existente. |
| RI07 | Associação dos perigos | Cada registo de ProdutoPerigo deve referenciar um produto químico e um perigo existentes. |
| RI08 | Associação das incompatibilidades | Cada incompatibilidade deve referenciar dois produtos químicos existentes e distintos. |
| RI09 | Hierarquia dos locais | Cada local que possua um local_pai_ID deve referenciar um local de armazenamento existente. |
| RI10 | Associação das listas | Cada lista pessoal deve estar associada a uma conta existente. |
| RI11 | Associação dos produtos às listas | Cada registo de ListaProduto deve referenciar uma lista e um produto químico existentes. |
| RI12 | Remoção de produtos com dependências | A remoção de um produto químico deve respeitar as dependências existentes noutras entidades. A operação não pode originar referências inválidas ou registos órfãos. Quando existirem dependências que impeçam a eliminação, esta deve ser recusada, podendo o produto ser desativado no catálogo. |
| RI13 | Remoção de perigos com dependências | Um perigo apenas pode ser removido do catálogo quando não existirem associações em ProdutoPerigo que dependam desse registo. |
| RI14 | Remoção de locais com dependências | Um local de armazenamento apenas pode ser removido quando não existirem registos de armazenamento nem locais filhos que dependam dele. As referências documentais associadas podem ser eliminadas automaticamente, de acordo com as regras de eliminação definidas na base de dados. |
| RI15 | Remoção de contas e dados associados | A remoção de uma conta deve contemplar os respetivos dados de perfil, listas pessoais e associações dos produtos às listas, sem afetar os produtos da biblioteca química. A operação deve preservar a integridade referencial. |
| RI16 | Associação dos dados NIST | Cada registo em ProdutoNIST deve estar associado a um produto químico existente, não podendo existir mais do que um registo principal NIST por produto. |
| RI17 | Associação das propriedades NIST | Cada propriedade registada em PropriedadeNIST deve referenciar um registo existente em ProdutoNIST. |
| RI18 | Associação dos dados regulamentares | Cada registo de ProdutoSVHC, ProdutoAutorizacao ou ProdutoRestricao deve estar associado a um produto químico existente. |
| RI19 | Associação das referências de armazenamento | Cada referência documental registada em ReferenciaArmazenamento deve estar associada a um local de armazenamento existente. |
| RI20 | Associação dos candidatos PubChem | Cada candidato PubChem deve possuir um identificador próprio e único. Quando um candidato estiver associado a um produto do catálogo, essa associação deve referenciar um produto existente. |

### 3.3. Integridade de domínio

| ID | Requisito de integridade | Descrição |
|:---|:---|:---|
| RI21 | Unicidade do email | O email de cada conta deve ser único, não podendo estar associado a mais do que uma conta. |
| RI22 | Unicidade dos identificadores químicos | Os identificadores CAS e PubChem, quando preenchidos, devem ser únicos na biblioteca de produtos químicos. |
| RI23 | Capacidade dos locais | A capacidade máxima de um local de armazenamento, quando indicada, deve ser superior a zero e expressa através de uma unidade identificável. |
| RI24 | Validade das propriedades físico-químicas | A massa molar deve ser superior a zero. A massa volúmica, quando indicada, também deve apresentar um valor superior a zero. |
| RI25 | Coerência das temperaturas | A temperatura mínima de um local de armazenamento não pode ser superior à temperatura máxima, quando ambas se encontram indicadas. |
| RI26 | Coerência das datas das fichas de segurança | A data de revisão de uma ficha de segurança, quando indicada, não pode ser anterior à respetiva data de emissão. |
| RI27 | Validade dos domínios predefinidos | Os atributos definidos com domínios restritos devem respeitar os valores permitidos. Os papéis das contas e os estados físicos dos produtos devem corresponder aos valores definidos na base de dados. Os restantes campos de texto devem respeitar os valores e formatos aceites pela aplicação, quando existirem restrições específicas. |
| RI28 | Unicidade do perfil | Cada conta pode possuir, no máximo, um perfil associado. |
| RI29 | Coerência das datas de armazenamento | A data de validade de um registo de armazenamento, quando indicada, não pode ser anterior à data de registo. |
| RI30 | Validade das propriedades NIST | Os valores e unidades das propriedades físico-químicas importadas devem ser registados de acordo com a informação disponibilizada pela fonte, evitando a atribuição de unidades ou condições experimentais não documentadas. |
| RI31 | Unicidade dos dados NIST | Cada produto deve possuir, no máximo, um registo principal em ProdutoNIST. As propriedades associadas devem ser identificadas através dos respetivos identificadores e referências. |
| RI32 | Unicidade dos dados regulamentares | Não devem ser introduzidos registos regulamentares duplicados para a mesma combinação de produto e identificador regulamentar, respeitando as restrições de unicidade definidas nas tabelas correspondentes. |
| RI33 | Validade dos candidatos PubChem | Os candidatos PubChem devem respeitar os estados permitidos: pendente, aceite ou rejeitado. A aprovação ou rejeição deve corresponder a uma decisão administrativa registada. |

### 3.4. Integridade das regras de negócio

| ID | Requisito de integridade | Descrição |
|:---|:---|:---|
| RI34 | Proibição de incompatibilidades próprias | Um produto químico não pode ser declarado incompatível consigo próprio. |
| RI35 | Unicidade das incompatibilidades | A mesma incompatibilidade não pode ser registada mais do que uma vez, independentemente da ordem dos produtos envolvidos. Os identificadores devem ser normalizados de modo a garantir produto_A_ID inferior a produto_B_ID. |
| RI36 | Identificação da fonte documental | Cada incompatibilidade registada deve possuir uma fonte documental que sustente a informação introduzida. |
| RI37 | Validação das incompatibilidades | Apenas as incompatibilidades que possuam uma data de validação devem ser consideradas confirmadas para efeitos de alertas. As restantes devem permanecer identificadas como não validadas. |
| RI38 | Validação das associações de perigo | Cada associação entre um produto químico e um perigo deve possuir uma fonte documental e uma data de validação. |
| RI39 | Unicidade das fichas de segurança | Não podem existir fichas de segurança duplicadas para a mesma combinação de produto químico, fornecedor, versão e idioma. |
| RI40 | Validade das quantidades de armazenamento | A quantidade registada para um produto num determinado local deve ser igual ou superior a zero. Uma quantidade igual a zero é válida e representa um produto esgotado naquele local. |
| RI41 | Coerência da hierarquia dos locais | Um local não pode ser definido como seu próprio local pai, nem pode ser associado a um dos seus descendentes, evitando a criação de ciclos na hierarquia. |
| RI42 | Natureza dos produtos químicos | A biblioteca do ChemSafe destina-se ao registo de substâncias químicas puras, não devendo ser utilizadas misturas como registos de produtos químicos. |
| RI43 | Unicidade dos códigos H | Cada código H deve ser único no catálogo de perigos, não podendo existir mais do que um registo com o mesmo código. |
| RI44 | Unicidade dos nomes das listas | Uma conta não pode possuir duas listas com o mesmo nome. A unicidade é garantida por conta, permitindo que diferentes contas utilizem nomes iguais nas respetivas listas. |
| RI45 | Unicidade dos candidatos PubChem | O mesmo identificador PubChem (pubchem_CID) não pode originar mais do que um candidato na tabela CandidatoPubChem. |
| RI46 | Controlo da validação dos candidatos | Apenas candidatos com estado pendente podem ser aprovados ou rejeitados. Cada decisão deve registar o administrador responsável e a respetiva data. |
| RI47 | Coerência dos registos de armazenamento | Não podem existir dois registos de armazenamento para a mesma combinação de produto químico e local. A alteração de um registo deve respeitar esta restrição. |
| RI48 | Coerência das referências documentais | As referências de armazenamento devem identificar a entidade responsável, o título, o endereço da fonte e a recomendação correspondente, mantendo a data de consulta. |

## 4. Considerações sobre a implementação

Os requisitos apresentados definem o comportamento pretendido para a versão final do ChemSafe. A sua concretização pode envolver restrições da base de dados, validações no backend ou mecanismos disponibilizados pela interface.

As restrições de integridade referencial, unicidade, valores permitidos e outras condições definidas diretamente no esquema SQL devem ser respeitadas pela aplicação. As regras que não estejam integralmente garantidas pela base de dados devem ser verificadas pelo backend antes da execução das operações correspondentes.

A integração de informação externa deve preservar a identificação da fonte e os dados de origem, permitindo distinguir a informação importada daquela que é introduzida ou validada administrativamente.

A gestão de candidatos do PubChem deve manter o processo de aprovação administrativa antes da integração dos respetivos dados no catálogo principal. Os dados do NIST e da ECHA devem ser associados aos produtos correspondentes, respeitando as estruturas específicas de cada fonte.

Por último, os alertas de incompatibilidade têm caráter informativo e não devem impedir automaticamente o registo ou a atualização de operações de armazenamento. Para a sua geração, devem ser consideradas as incompatibilidades validadas e os produtos cuja quantidade registada seja superior a zero.