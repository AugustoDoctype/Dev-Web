# ♻️ E-Ciclo

**Tecnologia e sustentabilidade para o descarte responsável de resíduos eletrônicos.**

O E-Ciclo é uma plataforma web desenvolvida com o objetivo de facilitar a doação e o descarte adequado de equipamentos eletrônicos, incentivando a sustentabilidade e a economia circular.

O sistema conecta doadores e pontos de coleta, permitindo o registro, o acompanhamento e o gerenciamento de doações por meio de uma interface web.

## 🌐 Acesse o projeto

https://eciclo.up.railway.app

## 📋 Funcionalidades

### Área do doador

- Cadastro e autenticação de usuários.
- Registro de doações de equipamentos eletrônicos.
- Envio opcional de imagens dos equipamentos.
- Consulta de pontos de coleta em um mapa interativo.
- Escolha entre entrega em ponto de coleta e solicitação de coleta domiciliar.
- Acompanhamento de doações por código exclusivo.
- Histórico de doações.
- Gerenciamento de perfil e endereços cadastrados.

### Painel administrativo

- Autenticação administrativa.
- Dashboard com indicadores de doações.
- Gerenciamento de equipamentos cadastrados.
- Consulta e atualização do status das doações.
- Registro da destinação final dos equipamentos.
- Cadastro, edição e gerenciamento de pontos de coleta.
- Seleção geográfica da localização dos pontos de coleta.

## 🛠️ Tecnologias utilizadas

### Frontend

- React
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Leaflet e React Leaflet

### Backend

- Node.js
- Express.js
- Prisma ORM
- SQLite
- JWT
- bcryptjs
- Zod
- Multer
- Swagger

### Infraestrutura e qualidade

- Docker
- Docker Compose
- GitHub Actions
- Railway
- ESLint
- Vitest
- Supertest

## 📁 Estrutura do projeto

O projeto utiliza uma arquitetura monorepo, mantendo o frontend e o backend no mesmo repositório.

```text
Dev-Web/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   └── styles/
│   └── Dockerfile
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── config/
│   │   ├── lib/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── scripts/
│   │   └── tests/
│   ├── uploads/
│   └── Dockerfile
├── .github/workflows/
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## 🚀 Executando localmente

### Pré-requisitos

- Git
- Docker
- Docker Compose V2

### 1. Clone o repositório

```bash
git clone https://github.com/AugustoDoctype/Dev-Web.git
cd Dev-Web
```

### 2. Configure as variáveis de ambiente

Crie o arquivo `backend/.env` utilizando o arquivo `backend/.env.example` como referência.

Configure uma chave JWT própria antes de iniciar a aplicação.

### 3. Inicie os containers

```bash
docker compose up --build
```

As dependências serão instaladas e as migrations do banco de dados serão aplicadas durante a inicialização do backend.

### 4. Acesse os serviços

| Serviço | Endereço |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:3001 |
| Documentação da API | http://localhost:3001/api-docs |

Para encerrar os containers:

```bash
docker compose down
```

## 🗄️ Banco de dados

O sistema utiliza SQLite com Prisma ORM para armazenamento e gerenciamento dos dados.

As principais entidades são:

- Administradores.
- Doadores.
- Contas de doadores.
- Endereços.
- Equipamentos.
- Pontos de coleta.

As alterações na estrutura do banco são controladas por migrations versionadas.

## 🔒 Segurança

O sistema possui mecanismos de segurança como:

- Autenticação baseada em JWT.
- Hash de senhas com bcrypt.
- Proteção de rotas administrativas.
- Validação de dados com Zod.
- Limitação de requisições em operações específicas.
- Separação entre informações públicas e privadas.

## ⚙️ Integração contínua

O projeto utiliza GitHub Actions para automatizar verificações de qualidade e reduzir problemas de integração entre diferentes ambientes de desenvolvimento.

### Frontend

- Instalação de dependências.
- Verificação de código com ESLint.
- Validação do build da aplicação.

### Backend

- Validação do schema Prisma.
- Geração do Prisma Client.
- Aplicação e verificação das migrations.
- Execução de testes automatizados com Vitest e Supertest.

## ☁️ Deploy

A aplicação é hospedada no Railway utilizando Docker.

O ambiente de produção integra o frontend compilado e a API Express em um único serviço, com suporte à persistência do banco de dados e das imagens enviadas.

## 🤝 Contribuição

O desenvolvimento é realizado de forma colaborativa, utilizando Git e GitHub para controle de versão.

O projeto segue o padrão de commits semânticos:

- `feat`: novas funcionalidades.
- `fix`: correções de erros.
- `docs`: documentação.
- `refactor`: refatoração de código.
- `style`: ajustes visuais.
- `test`: testes.
- `chore`: manutenção e configurações.

## 📌 Status do projeto

🟢 Aplicação disponível online e em evolução contínua.

## 🎓 Contexto acadêmico

Projeto acadêmico desenvolvido por estudantes de Ciência da Computação, aplicando conhecimentos de desenvolvimento web, banco de dados, engenharia de software e sustentabilidade.

---

**E-Ciclo — Tecnologia que renova a natureza.**