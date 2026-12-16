import { useContext } from "react";
import { ProductContext } from "../contexts/ProductContext.jsx"; 
import ProductListing from "../components/ProductListing.jsx";

const Produtos = () => {
  const {products, loading} = useContext(ProductContext);  

  return (
    <main className="p-4">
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
