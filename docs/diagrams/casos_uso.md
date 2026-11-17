# Diagrama de casos de uso

<img width="1268" height="812" alt="image" src="https://github.com/user-attachments/assets/f76027f0-0576-4c63-be80-4ff9ec964e9e" />


## Observações
O diagrama representa dois atores, o Utilizador e o Administrador, e treze casos de uso organizados em seis subsistemas funcionais. O Administrador herda do Utilizador por generalização, pelo que realiza todos os casos de uso comuns (UC01 a UC07), nomeadamente o registo, a autenticação, a gestão do perfil, a consulta da biblioteca, a gestão de listas pessoais e a consulta e o registo de armazenamento. Acrescenta-lhes as funções exclusivas de administração (UC08 a UC13), que incidem sobre as contas, o catálogo químico e os locais de armazenamento.

Esta separação reflete a distinção entre consultar e gerir a informação. O Utilizador trabalha sobre o que já existe, consultando produtos, perigos, fichas de segurança e incompatibilidades, e regista onde cada produto fica armazenado. Ao Administrador cabe manter a qualidade dos dados de referência, ou seja, produtos, classificações de perigo, FDS, incompatibilidades e locais. Como são estes dados que sustentam a identificação de produtos incompatíveis, a decisão de os reservar a um perfil com maior responsabilidade é coerente com o objetivo de segurança do sistema.

O diagrama representa apenas os requisitos funcionais do ponto de vista dos atores. Não inclui relações <<include>> nem <<extend>>, porque o âmbito atual não o exige, e o detalhe de cada caso de uso (fluxos, pré-condições e exceções) deve ficar na respetiva especificação textual.

