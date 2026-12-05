import { useState } from "react";
import { InputText } from "primereact/inputtext";
import { InputTextarea} from 'primereact/inputtextarea';
import { Button } from "primereact/button";
import { Card } from "primereact/card";

const FeedBackForm = () => {
    // 1- estados inicializados com strings vazias
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [comentario, setComentario] = useState('');

    // 2 - finção que atualiza (onChange)
    const handleNomeChange = (e) => {
        setNome(e.target.value);
    }

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
    }

    
    const handleComentarioChange = (e) => {
            setComentario(e.target.value);
        }

        // 3 - Função de envio do formulario
        const handleSubmit = (e) => {
            e.preventDefault(); // evita o carregamento padrão
        

        // 4 - validação de campos vazios
        if (!nome.trim() || !email.trim() || !comentario.trim()) {
            alert('Por favor, preencha todos os campos antes de enviar');
            return;
        }

        // exibe o alerta com os dados preenchidos
        alert(
            `Feedback enviado com sucesso!\n\n` +
            `Nome: ${nome}\n` +
            `Email: ${email}` +
            `Comentário: ${comentario}`
        );

        // limpa os campos após o envio
        setNome('');
        setEmail('');
        setComentario('');
    };

    return (  
        <div className="flex justify-content-center p-4">
            <Card title="Envie seu Feedback" className="w-full md:w-30rem shadow-2">
                <form onSubmit={handleSubmit} className="flex flex-column gap-3">

                <div className="flex flex-column gap-2">
                    <label htmlFor="nome" className="font-bold">Nome</label>
                    <InputText
                        id="nome"
                        type="text"
                        value={nome}
                        onChange={handleNomeChange}
                        placeholder="Digite seu nome"
                    />
                </div>

                <div className="flex flex-column gap-2">
                    <label htmlFor="email" className="font-bold">Email</label>
                    <InputText
                        id="email"
                        type="email"
                        value={email}
                        onChange={handleEmailChange}
                        placeholder="Digite seu email"
                    />
                </div>

                <div className="flex flex-column gap-2">
                    <label htmlFor="comentario" className="font-bold">Comentário</label>
                    <InputText
                        id="comentario"
                        rows={4}
                        value={comentario}
                        onChange={handleNomeChange}
                        placeholder="Escreva o sua sugestão"
                        autoResize
                    />
                </div>

                <Button 
                    type="submit"
                    label="Enviar Feedback"
                    icon="pi pi-send"
                    className="mt-2"
                    style={{ backgroundColor: 'var(--primary)', border: 'none' }}
                />

                </form>        
            </Card>
        </div>
    );
}
 
export default FeedBackForm;