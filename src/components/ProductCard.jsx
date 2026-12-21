import { Card } from "primereact/card";
import { Rating } from "primereact/rating";
import { useNavigate } from "react-router-dom";


const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  // Define a rota de destino (usa slug se existir, senão vai apenas pelo id)
  const productLink = product.slug 
  ? `/produto/${product.id}/${product.slug}` 
  : `/produto/${product.id}`;

  const hasDiscount = Boolean(
    product.priceDiscount &&
      product.priceDiscount > 0 &&
      product.priceDiscount < product.price
  );

  const formatarMoeda = (valor) => {
    return Number(valor || 0).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  const header = (
    <img 
      alt={product.title}
      src={product.image}
      className="w-full h-12rem p-3 cursor-pointer"
      style={{objectFit: "contain"}}
      onClick={() => navigate(productLink)}
    />
  );

  const footer = (
      <div className="flex align-items-center gap-2">
        <span 
          className={
            hasDiscount
              ? "text-lg text-400 line-through font-normal"
              : "text-xl font-bold text-900"
          }
        >
        {formatarMoeda(product.price)}
      </span>

       {hasDiscount && (
        <span className="text-xl font-bold text-900">
          {formatarMoeda(product.priceDiscount)}
        </span>
       )}     
      </div>
    );

  return (
    <Card
      header={header}
      title={
        <div
        className="text-base font-bold white-space-nowrap overflow-hidden text-overflow-ellipsis cursor-pointer"
        title={product.title || product.name}
        >
          {product.title || product.name}
        </div>
      }
      footer={footer}
      className="h-full flex flex-column justify-content-between shadow-1 hover:shadow-3 transition-duration-200 cursor-pointer"
      onClick={() => navigate(productLink)}    
    >
    <Rating 
      value={product.rating?.rate ?? product.rating ?? 0}
      readOnly
      cancel={false}
    />
    </Card>
  );
};

export default ProductCard;
