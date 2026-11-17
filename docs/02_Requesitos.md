# Descrição dos requisitos do ChemSafe

*Os requisitos devem corresponder às funcionalidades que efetivamente pretendes desenvolver e às entidades que tens no modelo E-R.*

# Requisitos funcionais

Os requisitos funcionais descrevem as principais funcionalidades que o ChemSafe deverá disponibilizar aos seus utilizadores, definindo as operações que poderão ser realizadas através da aplicação. Estes requisitos abrangem a gestão de contas, consulta e registo de produtos químicos, gestão de fichas de segurança, organização dos locais de armazenamento e identificação de incompatibilidades entre produtos.

Em relação ao papel, este diz respeito ao tipo de conta que pode existir no programa, isto é, utilizador e administrador. Como o administrador consegue fazer todas as ações do utilizador comum, com permissões adicionais, quando na coluna 'papel' abaixo for mencionado 'utilizador', este incluirá o administrador. O nome aparecerá como 'administrador' quando se falar dum requisito exclusivo ao papel do administrador.


| Código (ID) | Descrição | Papel |
| :--- | :--- | :--- |
| RF01 | O sistema deve permitir o registo de novas contas de utilizador, atribuindo-lhes inicialmente o papel de utilizador comum e criando automaticamente o perfil associado a cada conta| Utilizador |
| RF02 | O sistema deve permitir a autenticação e o encerramento de sessão dos utilizadores	|Utilizador|
| RF03 | O sistema deve distinguir utilizadores comuns de administradores, atribuindo permissões de acesso adequadas a cada papel, dispondo o administrador de todas as permissões do utilizador comum e de permissões adicionais de gestão da biblioteca e das contas	|Utilizador|
| RF04 | O sistema deve permitir ao utilizador a consulta e a edição das informações do perfil da sua conta (nome de utilizador, avatar e idioma)	|Utilizador|
| RF05 | O sistema deve permitir aos administradores o registo de produtos químicos (substâncias puras) na biblioteca, incluindo as respetivas propriedades de identificação e caracterização	|Administrador|
| RF06 | O sistema deve permitir a todos os utilizadores a consulta, pesquisa e filtragem dos produtos químicos registados na biblioteca	|Utilizador|
| RF07 | O sistema deve permitir a todos os utilizadores a consulta das classificações de perigo associadas a cada produto químico	|Utilizador|
| RF08 | O sistema deve permitir a todos os utilizadores a consulta das fichas de segurança associadas aos produtos químicos e aos administradores o respetivo registo	|Utilizador (consulta); Administrador (registo)|
| RF09 | O sistema deve permitir a todos os utilizadores a consulta dos locais de armazenamento, incluindo a sua organização hierárquica, e aos administradores o respetivo registo, atualização e remoção	|Utilizador (consulta); Administrador (registo, atualização e remoção)|
| RF10 | O sistema deve permitir ao utilizador registar, atualizar e remover as quantidades de produtos químicos armazenadas em cada local	|Utilizador|
| RF11 | O sistema deve permitir a consulta da localização e da quantidade disponível de cada produto químico |Utilizador|
| RF12 | O sistema deve permitir a todos os utilizadores a consulta das incompatibilidades documentadas entre produtos químicos, distinguindo as validadas das não validadas, e aos administradores o respetivo registo	|Utilizador (consulta); Administrador (registo)|
| RF13 | O sistema deve permitir aos administradores atualizar e remover os produtos químicos e a informação a eles associada (fichas de segurança, associações a perigos e incompatibilidades), respeitando as regras de integridade referencial	|Administrador|
| RF14 | O sistema deve permitir aos administradores gerir as contas de utilizadores, nomeadamente atribuir papéis e remover contas, e validar as incompatibilidades registadas, preenchendo a respetiva data de validação	|Administrador|
| RF15 | O sistema deve permitir aos administradores gerir o catálogo de perigos GHS/CLP (código H, classe, categoria, pictograma e palavra-sinal)	|Administrador|
| RF16 | O sistema deve permitir aos administradores associar classificações de perigo a produtos químicos, indicando a fonte documental e a data de validação	|Administrador|
| RF17 | O sistema deve alertar o utilizador quando um produto for registado ou atualizado num local onde já se encontre armazenado outro produto com o qual tenha uma incompatibilidade validada	|Utilizador|
| RF18 | O sistema deve permitir a listagem do inventário químico, por local de armazenamento e no total, com os produtos e as respetivas quantidades	|Utilizador |
|RF19|	O sistema deve permitir ao utilizador criar, atualizar e remover listas de produtos químicos na sua conta	|Utilizador|
|RF20|	O sistema deve permitir ao utilizador adicionar e remover produtos químicos das suas listas e consultar as listas e o respetivo conteúdo	|Utilizador|
|RF21|	O sistema deve permitir ao utilizador eliminar a sua conta, removendo o perfil e as listas associadas	|Utilizador|



