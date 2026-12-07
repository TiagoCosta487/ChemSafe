# Descrição dos requisitos do ChemSafe

Os requisitos seguintes definem as funcionalidades e as condições que o ChemSafe deverá cumprir na sua versão final. Foram organizados em requisitos funcionais, não funcionais e de integridade, de forma a descrever o comportamento esperado da aplicação e as regras que devem ser respeitadas na gestão da informação.

# Requisitos funcionais

Os requisitos funcionais descrevem as principais operações que o ChemSafe deverá disponibilizar aos seus utilizadores. Abrangem a gestão de contas, a consulta e gestão de produtos químicos, as Fichas de Dados de Segurança, os locais de armazenamento, as incompatibilidades e as listas pessoais.

O sistema distingue dois papéis: **utilizador comum** e **administrador**. O administrador dispõe de todas as permissões do utilizador comum, acrescidas das operações de gestão. Assim, sempre que a coluna «Papel» indicar «Utilizador», considera-se que a funcionalidade está disponível para ambos os papéis, salvo indicação em contrário.

| Código (ID) | Descrição | Papel |
| :--- | :--- | :--- |
| RF01 | O sistema deve permitir o registo de novas contas, atribuindo-lhes inicialmente o papel de utilizador comum e criando automaticamente o perfil associado. | Utilizador |
| RF02 | O sistema deve permitir a autenticação e o encerramento de sessão dos utilizadores. | Utilizador |
| RF03 | O sistema deve distinguir utilizadores comuns de administradores, atribuindo permissões adequadas a cada papel. O administrador deve dispor de todas as permissões do utilizador comum, acrescidas das permissões de gestão. | Utilizador |
| RF04 | O sistema deve permitir ao utilizador consultar e editar as informações do seu próprio perfil, nomeadamente o nome de utilizador, o avatar e o idioma. | Utilizador |
| RF05 | O sistema deve permitir aos administradores registar produtos químicos (substâncias puras) na biblioteca, incluindo os respetivos dados de identificação e caracterização. | Administrador |
| RF06 | O sistema deve permitir a consulta, pesquisa e filtragem dos produtos químicos registados na biblioteca. | Utilizador |
| RF07 | O sistema deve permitir a consulta das classificações de perigo associadas a cada produto químico. | Utilizador |
| RF08 | O sistema deve permitir a consulta das Fichas de Dados de Segurança associadas aos produtos químicos e o respetivo registo por parte dos administradores. | Utilizador (consulta); Administrador (registo) |
| RF09 | O sistema deve permitir a consulta dos locais de armazenamento e da sua organização hierárquica, bem como o respetivo registo, atualização e remoção pelos administradores. | Utilizador (consulta); Administrador (gestão) |
| RF10 | O sistema deve permitir aos administradores registar, atualizar e remover os registos de armazenamento, incluindo as quantidades de produtos químicos associadas a cada local. | Administrador |
| RF11 | O sistema deve permitir a consulta da localização e das quantidades registadas de cada produto químico. | Utilizador |
| RF12 | O sistema deve permitir a consulta das incompatibilidades documentadas entre produtos químicos, identificando o respetivo estado de validação, e o registo de novas incompatibilidades pelos administradores. | Utilizador (consulta); Administrador (registo) |
| RF13 | O sistema deve permitir aos administradores atualizar e remover produtos químicos, respeitando as relações e dependências existentes na base de dados. | Administrador |
| RF14 | O sistema deve permitir aos administradores gerir as contas de utilizador, nomeadamente atribuir papéis e remover contas, bem como validar incompatibilidades registadas, preenchendo a respetiva data de validação. | Administrador |
| RF15 | O sistema deve permitir aos administradores gerir o catálogo de perigos GHS/CLP, incluindo os códigos H, classes, categorias, pictogramas e palavras-sinal. | Administrador |
| RF16 | O sistema deve permitir aos administradores associar classificações de perigo aos produtos químicos, indicando a respetiva fonte documental e data de validação. | Administrador |
| RF17 | O sistema deve alertar o utilizador quando um produto for registado ou atualizado num local onde já se encontre armazenado outro produto com o qual exista uma incompatibilidade validada. | Utilizador |
| RF18 | O sistema deve permitir consultar o inventário químico por local de armazenamento e no seu conjunto, apresentando os produtos e as respetivas quantidades. | Utilizador |
| RF19 | O sistema deve permitir ao utilizador criar, atualizar e remover listas pessoais de produtos químicos associadas à sua conta. | Utilizador |
| RF20 | O sistema deve permitir ao utilizador adicionar e remover produtos químicos das suas listas, bem como consultar as listas e o respetivo conteúdo. | Utilizador |
| RF21 | O sistema deve permitir ao utilizador eliminar a sua própria conta, removendo também o perfil e as listas pessoais associados. | Utilizador |

