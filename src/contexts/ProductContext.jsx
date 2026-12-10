import { createContext, useState, useEffect, useContext, Children } from "react";
import { API } from "../services";

const ProductContext = createContext();

const STORAGE_KEY = "digitaal_store_produtos_local";

export const ProductProvider = ( { Children }) => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect( () => {
        async function buscarProdutos() {
            try{
                // 1- Lê os produtos já cadastrados na sessão
                const salvosNoStoage = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

                // 2- Busca os produtos da API
                const response = await API.get("/products");

                // 3 - Junta as duas fontes
                setProducts([...salvosNoStoage, ...response.data]);
            } catch (error) {
                console.log("Erro ao buscar produtos: ", error);
                // Caso a API falhe, pelos menos exibe os produtos salvos localmente
                const salvosNoStoage = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
                setProducts(salvosNoStoage);
            } finally {
                setLoading(false);
            } 
        }

        buscarProdutos();
    }, []);

    const addProduct = (novoProduto) => {
        // atualiza o estado na tela imediatamente
        setProducts((listaAtual) => [novoProduto, ...listaAtual]);

        // grava o novo produto no localStorage para sobreviver ao F5
        const salvosAtuais = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        localStorage.setItem(STORAGE_KEY, JSON.stringify([novoProduto, ...salvosAtuais]));        
    };

    return (
        <ProductContext.Provider value={{products, loading, addProduct}}>
            {Children}
        </ProductContext.Provider>
    );
};

export const useProducts = () => useContext(ProductContext);
