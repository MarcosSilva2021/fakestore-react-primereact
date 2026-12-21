import { useNavigate } from "react-router-dom";

const CategoryIcons = () => {
    const navigate = useNavigate();
    
    const categories = [
        { label: "Camisetas", icon: "pi pi-tag" },
        { label: "Calças", icon: "pi pi-shopping-bag" },
        { label: "Bonés", icon: "pi pi-star" },
        { label: "Headphones", icon: "pi pi-headphones" },
        { label: "Tênis", icon: "pi pi-bolt" },

    ]
    
    return (  
        <section className="flex flex-column align-items-center my-4">
            <h2 className="text-2xl font-bold text-800 mb-4">Coleções em destaque</h2>
            <div className="flex flex-wrap justify-content-center gap-4 md:gap-6">
                {categories.map((cat, idx) => (
                    <div
                        key={idx}
                        className="flex flex-column align-items-center gap-2 cursor-pointer"
                        onClick={() => navigate("/produtos")}
                    >
                        <div className="w-6rem h-6rem border-circle surface-0 shadow-1 hover:shadow-3 flex align-items-center justify-content-center transition-duration-200">
                            <i className={`${cat.icon} text-3xl`} style={{color: "var(--primary,)"}}></i>
                        </div>
                        <span className="font-bold text-700 text-sm">{cat.label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};
 
export default CategoryIcons;