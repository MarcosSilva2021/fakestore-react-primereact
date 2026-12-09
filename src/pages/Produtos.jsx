import { useEffect, useState } from "react";
import { API } from "../services";
import ProductListing from "../components/ProductListing";
import ProductForm from "../components/ProductForm";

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

  // Função passada diretamente para o productForm
  const handleAddProdutc = (novoProduto) => {
      setProducts((listaAtual) => [novoProduto, ...listaAtual]);
   };  

  useEffect(() => {
    buscarProdutos();    
  }, []);

  return (
    <main>
      <div>
        <ProductForm  onAddProduct={handleAddProdutc}/>
      </div>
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
