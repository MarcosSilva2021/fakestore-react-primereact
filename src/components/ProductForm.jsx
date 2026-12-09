import { useState, useRef } from "react";
import { InputText } from 'primereact/inputtext';
import { InputNumber } from 'primereact/inputnumber';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';

const ProductForm = ({ onAddProduct }) => {

    const [title, setTitle] = useState('');
    const [price, setPrice] = useState(null);
    const [image, setImage] = useState('');
    const [category, setCategory] = useState('');
    
    const toast = useRef(null);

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

        // Envia o produto criado para o componente pai (Produtos.jsx)
        onAddProduct(novoProduto);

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
        <div className="surface-card p-4 shadow-2 border-round-lg mb-4">
            <Toast ref={toast} />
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