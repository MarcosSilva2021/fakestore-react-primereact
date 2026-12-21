import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";

const SpecialOffer = () => {
    const navigate = useNavigate();

    return (  
        <section className="surface-0 p-4 md:p-6 border-round-md shadow-1">
            <div className="grid align-items-center">
                <div className="col-12 md:col-6 flex justify-content-center">
                    <img 
                        src="https://fakestoreapi.com" 
                        alt="Oferta Especial"
                        className="w-full max-w-18rem h-16rem"
                        style={{ objectFit: "contain" }}
                    />
                </div>
                <div className="col-12 md:col-6 flex flex-column gap-3">
                    <span className="font-bold text-sm" style={{color: "var(--primary, #C92071)"}}>
                        Oferta de Natal
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-900 m-0">
                        Nike One edição de colecionador
                    </h2>
                    <p className="text-600 line-height-3 m-0">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                        incididunt ut labore et dolore magna aliqua.
                    </p>
                    <div>
                        <Button 
                            label="Ver Ofertas"
                            className="px-5 py-2 font-bold boder-none"
                            style={{ backgroundColor: "var(--primary, #C92071)" }}
                            onClick={() => navigate("/produtos")}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default SpecialOffer;