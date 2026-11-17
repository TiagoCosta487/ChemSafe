# Diagrama das entradas e saídas do ChemSafe

<img width="1082" height="665" alt="image" src="https://github.com/user-attachments/assets/48d754cb-377e-4783-be5a-09217bb145bd" />



## Observações
O diagrama de entradas e saídas do ChemSafe representa o sistema como uma caixa única, com a informação que recebe à esquerda e a que disponibiliza à direita. As entradas estão organizadas por papel e não por tema, para tornar explícita a distinção entre o Utilizador e o Administrador. O Administrador herda todas as ações do Utilizador, o que se representa por uma relação de generalização, e dispõe de permissões adicionais.

As entradas do Utilizador compreendem a gestão de contas (dados de conta, credenciais e perfil) e a gestão dos seus próprios dados, nomeadamente as listas, a associação de produtos às listas e os registos de armazenamento. As entradas exclusivas do Administrador são a atribuição de papéis e a manutenção da biblioteca geral. Esta inclui produtos químicos e respetivas propriedades, perigos e associações GHS, fichas de segurança, incompatibilidades e locais de armazenamento. O Administrador recolhe esta informação em fontes documentais e junto de fornecedores, pelo que estes figuram como origem dos dados e não como atores do sistema. As remoções estão incluídas nas operações de gestão correspondentes e requerem apenas a identificação do elemento.

As saídas agrupam-se em quatro tipos: informação da biblioteca, informação de inventário, informação pessoal (perfil e listas) e respostas do sistema, que incluem confirmações de operações e mensagens de erro com o respetivo motivo. Todas são consultas que não alteram os dados e têm como destino comum o utilizador autenticado, quer seja Utilizador comum, quer Administrador. A biblioteca geral é, assim, consultável por todos, e a sua alteração é exclusiva do Administrador. O inventário é partilhado, distinto das listas pessoais, que pertencem a cada conta.

