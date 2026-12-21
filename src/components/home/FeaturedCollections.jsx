import { Button } from "primereact/button";
import { Tag } from "primereact/tag";
import { useNavigate } from "react-router-dom";

const FeaturedCollections = () => {
    const navigate = useNavigate();

    const collections = [
        { discount: "30% On", title: "Novo drop Supreme", category: "men's clothing"},
        { discount: "30% OFF", title: "Coleção Adidas", category: "women's clothing" },
        { discount: "20% dis", title: "Novo Nike", category: "electronics" },
        { discount: "80% OFF", title: "Coleção Olimpikos", category: "uni clothing" },
        { discount: "50% OFF", title: "New Puma", category: "tenes wear" },
    ];

    return (  
        <section>
            <h2 className="text-2xl font-bold text-800 mb-3">Coleções em destaque</h2>
            <div className="grid">
                {collections.map((item, index) => (
                    <div key={index} className="col-12 md:col-4">
                        <div className="p-4 border-rounder-md flex flex-column justify-content-between h-14rem" style={{backgroundColor: "#D8E3F2"}}>
                            <div>
                                <Tag 
                                    value={item.discount}
                                    rounded
                                    className="text-900 font-bold px-3 py-1 mb-2"
                                    style={{backgroundColor: "#E7FF86"}}
                                />
                                <h3 className="text-2xl font-bold text-900 m-0 w-9">{item.title}</h3>
                            </div>
                            <div>
                                <Button 
                                    label="Comprar"
                                    className="surface-0 font-bold border-none px-4"
                                    style={{color: "var(--primary, #C92071"}}
                                    onClick={() => navigate("/produtos")}
                                />
                            </div>
                        </div>
                    </div> 
                ))}
            </div>
        </section>
    );
};
 
export default FeaturedCollections;