import { useState, useRef, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { InputText } from 'primereact/inputtext';
import { InputNumber } from 'primereact/inputnumber';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { Divider } from 'primereact/divider';
import { Toast } from 'primereact/toast';
import { ProductContext } from '../contexts/ProductContext.jsx';

const ProductForm = () => {

    const [title, setTitle] = useState('');
    const [price, setPrice] = useState(null);
    const [image, setImage] = useState('');
    const [category, setCategory] = useState('');
    
    // traz a função direto do ProductContext (que já salva no estado e no localStorage)
    const { addProduct } = useContext(ProductContext);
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
                detail: 'preencha título, preço e URL da imagem.',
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
            category: category || 'geral',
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

            <div className="surface-card p-4 sm:p-6 shadow-4 border-round-xl w-full md:w-35rem">
                {/* Cabeçalho com o botão de redirecionamento manual */}
                <div className='flex flex-column sm:flex-row justify-content-between align-items-start sm:align-items-center gap-3 mb-2'>
                    <div>
                        <span
                            className='text-xs font-bold uppecase tracking-wider'
                            style={{ color: 'var(--primary, #c92071)'}}
                        >
                            Área Administrativa        
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-900 m-0 mt-1">
                            Cadastrar Produto
                        </h2>
                    </div>

                    <Button 
                        type='button'
                        label='Ver Catálogo'
                        icon="pi pi-list"
                        outlined
                        size='small'
                        onClick={() => navigate('/produtos')}
                    />
                </div>
            
            <Divider />
            
            <h3 className="mt-0 mb-3 text-900">Adicionar Novo Produto</h3>

            <form onSubmit={handleSubmit} className="flex flex-column gap-4 mt-4">
                <div className="flex flex-column gap-2">
                    <label htmlFor="prod-title" className="font-semibold text-sm">Nome do Produto *</label>
                    <InputText 
                        id="prod-title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Ex: Camisa AlpaTauri"
                        className="w-full"
                    />
                </div>

                <div className="grid formgrid">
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
                    </div >

                    <div className="field col-12 sm:col-6 mb-0 mt-3 sm:mt-0">
                        <label htmlFor="prod-category" className='font-semibold text-sm text-800 block mb-2'>Categoria</label>
                        <Dropdown 
                            id='prod-category'
                            value={category}
                            options={categorias}
                            onChange={(e) => setCategory(e.value)}
                            placeholder='Selecione...'
                            className='w-full'                        
                        />
                    </div>
                </div>

                <div className="flex flex-column gap-2">
                    <label htmlFor="prod-image" className="font-semibold text-sm text-800">URL da imagem *</label>
                    <InputText 
                        id="prod-image"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        placeholder="http://exemplo.com"
                        className="w-full"
                    />
                </div>

                {/* Botões de ação na base */}
                <div className="flex flex-column sm:flex-row gap-3 mt-2">
                    <Button 
                        type="submit"
                        label="Salvar Produto"
                        icon="pi pi-check"
                        className="w-full py-3 font-bold"
                        style={{backgroundColor: 'var(--primary, #c92071)', borderColor: 'var(--primary, #c92071'}}                        
                    />

                    <Button 
                        type="button"
                        label="Ir para Produtos"
                        icon="pi pi-arrow-right"
                        iconPos='right'
                        severity='secundary'
                        outlined
                        className="w-full py-3 font-bold"
                        onClick={() => navigate('/produtos')}                        
                    />
                </div>                
            </form>
        </div>
    </div>        
    );
};
 
export default ProductForm;