-- script de criação do banco
CREATE DATABASE IF NOT EXISTS gestao_vendas;
USE gestao_vendas;

DROP TABLE IF EXISTS vendas;
DROP TABLE IF EXISTS usuarios;

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  senha_hash VARCHAR(255) NOT NULL,
  papel ENUM('vendedor', 'admin') NOT NULL DEFAULT 'vendedor'
);

CREATE TABLE vendas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cliente VARCHAR(100) NOT NULL,
  valor DECIMAL(10, 2) NOT NULL,
  data DATE NOT NULL,
  vendedor_id INT NOT NULL,
  FOREIGN KEY (vendedor_id) REFERENCES usuarios(id)
);
