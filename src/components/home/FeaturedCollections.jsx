import { Button } from "primereact/button";
import { Tag } from "primereact/tag";
import { useNavigate } from "react-router-dom";

const FeaturedCollections = ({ products = [] }) => {
    const navigate = useNavigate();

    const featured = products.slice(3, 6);

    return (  
        <section>
            <h2 className="text-2xl font-bold text-800 mb-3">Coleções em destaque</h2>
            <div className="grid">
                {featured.map((item) => (
                    <div key={item.id} className="col-12 md:col-4">
                        <div className="p-4 border-rounder-md flex flex-row align-items justify-content-between h-14rem overflow-hidden gap2" style={{backgroundColor: "#D8E3F2"}}>
                            <div className="flex flex-column justify-content-between h-full w-7">
                                <div>
                                    <Tag 
                                        value="30% OFF"
                                        rounded
                                        className="text-900 font-bold px-3 py-1 mb-2"
                                        style={{backgroundColor: "#E7FF86"}}
                                    />
                                    <h3 className="text-x2 font-bold text-900 m-0 w-9 white-space-nowrap overflow-hidden text-overflow-ellipsis" title={item.title}>{item.title}</h3>
                                </div>
                                <div>
                                    <Button 
                                        label="Comprar"
                                        className="surface-0 font-bold border-none px-4"
                                        style={{color: "var(--primary, #C92071"}}
                                        onClick={() => navigate(`/produto/${item.id}`)}
                                    />
                                </div>
                            </div>

                            <div className="w-5 flex justify-content-center align-items-center">
                                <img 
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-9rem"
                                    style={{objectFit: "contain"}}                                        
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