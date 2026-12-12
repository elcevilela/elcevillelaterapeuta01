# 🌿 Landing Page de Qualificação Terapêutica

Landing page profissional, elegante e de alta conversão, desenvolvida especialmente para **terapeutas e psicólogas(os) que realizam atendimento exclusivamente particular**.

O objetivo principal desta página é **qualificar e filtrar rigorosamente os visitantes** antes que tenham acesso ao WhatsApp, garantindo que apenas pessoas com real intenção de tratamento, momento propício e condições financeiras cheguem à conversa privada.

---

## ✨ Características Principais

1. **Design Premium & Acolhedor**:
   - Paleta de cores suave com tons de lilás aveludado (`#8E6DBF`), off-white e detalhes sofisticados;
   - Tipografia nobre (Playfair Display + Plus Jakarta Sans);
   - 100% responsiva (otimizada para smartphones de qualquer tamanho, tablets e desktops);
   - Efeitos visuais refinados, microinterações e transições fluidas.

2. **Transparência de Investimento (100% Particular)**:
   - Apresentação destacada do valor da sessão (`R$ [VALOR]`);
   - Aviso claro sobre a não aceitação de convênios médicos (com menção à emissão de recibo para reembolso);
   - Filtro inicial interativo direto na seção de investimento.

3. **Funil de Qualificação Interativo (1 Pergunta por Tela)**:
   - **Etapa 1**: Situação/queixa que mais incomoda + campo opcional para relato;
   - **Etapa 2**: Tempo de interferência na rotina;
   - **Etapa 3**: O que procura no momento (Intenção de tratamento);
   - **Etapa 4**: Disposição de investimento perante o valor informado;
   - **Etapa 5**: Prazo desejado para início (Imediato, 15 dias, próximo mês, etc.);
   - Barra de progresso dinâmica e validação por etapa.

4. **Sistema Inteligente de Triagem e Telas Finais**:
   - **Lead Altamente Qualificado** *(Respondeu que pode investir + Início imediato ou em 15 dias + Intenção firme de tratamento)*:
     - Recebe a mensagem: *"Pelo que você nos contou, seu momento parece compatível com a proposta do acompanhamento. Vamos conversar?"*
     - Botão em destaque: **FALAR PELO WHATSAPP** com mensagem pré-configurada e parâmetros UTM dinâmicos.
   - **Lead Não Qualificado / Outro Momento** *(Sem condições de investir ou apenas pesquisando informações)*:
     - **O botão do WhatsApp NÃO é exibido**;
     - Mensagem respeitosa e acolhedora convidando a acompanhar os conteúdos gratuitos no Instagram (`@seu.perfil`).

5. **Infraestrutura de Rastreamento & UTMs**:
   - Integração nativa com **Meta Pixel (Facebook Ads)** e **Google Analytics 4 (GA4)**;
   - Eventos personalizados:
     - `PageView`: visualização inicial;
     - `StartQualification`: início da triagem;
     - `QualifiedLead`: lead aprovado na qualificação;
     - `DisqualifiedLead`: lead fora do perfil;
     - `WhatsAppClick`: clique no botão do WhatsApp;
     - `InstagramClick`: clique no Instagram.
   - Captura e preservação automática de UTMs (`utm_source`, `utm_medium`, `utm_campaign`, etc.), repassadas no link do WhatsApp e nos eventos.

6. **Conformidade LGPD & Ética**:
   - Banner de cookies e privacidade LGPD com salvamento local;
   - Modal com Termos da Política de Privacidade;
   - Alerta ético de atendimento psicológico e aviso de emergência (CVV 188).

---

## 🛠️ Como Personalizar Seus Dados

Todas as informações da página estão centralizadas no arquivo **`config.js`**. Você não precisa editar o HTML para alterar preços ou contatos!

Abra o arquivo [`config.js`](config.js) e altere os campos:

```javascript
const SITE_CONFIG = {
  therapist: {
    name: "Dra. Seu Nome Aqui",
    title: "Psicóloga Clínica & Terapeuta Especialista em Reprocessamento Emocional",
    crp: "CRP 06/00000",
    photoUrl: "link_da_sua_foto_ou_caminho_local.jpg",
    shortBio: "Sua breve apresentação profissional aqui..."
  },

  pricing: {
    currencySymbol: "R$",
    amount: "320", // Altere para o seu valor (ex: "280", "350")
    sessionFrequency: "por sessão individual (50 minutos)",
  },

  contact: {
    // Digite apenas números: DDI (55) + DDD + Telefone
    whatsappNumber: "5511999999999", 
    whatsappQualifiedMessage: "Olá! Vim pela avaliação do site. Preenchi o formulário, conheci o investimento e gostaria de conversar sobre o acompanhamento.",
    
    instagramUrl: "https://instagram.com/seu.perfil",
    instagramHandle: "@seu.perfil"
  },

  analytics: {
    metaPixelId: "SEU_PIXEL_ID", // Insira seu ID do Pixel ou deixe vazio ""
    googleAnalyticsId: "G-XXXXXXXXXX", // Insira seu ID do GA4 ou deixe vazio ""
    debugMode: true // Deixe false em produção
  }
};
```

---

## 📁 Estrutura dos Arquivos

```
terapeuta-landing-page/
├── index.html        # Estrutura HTML5 semântica e acessível
├── config.js         # Configurações centralizadas (WhatsApp, Preço, Pixel, etc.)
├── styles.css        # Folha de estilos completa com design system premium
├── script.js         # Lógica do funil, pontuação de leads, UTMs e eventos analíticos
└── README.md         # Documentação e manual de uso
```

---

## 🚀 Como Testar e Publicar

### 1. Testando Localmente
Basta dar um duplo clique no arquivo `index.html` ou abri-lo em qualquer navegador (Chrome, Safari, Edge, Firefox).

Abra o **Console do Desenvolvedor (F12)** para visualizar os eventos sendo disparados em tempo real (modo debug ativo).

### 2. Testando com Parâmetros de Tráfego Pago (UTM)
Abra a URL simulando um anúncio:
`index.html?utm_source=facebook&utm_medium=cpc&utm_campaign=terapia_mar26`

Ao concluir o formulário como lead qualificado, o link do WhatsApp incluirá automaticamente a origem da campanha.

### 3. Publicação em Hospedagem
Como o projeto foi desenvolvido em **HTML5, CSS3 e JavaScript puro** (sem depender de servidores pesados ou compilação), você pode hospedar em qualquer plataforma:
- **Gratuitas / Rápidas**: Vercel, Netlify, GitHub Pages, Cloudflare Pages;
- **Hospedagens Tradicionais**: Hostinger, Locaweb, cPanel (basta enviar a pasta por FTP).

---

## 🔒 Segurança e Privacidade (LGPD)
- Nenhum dado clínico sensível é salvo em bancos externos sem autorização;
- Toda a triagem roda de forma instantânea e privada no navegador do usuário.
