import CarouselBanner from "../components/home/CarouselBanner";
import CategoryIcons from "../components/home/CategoryIcons";
import FeaturedCollections from "../components/home/FeaturedCollections";
import SpecialOffer from "../components/home/SpecialOffer";
import TrendingProducts from "../components/home/TrendingProducts";
import {useProducts} from "../contexts/ProductContext";

const Home = () => {
  const { products , loading } = useProducts();

  return (
    <div className="flex flex-column gap-6 pb-6">
      <CarouselBanner />
      <div className="px-3 md:px-6 flex flex-column gap-6">
        <FeaturedCollections />
        <CategoryIcons />
        <TrendingProducts products={products} loading={loading} />
        <SpecialOffer />
      </div>
    </div>
  );
};

export default Home;