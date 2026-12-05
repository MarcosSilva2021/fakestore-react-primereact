import { DataView } from 'primereact/dataview';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Rating } from 'primereact/rating';

const ProductListing = ({ products }) => {

  const itemTemplate = ( product) => {

    if (!product) {
      return null;
    }

    const header = (
      <img
        alt={product.title}
        src={product.image}
        className="w-full h-12rem p-3" 
        style={{ objectFit: 'contain' }}
      />
    );

    const footer = (
        <div className="flex justify-content-between align-items-center">
        <span className="text-xl font-bold">R$ {product.price.toFixed(2)}</span>
        <Button icon="pi pi-shopping-cart" rounded />
      </div>
    );

    return (
      // As classes col-12 md:col-6 lg:col-3 montam o grid responsivo automaticamente
      <div className="col-12 sm:col-6 lg:col-3 p-2">
        <Card
          title={
            <div 
              className="text-base font-bold white-space-nowrap overflow-hidden text-overflow-ellipsis" 
              title={product.title} // Mostra o nome completo ao passar o mouse
            >
              {product.title}
            </div>
          }     
          //subTitle={product.category}
          header={header}
          footer={footer}
          className="h-full flex flex-column justify-content-between"
        >  
          <Rating 
            value={product.rating?.rate ?? product.rating ?? 0} 
            readOnly 
            cancel={false}
          />
        </Card>
      </div>
    );
  };

  return (
    <DataView 
      value={products}
      itemTemplate={itemTemplate}
      layout="grid"
      paginator
      rows={8}    
    />
  );
};

export default ProductListing;