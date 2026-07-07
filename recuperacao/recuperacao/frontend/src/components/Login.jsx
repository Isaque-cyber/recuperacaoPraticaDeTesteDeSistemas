import React, { useState } from 'react';

function Login({ onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleAuth = (e) => {
        e.preventDefault();

        // ATENÇÃO: Simulação de Login no Frontend para testes E2E.
        // Credenciais esperadas: email 'aluno@senai.br' e senha 'senha123'
        if (email === 'aluno@senai.br' && password === 'senha123') {
            onLogin({ id: 1, name: 'Aluno Testador', email });
        } else {
            setError('Credenciais inválidas. Tente novamente.');
        }
    };

    return (
        <div className="login-wrapper">
            <h1>Bem-vindo de volta</h1>
            <p className="subtitle">Insira suas credenciais para acessar o sistema SENAI</p>

            {error && <div className="alert alert-error" data-testid="login-error">{error}</div>}

            <form onSubmit={handleAuth} data-testid="login-form">
                <div className="form-group">
                    <label>E-mail</label>
                    <input
                        type="email"
                        placeholder="aluno@senai.br"
                        data-testid="input-email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Senha</label>
                    <input
                        type="password"
                        placeholder="••••••••"
                        data-testid="input-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" data-testid="btn-login">Entrar no Sistema</button>
            </form>
        </div>
    );
}

export default Login;