# Requisitos não funcionais

Os requisitos não funcionais definem as características de qualidade e as condições de funcionamento que o ChemSafe deverá cumprir, nomeadamente ao nível da segurança, facilidade de utilização, desempenho, proteção dos dados e compatibilidade.

| Código (ID) | Descrição |
| :--- | :--- |
| RNF01 | A interface deve disponibilizar suporte a diferentes idiomas, permitindo ao utilizador selecionar o idioma pretendido. |
| RNF02 | As palavras-passe devem ser armazenadas através de mecanismos de hash seguros, nunca em texto simples. |
| RNF03 | O acesso às funcionalidades reservadas a administradores deve ser restringido a contas com esse papel. O acesso aos perfis e às listas pessoais deve ser limitado aos respetivos titulares, sendo estas restrições verificadas no servidor e não apenas na interface. |
| RNF04 | As propriedades físico-químicas devem ser apresentadas com unidades uniformes em todo o sistema (massa molar em g/mol e massa volúmica em g/cm³, a 20 °C e 1 atm). |
| RNF05 | Um utilizador sem conhecimentos técnicos avançados deve conseguir consultar a localização de um produto em, no máximo, três interações a partir da página inicial. |
| RNF06 | As operações de pesquisa, consulta e atualização devem apresentar um tempo de resposta não superior a dois segundos, em condições normais de utilização. |
| RNF07 | Devem ser realizadas cópias de segurança periódicas da base de dados, de modo a permitir a recuperação da informação em caso de falha. |
| RNF08 | A aplicação deve ser compatível com versões atuais dos navegadores Chrome, Firefox e Edge. |
| RNF09 | Os dados pessoais dos utilizadores devem ser tratados em conformidade com o Regulamento Geral sobre a Proteção de Dados (RGPD). |
| RNF10 | As operações que alteram vários registos em simultâneo, como a criação de uma conta e do respetivo perfil ou a remoção de um produto e dos seus registos dependentes, devem ser atómicas, evitando estados inconsistentes na base de dados. |
| RNF11 | O sistema deve informar o utilizador do resultado de cada operação, apresentando uma confirmação ou uma mensagem de erro com o respetivo motivo. |

# Requisitos de integridade

Os requisitos de integridade definem as regras que devem ser respeitadas pelos dados armazenados no ChemSafe, garantindo a sua validade, consistência e coerência.

Estes requisitos encontram-se divididos em quatro categorias: integridade de entidade, integridade referencial, integridade de domínio e integridade das regras de negócio.

## Requisitos de integridade de entidade

Garantem que cada registo pode ser identificado individualmente.

| Código (ID) | Descrição |
| :--- | :--- |
| RI01 | Cada conta, perfil, produto químico, perigo, local de armazenamento, registo de armazenamento, ficha de segurança, incompatibilidade e lista deve possuir um identificador único. |
| RI02 | Os identificadores definidos como chaves primárias não podem assumir valores nulos nem repetir-se. |
| RI03 | As entidades ProdutoPerigo e ListaProduto devem possuir chaves primárias compostas, respetivamente pelos atributos (produto_ID, perigo_ID) e (lista_ID, produto_ID). |

## Requisitos de integridade referencial

Garantem que as relações entre as diferentes entidades são respeitadas.

