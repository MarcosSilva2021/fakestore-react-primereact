import { Carousel } from "primereact/carousel";
import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";

const CarouselBanner = () => {
    const navigate = useNavigate();

    const slides = [
        {
            tag: "Ofertas Imperdiveis",
            title: "Ofertas de fim de ano ;)",
            description: "Consequat culpa exercitation mollit nisi excepteur do do tempor laboris eiusmod irure consectetur.",
            image: "https://fakestoreapi.com",
        },
        {
            tag: "Novidades da temporada",
            title: "Coleção Exclusiva 2026",
            description:
                "Confira os lançamentos com descontos especiais por tempo limitado.",
            image: "https://fakestoreapi.com",
        },
        {
            tag: "produtos com qualidade",
            title: "Coleção power 2026",
            description:
                "Confira os preços especiais por tempo limitado.",
            image: "https://fakestoreapi.com",
        }, 
    ];

    const slideTemplate = (slide) => (
        <div className="grid align-items-center p-4 md:p-6 surface-100 border-round-md">
            <div className="col-12 md:col-6 flex flex-column gap-3">
                <span className="font-bold text-sm" style={{ color: "var(--warning, #F6AA1C)" }}>
                    {slide.tag}
                </span>
                <h1 className="text-4xl md:text-6xl font-bold text-900 m-0 line-height-2">
                    {slide.title}
                </h1>
                <p className="text-600 line-height-3 m-0">{slide.description}</p>
                <div>
                    <Button 
                        label="Ver Ofertas"
                        className="px-5 py-3 font-bold border-none"
                        style={{ backgroundColor: "var(--primary, #c92071"}}
                        onClick={() => navigate("/produtos")}
                    />
                </div>
            </div>

            <div className="col-12 md:col-6 flex justify-content-center">
                <img 
                    src={slide.image}
                    alt={slide.title}
                    className="w-full max-w-20rem h-18rem"
                    style={{objectFit: "contain" }}
                />
            </div>
        </div>
    );

    return (  
        <Carousel 
            value={slides}
            itemTemplate={slideTemplate}
            numVisible={1}
            numScroll={1}
            circular
            autoplayInterval={5000}
            showNavigators={false}
        />
    );
};
 
export default CarouselBanner;