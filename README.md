# Aurelius Seguros - Frontend

Bem-vindo ao repositório do site **Aurelius Seguros**. Este é um projeto moderno desenvolvido com React e Vite, focado em oferecer uma experiência premium para clientes de seguros e um painel administrativo robusto para a gestão de operações.
---
Site: https://aureliuseguros.com.br/

## 🚀 Tecnologias Utilizadas

O projeto utiliza as seguintes tecnologias e bibliotecas:

- **Core**: [React](https://reactjs.org/) (v18+)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Backend/Auth**: [Firebase](https://firebase.google.com/)
- **Roteamento**: [React Router](https://reactrouter.com/) (v7)
- **UI & Estilização**:
  - CSS Moderno
  - [React Icons](https://react-icons.github.io/react-icons/)
  - [Swiper](https://swiperjs.com/) (Carrosséis)
- **Editor de Texto**: [Tiptap](https://tiptap.dev/)
- **Outros**:
  - [Google Maps API](https://developers.google.com/maps)
  - [Google reCAPTCHA](https://www.google.com/recaptcha/)
  - [React Helmet Async](https://github.com/staylor/react-helmet-async) (SEO)

---

## ✨ Funcionalidades

### 🌐 Site Institucional
- **Home**: Apresentação visual premium com carrosséis e destaques.
- **Seguros & Consórcios**: Páginas detalhadas sobre os produtos oferecidos.
- **Quem Somos**: Informações sobre a Aurelius Seguros.
- **Blog & FAQ**: Seções informativas para suporte ao cliente.
- **Trabalhe Conosco**: Canal de captação de talentos.
- **Localização**: Integração com Google Maps para visualização das unidades.

### 🔐 Painel Administrativo
- **Gestão de Clientes & Fornecedores**: Controle completo de cadastros.
- **Gestão de Pedidos & Orçamentos**: Fluxo de vendas e cotações.
- **Gestão de Disputas**: Mediação entre partes interessadas.
- **Blog & Configurações**: Gerenciamento de conteúdo dinâmico e variáveis do sistema.
- **Níveis de Acesso**: Proteção de rotas para Admins e Super Admins.

---

## 🛠️ Instalação e Execução

Para rodar o projeto localmente, siga os passos abaixo:

### 1. Clonar o Repositório
```bash
git clone {url_do_repositorio}
cd AureliusSite
```

### 2. Instalar Dependências
```bash
npm install
```

### 3. Configurar Variáveis de Ambiente
Crie um arquivo `.env` na raiz do projeto baseado no `.env_exemple`:
```env
VITE_API_URL=http://localhost:3000

# Firebase
VITE_FIREBASE_API_KEY=sua_chave
VITE_FIREBASE_AUTHDOMAIN=seu_dominio
VITE_FIREBASE_PROJECTID=seu_id
...
```

### 4. Iniciar o Servidor de Desenvolvimento
```bash
npm run dev
```
O projeto estará disponível em `http://localhost:5173`.

---

## 📁 Estrutura de Pastas

```text
src/
├── assets/         # Imagens, ícones e arquivos estáticos
├── components/     # Componentes reutilizáveis (UI)
├── context/        # Contextos globais (Auth, State)
├── hooks/          # Hooks personalizados
├── pages/          # Páginas do roteamento (Admin, Site)
├── routers/        # Configuração das rotas do React Router
├── App.jsx         # Componente principal
└── main.jsx        # Ponto de entrada da aplicação
```

---

## 📝 Scripts Disponíveis

- `npm run dev`: Inicia o servidor de desenvolvimento.
- `npm run build`: Gera a versão de produção na pasta `dist/`.
- `npm run lint`: Executa a verificação ortográfica e de estilo do código.
- `npm run preview`: Visualiza o build de produção localmente.

---

Este projeto foi construído para ser escalável, focado em performance e SEO.

