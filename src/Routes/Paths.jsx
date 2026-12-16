import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import Produtos from "../pages/Produtos";// altera produtos aqui
import PageLayout from "../layouts/PageLayout";
import NotFound from "../pages/NotFound";
//import Produto from "../pages/Produto";
import EmConstrucao from "../pages/EmConstrucao";
import FeedBackForm from "../components/FeedBackForm";
import Login from "../pages/Login";
import NovoProduto from "../pages/NovoProduto";
import { ProductProvider } from "../contexts/ProductContext";

const Paths = () => {
    return (  
        <>
            <ProductProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<PageLayout />}>
                            <Route index element={<Home />} />
                            <Route path="/produtos" element={<Produtos/>}/>
                            <Route path="/produto/:id/:nome" element={<EmConstrucao />}/>
                            <Route path="/FeedBackForm" element={<FeedBackForm />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/novoproduto" element={<NovoProduto />} />
                            
                            {/* Rotas em construção */}
                            <Route path="/em-construcao" element={<EmConstrucao />} />
                            <Route path="/cadastro" element={<EmConstrucao />} />
                            <Route path="/categorias" element={<EmConstrucao />} />
                            

                        </Route>
                        <Route path="*" element={<NotFound />} />                   
                    </Routes>           
                </BrowserRouter>
            </ProductProvider>        
        </>
    );
}
 
export default Paths;