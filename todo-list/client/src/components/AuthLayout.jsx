import "./Auth.css";

export default function AuthLayout({ title, subtitle, error, success, children })
{
    return (
        <main className="register-container">
            <h1>{title}</h1>
            {subtitle && <h2>{subtitle}</h2>}

            {success && <p className="msg-success">{success}</p>}
            {error && <p className="msg-error">{error}</p>}
            
            {/* Pra inject dos inputs de Login ou Registro */}
            {children}
        </main>
    );
}