-- Crie um banco no PgAdmin com o nome senai_testes_rec;
-- e rode os scripts abaixo

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL
);

--  (Relacionamento 1:N com Usuários)
CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    status VARCHAR(20) DEFAULT 'pendente',
    user_id INT NOT NULL,
    CONSTRAINT fk_user
      FOREIGN KEY(user_id) 
	  REFERENCES users(id)
	  ON DELETE CASCADE
);

INSERT INTO users (name, email) VALUES ('Aluno Testador', 'aluno@senai.br');
INSERT INTO tasks (title, description, status, user_id) VALUES ('Configurar Playwright', 'Instalar e configurar testes E2E', 'concluido', 1);
INSERT INTO tasks (title, description, status, user_id) VALUES ('Criar testes Jest', 'Testar os services do backend', 'pendente', 1);