# Requisitos não funcionais

Os requisitos não funcionais estabelecem as características de qualidade e as condições de funcionamento que o ChemSafe deverá cumprir, nomeadamente ao nível da segurança, facilidade de utilização, desempenho, proteção dos dados e compatibilidade da aplicação.

| Código (ID) | Descrição |
| :--- | :--- |
| RNF01 | A interface deve disponibilizar suporte a diferentes idiomas, permitindo a sua seleção pelo utilizador|
| RNF02 | As palavras-passe dos utilizadores devem ser armazenadas através de mecanismos de hash seguros, nunca em texto simples|
| RNF03 | O acesso às funcionalidades reservadas a administradores deve ser restringido a utilizadores com esse papel, e o acesso ao perfil e às listas de cada conta deve ser restringido ao respetivo titular, sendo ambas as restrições verificadas no servidor e não apenas na interface|
| RNF04 | As propriedades físico-químicas devem ser apresentadas com unidades uniformes em todo o sistema (massa molar em g/mol; massa volúmica em g/cm³ a 20 ºC e 1 atm)|
| RNF05 | Um utilizador sem conhecimentos técnicos avançados deve conseguir consultar a localização de um produto em, no máximo, 3 interações a partir da página inicial|
| RNF06 | As operações de pesquisa, consulta e atualização devem apresentar um tempo de resposta não superior a 2 segundos em condições normais de utilização|
| RNF07 | O sistema deve permitir a realização periódica de cópias de segurança da base de dados, possibilitando a recuperação da informação em caso de falha|
| RNF08 | A aplicação deve ser compatível com as versões atuais dos navegadores Chrome, Firefox e Edge|
| RNF09 | Os dados pessoais dos utilizadores (email e nome) devem ser tratados em conformidade com o Regulamento Geral sobre a Proteção de Dados (RGPD)|
| RNF10 | As operações que alteram vários registos em simultâneo (por exemplo, criação de conta e perfil, ou remoção de um produto e dos seus dependentes) devem ser atómicas, não deixando a base de dados num estado inconsistente|
|RNF11|	O sistema deve informar o utilizador do resultado de cada operação, apresentando confirmação ou mensagem de erro com o respetivo motivo|



# Requisitos de integridade

Os requisitos de integridade definem as regras que devem ser respeitadas pelos dados armazenados no ChemSafe, garantindo a sua validade, consistência e coerência. Incluem restrições relativas à identificação dos registos, relações entre entidades, valores admissíveis e regras específicas associadas à gestão de produtos químicos.

Estes requisitos de integridade podem ser divididos em quatro categorias:

## Requisitos de integridade de entidade
Garantem que cada registo pode ser identificado individualmente.

| Código (ID) | Descrição |
|:---|:---|
| RI01 | Cada conta, perfil, produto químico, perigo, local de armazenamento, registo de armazenamento, ficha de segurança e incompatibilidade deve possuir um identificador único|
| RI02 | Os identificadores definidos como chaves primárias não podem assumir valores nulos nem repetir-se|
| RI03 | As entidades ProdutoPerigo e ListaProduto devem possuir chaves primárias compostas, respetivamente pelos atributos (produto_ID, perigo_ID) e (lista_ID, produto_ID)|


## Requisitos de integridade referencial
Garantem que as relações entre as diferentes entidades são respeitadas.

