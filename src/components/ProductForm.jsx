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
        


    }



    return (  

        <h1>ola</h1>
    );
}
 
export default ProductForm;