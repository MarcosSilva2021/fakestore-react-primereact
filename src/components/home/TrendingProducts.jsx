import { Link } from "react-router-dom";
import ProductListing from "../ProductListing";

const TrendingProducts = ({ products, loading }) => {
    return (  
        <section>
            <div className="flex justify-content-between align-items-center mb-3">
                <h2 className="text-2xl font-bold text-800 m-0" >Produtos em alta</h2>
                <Link
                    to="/produtos"
                    className="font-semibold no-underline flex align-items-center gap-2"
                    style={{color: "var(--primary, #C92071)" }}
                >
                    Ver todos <i className="pi pi-arrow-right text-sm"/>                
                </Link>
            </div>

            {loading ? (
                <p>Carregando os destaques...</p>
            ) : (
                <ProductListing products={products.slice(0, 8)} />
            )}
        </section>
    );
};
 
export default TrendingProducts;