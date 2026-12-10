import { createContext, useState, useEffect, useContext, Children } from "react";
import { API } from "../services";

const ProductContext = createContext();

const STORAGE_KEY = "digitaal_store_local";

export const ProductProvider = ( { Children }) => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect( () => {
        async function budcarProdutos() {
            try{
                // 1- Lê os produtos já cadastrados na sessão
                const salvosNoStoage = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

                // 2- Busca os produtos da API
                const response = await API.get("/products");

                // 3 - Junta as duas fontes
                setProducts([...salvosNoStoage, ...response.data]);
            }
            
        }


    })


}
