import { useState, useRef } from 'react';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Button } from 'primereact/button';
import { Divider } from 'primereact/divider';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { Toast } from 'primereact/toast';

const FeedbackForm = () => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [comentario, setComentario] = useState('');

  // Referência para controlar o Toast do PrimeReact
  const toast = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Toast de aviso caso algum campo esteja vazio
    if (!nome.trim() || !email.trim() || !comentario.trim()) {
      toast.current.show({
        severity: 'warn',
        summary: 'Campos obrigatórios',
        detail: 'Por favor, preencha nome, e-mail e comentário antes de enviar.',
        life: 4000,
      });
      return;
    }

    // Toast de sucesso com os dados enviados
    toast.current.show({
      severity: 'success',
      summary: 'Feedback enviado!',
      detail: `Obrigado, ${nome} (${email}). Recebemos seu comentário: "${comentario}"`,
      life: 5000,
    });

    // Limpa os campos após o envio
    setNome('');
    setEmail('');
    setComentario('');
  };

  return (
    <div className="surface-ground flex justify-content-center align-items-center py-6 px-3 min-h-screen">
      {/* Componente Toast posicionado no canto superior direito */}
      <Toast ref={toast} />

      <div className="surface-card p-4 sm:p-6 shadow-4 border-round-xl w-full md:w-30rem">
        
        {/* Cabeçalho */}
        <div className="text-center mb-3">
          <span
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: 'var(--primary)' }}
          >
            Atendimento Digital Store
          </span>
          <h2 className="text-3xl font-bold text-900 mt-2 mb-2">
            Envie seu Feedback
          </h2>
          <p className="text-600 text-sm line-height-3 m-0">
            Sua opinião ajuda a melhorar cada vez mais a nossa loja.
          </p>
        </div>

        <Divider />

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="flex flex-column gap-4 mt-4">
          
          {/* Campo Nome */}
          <div className="flex flex-column gap-2">
            <label htmlFor="nome" className="font-semibold text-sm text-800">
              Nome completo
            </label>
            <IconField iconPosition="left">
              <InputIcon className="pi pi-user" />
              <InputText
                id="nome"
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Digite seu nome"
                className="w-full"
              />
            </IconField>
          </div>

          {/* Campo Email */}
          <div className="flex flex-column gap-2">
            <label htmlFor="email" className="font-semibold text-sm text-800">
              E-mail
            </label>
            <IconField iconPosition="left">
              <InputIcon className="pi pi-envelope" />
              <InputText
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seuemail@exemplo.com"
                className="w-full"
              />
            </IconField>
          </div>

          {/* Campo Comentário */}
          <div className="flex flex-column gap-2">
            <label htmlFor="comentario" className="font-semibold text-sm text-800">
              Comentário
            </label>
            <InputTextarea
              id="comentario"
              rows={5}
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              placeholder="Escreva sua opinião, dúvida ou sugestão..."
              className="w-full"
              autoResize
            />
          </div>

          {/* Botão de Enviar */}
          <Button
            type="submit"
            label="Enviar Feedback"
            icon="pi pi-send"
            iconPos="right"
            className="w-full py-3 font-bold mt-2"
            style={{ backgroundColor: 'var(--primary)', borderColor: 'var(--primary)' }}
          />
          
        </form>
      </div>
    </div>
  );
};

export default FeedbackForm;
