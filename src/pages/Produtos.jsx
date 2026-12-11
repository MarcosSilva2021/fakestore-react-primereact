import { useEffect, useState } from "react";
import { API } from "../services";
import ProductListing from "../components/ProductListing";

const Produtos = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  async function buscarProdutos() {
    try {
      const response = await API.get("/products");
      setProducts(response.data);
      
    } catch (error) {
      console.error("Erro ao buscar produtos:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    buscarProdutos();    
  }, []);

  return (
    <main>
      <h1>Produtos</h1>
      {loading ? (
        <p>Carregando produtos...</p>
      ) : (
        <ProductListing products={products} />
      )}
    </main>
  );
};

export default Produtos;
