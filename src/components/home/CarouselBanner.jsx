import { Carousel } from "primereact/carousel";
import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const CarouselBanner = ({ products = [] }) => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = products.slice(0, 3).map((item) => ({
    id: item.id,
    tag: "Melhores ofertas personalizadas",
    title: item.title,
    description: item.description,
    image: item.image,
  }));

  // Controle da passagem automática dos slides
  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  if (slides.length === 0){
    return null;
  }

  const slideTemplate = (slide) => (
    <div
      className="flex flex-column md:flex-row align-items-center justify-content-between p-4 md:p-6 surface-100 border-round-md gap-4 w-full"
      style={{ boxSizing: "border-box" }}
    >
      <div className="flex flex-column gap-3 w-full md:w-6">
        <span
          className="font-bold text-sm"
          style={{ color: "var(--warning, #F6AA1C)" }}
        >
          {slide.tag}
        </span>
        <h1 className="text-2xl md:text-4xl font-bold text-900 m-0 line-height-2">
          {slide.title}
        </h1>
        <p
          className="text-600 line-height-3 m-0"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {slide.description}
        </p>
        <div>
          <Button
            label="Ver Ofertas"
            className="px-5 py-3 font-bold border-none"
            style={{ backgroundColor: "var(--primary, #C92071)" }}
            onClick={() => navigate(`/produto/${slide.id}`)}
          />
        </div>
      </div>

      <div className="w-full md:w-5 flex justify-content-center align-items-center">
        <img
          src={slide.image}
          alt={slide.title}
          className="w-full max-w-18rem h-16rem"
          style={{ objectFit: "contain" }}
        />
      </div>
    </div>
  );

  return (
    <div className="w-full overflow-hidden">
      <Carousel
        value={slides}
        itemTemplate={slideTemplate}
        numVisible={1}
        numScroll={1}
        page={activeIndex}
        onPageChange={(e) => setActiveIndex(e.page)}
        showNavigators={false}
        showIndicators={true}
      />
    </div>
  );
};

export default CarouselBanner;