| Código (ID) | Descrição |
|:---|:---|
| RI04 | Cada perfil deve estar obrigatoriamente associado a uma conta existente|
| RI05 | Cada registo de armazenamento deve referenciar um produto químico e um local de armazenamento existentes|
| RI06 | Cada ficha de segurança deve estar associada a um produto químico existente|
| RI07 | Cada associação entre produto químico e perigo deve referenciar registos existentes em ambas as entidades|
| RI08 | Cada incompatibilidade deve referenciar dois produtos químicos existentes|
| RI09 | Um local de armazenamento subordinado deve referenciar um local pai existente, quando aplicável|
|RI10|	Cada lista deve estar obrigatoriamente associada a uma conta existente|
|RI11|	Cada associação entre lista e produto químico deve referenciar uma lista e um produto químico existentes|
|RI12|	Um produto químico com registos de armazenamento não pode ser removido; a remoção de um produto implica a remoção das suas associações a perigos, das suas fichas de segurança, das incompatibilidades em que intervém e das suas entradas em listas|
|RI13|	Um perigo associado a pelo menos um produto químico não pode ser removido|
|RI14|	Um local de armazenamento com registos de armazenamento ou com locais subordinados não pode ser removido|
|RI15| A eliminação de uma conta implica a eliminação do respetivo perfil, das suas listas e das entradas dessas listas|


## Requisitos de integridade de domínio
Garantem que os valores introduzidos correspondem aos tipos e intervalos de dados admissíveis.

| Código (ID) | Descrição |
|:---|:---|
|RI16|	O endereço de email de cada conta deve ser único|
|RI17|	O número CAS e o identificador PubChem, quando preenchidos, não devem estar associados a registos duplicados|
|RI18|	A capacidade máxima de um local de armazenamento, quando preenchida, deve assumir um valor superior a zero|
|RI19|	Os valores de massa molar e massa volúmica, quando preenchidos, devem ser superiores a zero|
|RI20|	A temperatura mínima de um local não pode ser superior à respetiva temperatura máxima, quando ambas estão definidas|
|RI21|	A data de revisão de uma ficha de segurança não pode anteceder a sua data de emissão|
|RI22|	Os campos relativos a papéis de utilizador, estados físicos, idiomas, palavras-sinal, pictogramas GHS, tipos de local e unidades de quantidade devem respeitar os valores previamente definidos pelo sistema|
|RI23|	Cada conta só pode ter um perfil associado|
|RI24|	A data de validade de um registo de armazenamento não pode anteceder a respetiva data de registo, quando ambas estão preenchidas|


## Requisitos de integridade das regras do negócio
Envolvem a coerência da informação relativa à segurança química.

| Código (ID) | Descrição |
|:---|:---|
| RI25 | Um produto químico não pode ser associado a si próprio numa incompatibilidade|
| RI26 | Uma mesma incompatibilidade não pode ser registada mais do que uma vez, independentemente da ordem dos produtos associados|
| RI27 | Cada incompatibilidade registada deve possuir obrigatoriamente uma fonte documental que sustente a informação apresentada|
| RI28 | Apenas incompatibilidades com data de validação preenchida devem ser apresentadas como informação confirmada pelo sistema|
| RI29 | Cada associação entre um produto químico e uma classificação de perigo deve possuir obrigatoriamente fundamentação documental e data de validação|
| RI30 | Um produto químico não pode ter duas fichas de segurança com o mesmo fornecedor, versão e idioma|
| RI31 | A quantidade registada para um produto num determinado local não pode ser negativa, sendo o valor zero admissível para indicar esgotamento|
| RI32 | Um local de armazenamento não pode ser o seu próprio local pai, nem descendente de si próprio|
| RI33 | Apenas podem ser registadas substâncias puras, de composição fixa e bem definida, ficando excluídas as misturas (por exemplo, ar, lixívia ou soluções de etanol)|
| RI34 | O catálogo de perigos não pode conter duas entradas com a mesma combinação de código H, classe e categoria de perigo|
| RI35 |O nome de uma lista deve ser único dentro da mesma conta|




