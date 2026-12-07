import { useRef, useState } from 'react';
import '../styles/Login.css';
import { Link } from 'react-router-dom';
import { InputText} from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Checkbox } from 'primereact/checkbox';
import { Divider } from 'primereact/divider';
import { Toast } from 'primereact/toast';
 
const Login = () => {

    const [email, setEmail ] = useState('');
    const [senha, setSenha] = useState('');
    const [lembrar, serLembrar] = useState(false);

    const toast = useRef(null);

    const handleLogin = (e) => {
        e.preventDefault();

        if(!email.trim() || !senha.trim()){
            toast.current.show({
                severity: 'warn',
                summary: 'Atenção',
                detail: 'Preencha seu e-mail ou senha para entrar no sistema.',
                life: 3600,
            });
            return;
        }

        toast.current.show({
            severity: 'success',
            summary: 'Login realizado',
            detail: `Bem-vindo(a) de volta, ${email}`,
            life: 4000,
        });
    }

    return (
        <div className='login-container flex justify-content-center align-items-center py-6 px-3'>
            < Toast ref={toast} />

            <div className='login-card surface-card p-4 sm:p-6 shadow-4 border-round-xl w-full md:w-28rem'>
                {/* cabeçalho */}
                <div className='text-center mb-4'>
                    <h2 className='text-3x1 font-bold text-900 m-0 mb-2'>
                        Acesse sua conta
                    </h2>
                    <p className='text-600 text-sm m-0'>
                        Novo cliente ? Então registre-se{' '}
                        <Link
                            to="/em-construcao"
                            className="font-semibold underline"
                            style={{color: 'var(--primary, #c92071'}}
                        >
                        aqui
                        </Link>
                        .
                    </p>
                </div>

                {/* Formulário */}
                <form onSubmit={handleLogin} className='flex flex-column gap-4'>
                    {/* campo email */}
                    <div className='flex flex-column gap-2'>
                        <label htmlFor='login-email' className='font-semibold text-sm text-800'>
                            Login *
                        </label>
                        <InputText 
                            id='login-email'
                            type='email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder='Insira o seu Login ou email'
                            className='w-full'
                        />
                    </div>

                    {/* Campo Senha com opção de mostrar a senha */}
                    <div className='flex flex-column gap-2'>
                        <label htmlFor='login-senha' className='font-semibold text-sm text-800'>
                            Senha * 
                        </label>
                        <Password
                            inputId='login-senha'
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            placeholder='Insira sua senha'
                            toggleMask
                            feedback={false}
                            className='login-password'
                        />
                    </div>

                    {/* Esquecer da senha */}
                    <div className='flex justify-content-between align-items-center text-sm'>
                        <div className='flex align-items-center gap-2'>
                            <Checkbox 
                                inputId='lembrar'
                                checked={lembrar}
                                onChange={(e) => serLembrar(e.checked)}
                            />
                            <label htmlFor='lembrar' className='text-700 cursor-pointer'>
                                Lembrar de mim
                            </label>                            
                        </div>

                        <Link
                            to="/em-construcao"
                            className='text-700 undeline hover:text-900'
                        >
                           Esqueci minha senha                             
                        </Link>
                    </div>

                    {/* Botão entrar */}
                    <Button 
                        type='submit'
                        label='Acessar sua Conta'
                        icon="pi pi-sing-in"
                        iconPos='right'
                        className='w-full py-3 font-bold'
                        style={{backgroundColor: 'var(--primary, #c92071)', borderColor: 'var(--primary, #c92071)'}}
                    />
                </form>

                <Divider align='center' className='my-4'>
                    <span className='text-xs text-500 uppercase'>Ou faça login com</span>
                </Divider>

                {/* botões socias opcionais */}
                <div className='flex justify-content-center gap-3'>
                    <Button 
                        type='button'
                        icon="pi pi-google"
                        rounded
                        outlined
                        aria-label='Login com Google'
                    />

                    <Button 
                        type='button'
                        icon="pi pi-facebook"
                        rounded
                        outlined
                        aria-label='Login com Facebook'
                    />
                </div>
            </div>
        </div>
    );
};
 
export default Login;