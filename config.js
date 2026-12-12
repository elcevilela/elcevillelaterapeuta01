/**
 * =========================================================================
 * CONFIGURAÇÃO DA LANDING PAGE — ELCE VILLELA (TRG)
 * =========================================================================
 */

const SITE_CONFIG = {
  therapist: {
    name: "Elce Villela",
    title: "Master Terapeuta",
    crp: "CITRG nº 02.459",
    photoUrl: "assets/elce-villela.jpg",
    method: "Terapia de Reprocessamento Generativo — TRG"
  },

  contact: {
    // WhatsApp: +55 33 9733-6847
    whatsappNumber: "553397336847",

    // Mensagem automática padrão
    whatsappMessage: "Olá, Elce. Conheci seu trabalho pelo site e me identifiquei com algumas das situações apresentadas. Gostaria de entender melhor como funciona o acompanhamento terapêutico.",

    instagramUrl: "https://www.instagram.com/elcevillelaterapeuta/",
    instagramHandle: "@elcevillelaterapeuta"
  },

  analytics: {
    metaPixelId: "SEU_PIXEL_ID",
    googleAnalyticsId: "G-XXXXXXXXXX",
    debugMode: true
  }
};

if (typeof window !== "undefined") {
  window.SITE_CONFIG = SITE_CONFIG;
}
