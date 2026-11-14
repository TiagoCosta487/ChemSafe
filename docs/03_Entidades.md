# **Descrição das entidades do sistema, e respetivas entradas e saídas do sistema**

## Diferentes entidades do ChemSafe
Entidades consideradas para o programa ChemSafe são conta (permissão do utilizador de aceder ao sistema), produto químico (demais caraterísticas dum composto químico),
perigo, local de armazenamento, ficha de segurança e incompatibilidade.

Cada entidade será representada por uma tabela com 2 colunas, uma destas respectiva aos atributos 
e a outra a uma pequena descrição dos mesmos

### Entidade da Conta
Esta entidade conta inclui a autenticação e entrada a utilizadores comuns e administradores do programa.

| Atributos | Descrição |
| :--- | :--- |
| **ID** |  Chave primária da entidade  |
| **Email** |  Endereço de correio eletrónico associado ao utilizador  |
| **Palavra-passe** |  Credencial de acesso encriptada |
|  **Idioma** | Preferência de idioma para a interface |


### Produto químico
| Atributos | Descrição |
| :--- | :--- |
| **CAS** | Identificador de cada composto. Chave primária desta entidade |
| **Nome comum** | Nome vulgar de cada composto |
| **Nome AIPAC** | Nome do composto na nomenclatura AIPAC |
| **Massa molecular** | Massa molar do composto, em g/mol |
| **Temperatura de armazenamento** | Intervalo de temperaturas à qual o composto deve ser armazenado, em ºC |
