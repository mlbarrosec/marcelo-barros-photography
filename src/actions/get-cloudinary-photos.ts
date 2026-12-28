'use server'

// Action para fazer a requição na api que traz o json com as fotos da categoria

// definição do tipo Photo
export type Photo = {
    id: string;
    title: string;
    collection: string;
    src: string;
    alt: string;
    width: number;
    height: number;
};

// `Result` é uma união discriminada: o `|` representa “ou”.
// Quando `ok` é `true`, o resultado contém `data` com as fotos;
// quando `ok` é `false`, contém `status` e `message` do erro.
export type Result = 
    | {ok: true; data: Photo[]}
    | {ok: false; status: number; message: string}

// Função para fazer o fetch ao serviço 
export default async function getCloudinaryPhotos(tag: string): Promise<Result> {
    try {
        
        // Inicio da requição
        const response = await fetch(
        'https://get-photos-cloudinary-production.up.railway.app/api/photos',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json'
            },
            body: JSON.stringify({ tag })
        })

        // Tratamento de erros
        if (!response.ok) {
            var responseStatus = response.status
            switch (responseStatus) {
                case 400:
                    return {
                        ok: false,
                        status: response.status,
                        message: 'Dados enviados invalidos.'
                    }
                case 500: 
                    return {
                        ok: false,
                        status: response.status,
                        message: 'Serviço indisponível.'
                    }
                default:
                    return {
                        ok: false,
                        status: response.status,
                        message: 'Não foi possivel buscar as fotos.'
                    }
            }
           
        }

        // Retorna as fotos
        const data = await response.json() as Photo[]
        return {ok: true, data}
    
    } catch (error) {
        console.error(error)
        return {
            ok:false,
            status: 404,
            message: 'Não foi possível conectar ao serviço de fotos.'
        }
    }
}