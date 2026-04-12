import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// O mesmo CSS base, pois o layout é igual
import "./Auth.css";

export default function Login()
{
//HOOKS: "Variaveis" e funcoes autorizadas para modifica-las
    //Hooks de input
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

    //Hooks de feedback
  const [error, setError] = useState("");

    //Hook de navegaçãp
  const navigate = useNavigate();

  const handleLogin = async (e) =>
    {
        e.preventDefault();
        setError("");

        try
        {
        const response = await axios.post("http://127.0.0.1:8000/auth/login", {
            email: email,
            password: password,
        });
        // Testado no swagger do back
            // 1. O SUCESSO: O servidor respondeu e manda o token.
                // Daí preciso salvar o token no LocalStorage (acces_token)
            localStorage.setItem("token", response.data.access_token);
        
            // 2. A NAVEGAÇÃO: Joga o usuário para a área "restrita"

            navigate("/tasks");
            
            //console.log("Autenticado com sucesso!", response.data);

        }
        catch (err)
        {
        console.error("Erro no login:", err);

        // Mensagem genérica por segurança
        setError("Credenciais inválidas. Tente novamente.");
        }
  };

  return (
    <div className="register-container">
      <h1>AUTENTICAR</h1>
      <h2>ACESSE O SISTEMA</h2>

      {error && <p className="msg-error">{error}</p>}
      
      <form onSubmit={handleLogin} className="register-form">
        <label>
          Email:
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required
          />
        </label>

        <label>
          Senha:
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required
          />
        </label>

        <button type="submit" className="btn-submit">
          ENTRAR
        </button>

        <p className="register-question">
          Primeiro acesso? <span onClick={() => navigate("/register")} className="login-link">Crie uma conta</span>
        </p>
      </form>
    </div>
  );
}