| Código (ID) | Descrição |
| :--- | :--- |
| RI04 | Cada perfil deve estar obrigatoriamente associado a uma conta existente. |
| RI05 | Cada registo de armazenamento deve referenciar um produto químico e um local de armazenamento existentes. |
| RI06 | Cada ficha de segurança deve estar associada a um produto químico existente. |
| RI07 | Cada associação entre produto químico e perigo deve referenciar registos existentes em ambas as entidades. |
| RI08 | Cada incompatibilidade deve referenciar dois produtos químicos existentes. |
| RI09 | Um local de armazenamento subordinado deve referenciar um local pai existente, quando aplicável. |
| RI10 | Cada lista deve estar obrigatoriamente associada a uma conta existente. |
| RI11 | Cada associação entre lista e produto químico deve referenciar uma lista e um produto químico existentes. |
| RI12 | Um produto químico com registos de armazenamento não pode ser removido. A sua remoção deve também considerar as associações a perigos, as fichas de segurança, as incompatibilidades em que intervém e as entradas nas listas, evitando a existência de registos dependentes sem correspondência. |
| RI13 | Um perigo associado a pelo menos um produto químico não pode ser removido. |
| RI14 | Um local de armazenamento com registos de armazenamento ou com locais subordinados não pode ser removido. |
| RI15 | A eliminação de uma conta implica a eliminação do respetivo perfil, das suas listas e das entradas dessas listas. |

## Requisitos de integridade de domínio

Garantem que os valores introduzidos correspondem aos tipos e intervalos de dados admissíveis.

| Código (ID) | Descrição |
| :--- | :--- |
| RI16 | O endereço de email de cada conta deve ser único. |
| RI17 | O número CAS e o identificador PubChem, quando preenchidos, não devem estar associados a registos duplicados. |
| RI18 | A capacidade máxima de um local de armazenamento, quando preenchida, deve assumir um valor superior a zero. |
| RI19 | Os valores de massa molar e massa volúmica, quando preenchidos, devem ser superiores a zero. |
| RI20 | A temperatura mínima de um local não pode ser superior à respetiva temperatura máxima, quando ambas estão definidas. |
| RI21 | A data de revisão de uma ficha de segurança não pode anteceder a respetiva data de emissão. |
| RI22 | Os campos relativos aos papéis de utilizador, estados físicos, idiomas, palavras-sinal, pictogramas GHS, tipos de local e unidades de quantidade devem respeitar os valores previamente definidos pelo sistema. |
| RI23 | Cada conta só pode ter um perfil associado. |
| RI24 | A data de validade de um registo de armazenamento não pode anteceder a respetiva data de registo, quando ambas estão preenchidas. |

## Requisitos de integridade das regras de negócio

Envolvem a coerência da informação relativa à gestão e à segurança química.

| Código (ID) | Descrição |
| :--- | :--- |
| RI25 | Um produto químico não pode ser associado a si próprio numa incompatibilidade. |
| RI26 | Uma mesma incompatibilidade não pode ser registada mais do que uma vez, independentemente da ordem dos produtos associados. |
| RI27 | Cada incompatibilidade registada deve possuir obrigatoriamente uma fonte documental que sustente a informação apresentada. |
| RI28 | Apenas as incompatibilidades com data de validação preenchida devem ser apresentadas como informação confirmada pelo sistema. |
| RI29 | Cada associação entre um produto químico e uma classificação de perigo deve possuir fundamentação documental e uma data de validação. |
| RI30 | Um produto químico não pode ter duas fichas de segurança com o mesmo fornecedor, versão e idioma. |
| RI31 | A quantidade registada para um produto num determinado local não pode ser negativa, sendo o valor zero admissível para indicar esgotamento. |
| RI32 | Um local de armazenamento não pode ser o seu próprio local pai, nem descendente de si próprio. |
| RI33 | Apenas podem ser registadas substâncias puras, de composição fixa e bem definida, ficando excluídas as misturas (por exemplo, ar, lixívia ou soluções de etanol). |
| RI34 | O catálogo de perigos não pode conter duas entradas com a mesma combinação de código H, classe e categoria de perigo. |
| RI35 | O nome de uma lista deve ser único dentro da mesma conta. |



