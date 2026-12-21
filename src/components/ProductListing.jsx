import { DataView } from 'primereact/dataview';
import ProductCard from './ProductCard';

const ProductListing = ({ products, showPaginator = true }) => {

  const itemTemplate = ( product) => {

    if (!product) {
      return null;
    }

    return (
      // As classes col-12 md:col-6 lg:col-3 montam o grid responsivo automaticamente
      <div className="col-12 sm:col-6 lg:col-3 p-2">
        <ProductCard product={product} />
      </div>
    );
  };

  return (
    <DataView 
      value={products}
      itemTemplate={itemTemplate}
      layout="grid"
      paginator={showPaginator}
      rows={8}    
    />
  );
};

export default ProductListing;