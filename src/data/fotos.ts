// Arquivo de onde virá os dados das fotos apresentadas no site
// Possibilidade de criação de um MS para isso no futuro

// Definição do tipo para foto
export type Photo = {
    id: string;
    title: string;
    collection: string;
    src: string;
    alt: string;
    width: number;
    height: number;
};

// Definição do tipo para coleção
export type Collection = {
    slug: string;
    name: string;
    description: string;
};

// Exporta todas as colecoes disponiveis no site em um array de colecoes
export const collections: Collection[] = [
    { slug: 'astro', name: 'Astrofotografia', description: 'fotografia de corpos celestes, eventos astronômicos e do céu noturno'},
    { slug: 'aves', name:'Aves', description: 'Fotografia de aves'},
    { slug: 'natureza', name:'Natureza', description: 'Fotografias que exibem Fauna e Flora'},
    { slug: 'projetos', name:'Projetos e Ensaios', description: 'Fotografis de projetos pessoais e ensaios '},
    {slug: 'home', name: 'Home', description: 'Fotos a serem exibidas na home page'}
]

// Organiza todas as fotos e seus metadatos em um array do tipo Foto
export const photos: Photo[] = [
    {
        id: "lua-quarto-minguante",
        title: "Lua em quarto minguante",
        collection: "astro",
        src: "/fotos/astro/lua-quarto-minguante.jpg",
        alt: "Lua em quarto minguante ",
        width: 2560,
        height: 1920
    },     
    {
        id: "chupim-do-brejo",
        title: "Chupim do brejo",
        collection: "aves",
        src: "/fotos/aves/chupim-do-brejo.jpg",
        alt: "Ave chupim do brejo",
        width: 1920,
        height: 2560
    },
    {
        id: "elefante-marinho-e-filhote",
        title: "Elefante marinho e filhote",
        collection: "natureza",
        src: "/fotos/natureza/elefante-marinho-e-filhote.jpg",
        alt: "Elefante marinho e filhote nascido no Cassino",
        width: 1920,
        height: 2560
    },
    {
        id: "girasol-pb",
        title: "Foto do projeto Black Shadows Whitin",
        collection: "projetos",
        src: "/fotos/projetos/black-shadows-whitin-gira-sol.jpg",
        alt: "Girasol em preto e branco",
        width: 1920,
        height: 2560
    },    
    {
        id: "capivara-parque-urbano-home",
        title: "Foto de uma capivara",
        collection: "home",
        src: "/fotos/home/capivara-parque-urbano.jpg",
        alt: "Capivara",
        width: 1920,
        height: 2560
    },
    {
        id: "elefante-marinho-e-filhote-home",
        title: "Elefante marinho e filhote",
        collection: "home",
        src: "/fotos/home/elefante-marinho-e-filhote.jpg",
        alt: "Elefante marinho e filhote nascido no Cassino",
        width: 1920,
        height: 2560
    },
    {
        id: "chupim-do-brejo-home",
        title: "Chupim do brejo",
        collection: "home",
        src: "/fotos/home/chupim-do-brejo.jpg",
        alt: "Ave chupim do brejo",
        width: 1920,
        height: 2560
    },
    {
        id: "alma-de-gato-home",
        title: "Alma de gato",
        collection: "home",
        src: "/fotos/home/alma-de-gato.jpg",
        alt: "Ave alma de gato",
        width: 1920,
        height: 2560
    },
    
]

// Funçõe para retornar colecao e foto de determinada colecao
export const getColection = (slug: string) =>
    collections.find( (collection) => collection.slug === slug);

// Retorna um array com todas as fotos pertencentes a determinada coleção
export const getPhotosInCollection = (slug: string) =>
    photos.filter((photo) => photo.collection === slug)
