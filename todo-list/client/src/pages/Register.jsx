import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import AuthLayout from "../components/AuthLayout";

export default function Register()
{
    //HOOKS: "Variaveis" e funcoes autorizadas para modifica-las
        //Hooks de input
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

        //Hooks de feedback
    const [error, setError] = useState("");
    const [success, setSucess] = useState("");

        //Hook de navegaçãp
    const navigate = useNavigate();

    //Função para travar o comportamento do envio do form
    const handleFormRegister = async (e) =>
    {
        e.preventDefault();
        setSucess("");
        setError("");

        //Faz um post com os dados do formuláio. 
            //Sucesso: Envia uma mensagem que o usuário foi cadastrado e redireciona (com 3 segundos de delay)
            //Erro:  Envia uma mensagem que houve erro - (*teste - Log do erro)
        try
        {
            const response = await axios.post("http://127.0.0.1:8000/auth/signup", 
                {
                    name: name,
                    email: email,
                    password: password,
                });
                
                setSucess("Usuário cadastrado com sucesso! Redirecionando para a página de login...");

                setTimeout
                (
                    ()=> {navigate("/login")}, 3000
                );

        }
        catch(err)
        {
            setError("Erro ao cadastrar usuário. Por favor, tente novamente.");
            console.error("Erro ao cadastrar usuário:", err);
        }
    };

    return (
        <AuthLayout title="REGISTRE-SE" subtitle="AGORA" error={error} success={success}>
            <form onSubmit={handleFormRegister} className="register-form">
                <label>
                    Nome:
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                </label>

                <label>
                    Email:
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </label>

                <label>
                    Senha:
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </label>

                <button type="submit" className="btn-submit">VAI</button>

                <p className="register-question">
                    Já possui uma conta? <span onClick={() => navigate("/login") } className="login-link">Login aqui</span>
                </p>
            </form>
        </AuthLayout>
    );
}