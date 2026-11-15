```mermaid
classDiagram
    class ProdutoQuimico {
        +int id
        +string nome
        +float quantidade
        +validarIncompatibilidade()
    }
    
    class FichaSeguranca {
        +int id
        +string frasesPerigo
        +consultarFDS()
    }

    class LocalArmazenagem {
        +int id
        +string zona
        +int capacidadeMaxima
    }

    ProdutoQuimico --> FichaSeguranca : tem associada
    ProdutoQuimico --> LocalArmazenagem : armazenado em
