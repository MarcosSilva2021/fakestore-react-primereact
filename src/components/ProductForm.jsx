import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { InputText } from 'primereact/inputtext';
import { InputNumber } from 'primereact/inputnumber';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { Divider } from 'primereact/divider';
import { Toast } from 'primereact/toast';
import { useProducts } from '../contexts/ProductContext';

const ProductForm = () => {

    const [title, setTitle] = useState('');
    const [price, setPrice] = useState(null);
    const [image, setImage] = useState('');
    const [category, setCategory] = useState('');
    
    // traz a função direto do ProductContext (que já salva no estado e no localStorage)
    const { addProduct } = useProducts();
    const navigate = useNavigate();
    
    const toast = useRef(null);

    const categorias = [
        { label: 'Roupas Masculinas', value: "men's clothing" },
        { label: 'Roupas Femininas', value: "women's clothing" },
        { label: 'Joias e Acessórios', value: 'jewelery' },
        { label: 'Eletrônicos', value: 'electronics' },
    ]

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim() || !price || !image.trim()) {
            toast.current.show({
                severity: 'warn',
                summary: 'Campos obrigatórios',
                detail: 'prencha título, preço e URL da imagem.',
                life: 4000,
            });
            return;
        }

        // montar o objeto com a mesma estrutura que o ProductListing
        const novoProduto = {
            id: Date.now(),
            title: title.trim(),
            price: Number(price),
            image: image.trim(),
            category: category.trim() || 'geral',
            rating: { rate: 5, count: 1}, //  Evita erros no <Rating />
        };

        // Salva no Contexto + localStorage
        addProduct(novoProduto);

        toast.current.show({
            severity: 'success',
            summary: 'Produto Adicionado !',
            detail: `"${novoProduto.title}" foi adicionado na lista.`,
            life: 6000,
        });

        // Limpa os campos
        setTitle('');
        setPrice(null);
        setImage('');
        setCategory('');
    };

    return (  
        <div className="surface-ground flex justify-content-center align-items-center py-6 px-3 min-h-screen">
            <Toast ref={toast} />

            <div>

            </div>
            
            <h3 className="mt-0 mb-3 text-900">Adicionar Novo Produto</h3>

            <form onSubmit={handleSubmit} className="grid formgrid align-items-end">
                <div className="field col-12 md:col-4">
                    <label htmlFor="prod-title" className="font-semibold text-sm">Nome do Produto *</label>
                    <InputText 
                        id="prod-title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Ex: Camisa AlpaTauri"
                        className="w-full"
                    />
                </div>

                <div className="field col-12 md:col-2">
                    <label htmlFor="prod-price" className="font-semibold text-sm">Preço (R$) *</label>
                    <InputNumber 
                        id="prod-price"
                        value={price}
                        onValueChange={(e) => setPrice(e.value)}
                        mode="currency"
                        currency="BRL"
                        locale="pt-BR"
                        placeholder="R$ 0,00"
                        className="w-full"
                    />
                </div>

                <div className="field col-12 md:col-4">
                    <label htmlFor="prod-image" className="font-semibold text-sm">URL da imagem *</label>
                    <InputText 
                        id="prod-image"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        placeholder="http://..."
                        className="w-full"
                    />
                </div>

                <div className="field col-12 md:col-2">
                    <Button 
                        type="submit"
                        label="adicionar"
                        icon="pi pi-plus"
                        className="w-full"
                        style={{backgroundColor: 'var(--primary, #c92071)', borderColor: 'var(--primary, #c92071'}}                        
                    />
                </div>
            </form>
        </div>        
    );
};
 
export default ProductForm;