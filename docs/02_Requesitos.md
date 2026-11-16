# Descrição dos requisitos do ChemSafe

*Os requisitos devem corresponder às funcionalidades que efetivamente pretendes desenvolver e às entidades que tens no modelo E-R.*

# Requisitos funcionais

Os requisitos funcionais descrevem as principais funcionalidades que o ChemSafe deverá disponibilizar aos seus utilizadores, definindo as operações que poderão ser realizadas através da aplicação. Estes requisitos abrangem a gestão de contas, consulta e registo de produtos químicos, gestão de fichas de segurança, organização dos locais de armazenamento e identificação de incompatibilidades entre produtos.


| Código (ID) | Descrição |
| :--- | :--- |
| RF01 | O sistema deve permitir o registo de novas contas de utilizador|
| RF02 | O sistema deve permitir a autenticação e encerramento de sessão dos utilizadores|
| RF03 | O sistema deve distinguir utilizadores comuns de administradores, atribuindo permissões de acesso adequadas a cada papel|
| RF04 | O sistema deve permitir a consulta e edição das informações do perfil do utilizador|
| RF05 | O sistema deve permitir o registo de produtos químicos, incluindo as respetivas propriedades de identificação e caracterização|
| RF06 | O sistema deve permitir a consulta, pesquisa e filtragem dos produtos químicos registados|
| RF07 | O sistema deve permitir a consulta das classificações de perigo associadas a cada produto químico|
| RF08 | O sistema deve permitir o registo e consulta das fichas de segurança associadas aos produtos químicos|
| RF09 | O sistema deve permitir o registo, consulta e atualização dos locais de armazenamento|
| RF10 | O sistema deve permitir o registo das quantidades de produtos químicos armazenadas em cada local|
| RF11 | O sistema deve permitir a consulta da localização e quantidade disponível de cada produto químico|
| RF12 | O sistema deve permitir o registo e consulta de incompatibilidades documentadas entre produtos químicos|
| RF13 | O sistema deve permitir a atualização das informações relativas aos produtos químicos e respetivos registos de armazenamento|
| RF14 | O sistema deve permitir aos administradores gerir contas de utilizadores e validar informações submetidas ao sistema|
| RF15 | |
| RF16 | |

Esta tabela será expandida ao longo do tempo.


# Requisitos não funcionais

Os requisitos não funcionais estabelecem as características de qualidade e as condições de funcionamento que o ChemSafe deverá cumprir, nomeadamente ao nível da segurança, facilidade de utilização, desempenho, proteção dos dados e compatibilidade da aplicação.

| Código (ID) | Descrição |
| :--- | :--- |
| RNF01 | A interface deve disponibilizar suporte a diferentes idiomas, permitindo a sua seleção pelo utilizador|
| RNF02 | As palavras-passe dos utilizadores devem ser armazenadas através de mecanismos de hash seguros, nunca em texto simples|
| RNF03 | O acesso às funcionalidades administrativas deve ser restringido a utilizadores devidamente autorizados|
| RNF04 | A informação apresentada deve manter uma estrutura organizada e consistente, facilitando a consulta dos produtos químicos|
| RNF05 | O sistema deve permitir a consulta das informações sem exigir conhecimentos técnicos avançados por parte do utilizador|
| RNF06 | A aplicação deve apresentar um desempenho adequado durante operações de pesquisa, consulta e atualização de informação|
| RNF07 | O sistema deve permitir a realização de cópias de segurança da base de dados, possibilitando a recuperação da informação em caso de falha|
| RNF08 | A aplicação deve garantir a compatibilidade com os navegadores e sistemas operativos definidos para a sua utilização|
| RNF09 | |
| RNF10 | |

Esta tabela será expandida ao longo do tempo.


# Requisitos de integridade

Os requisitos de integridade definem as regras que devem ser respeitadas pelos dados armazenados no ChemSafe, garantindo a sua validade, consistência e coerência. Incluem restrições relativas à identificação dos registos, relações entre entidades, valores admissíveis e regras específicas associadas à gestão de produtos químicos.

Estes requisitos de integridade podem ser divididos em quatro categorias:

## Requisitos de integridade de entidade
Garantem que cada registo pode ser identificado individualmente.

| Código (ID) | Descrição |
|:---|:---|
| RI01 | Cada conta, perfil, produto químico, perigo, local de armazenamento, registo de armazenamento, ficha de segurança e incompatibilidade deve possuir um identificador único|
| RI02 | Os identificadores definidos como chaves primárias não podem assumir valores nulos nem repetir-se|
| RI03 | A entidade ProdutoPerigo deve possuir uma chave primária composta pelos atributos produto_ID e perigo_ID|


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


## Requisitos de integridade de domínio
Garantem que os valores introduzidos correspondem aos tipos e intervalos de dados admissíveis.

| Código (ID) | Descrição |
|:---|:---|
| RI10 | O endereço de email de cada conta deve ser único|
| RI11 | O número CAS e o identificador PubChem, quando preenchidos, não devem estar associados a registos duplicados|
| RI12 | Os atributos relativos a quantidades e capacidades de armazenamento devem assumir valores positivos|
| RI13 | Os valores de massa molar e massa volúmica, quando preenchidos, devem ser superiores a zero|
| RI14 | A temperatura mínima de um local não pode ser superior à respetiva temperatura máxima, quando ambas estão definidas|
| RI15 | A data de revisão de uma ficha de segurança não pode anteceder a sua data de emissão|
| RI16 | Os campos relativos a papéis de utilizador e estados físicos devem respeitar os valores previamente definidos pelo sistema|


## Requisitos de integridade das regras do negócio
Envolvem a coerência da informação relativa à segurança química.

| Código (ID) | Descrição |
|:---|:---|
| RI17 | Um produto químico não pode ser associado a si próprio numa incompatibilidade|
| RI18 | Uma mesma incompatibilidade não pode ser registada mais do que uma vez, independentemente da ordem dos produtos associados|
| RI19 | As incompatibilidades registadas devem possuir uma fonte documental que sustente a informação apresentada|
| RI20 | Apenas incompatibilidades devidamente validadas devem ser apresentadas como informação confirmada pelo sistema|
| RI21 | As classificações de perigo associadas aos produtos químicos devem possuir fundamentação documental|
| RI22 | Um produto químico não pode apresentar duas associações idênticas à mesma classificação de perigo|
| RI23 | A quantidade registada para um produto num determinado local não pode ser negativa ou nula|
