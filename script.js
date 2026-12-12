/**
 * =========================================================================
 * SCRIPT DA LANDING PAGE — ELCE VILLELA (TRG)
 * =========================================================================
 * - Captura e preserva parâmetros de campanha (UTMs).
 * - Constrói os links dinâmicos para WhatsApp com a mensagem personalizada.
 * - Dispara eventos analíticos (PageView, WhatsAppClick).
 * - Gerencia o comportamento dos checkboxes interativos e modal de privacidade.
 */

(function () {
  'use strict';

  const state = {
    utms: {}
  };

  // =========================================================================
  // 1. INICIALIZAÇÃO
  // =========================================================================

  function init() {
    captureUtms();
    setupAnalytics();
    setupWhatsAppLinks();
    setupChecklistInteractivity();
    setupTestimonialVideos();
    setupPrivacyModal();

    // Evento inicial
    trackEvent('PageView', {
      page_title: document.title,
      page_location: window.location.href,
      ...state.utms
    });
  }

  // =========================================================================
  // 2. CAPTURA DE UTMS
  // =========================================================================

  function captureUtms() {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'src', 'sck'];

      utmKeys.forEach(key => {
        const val = urlParams.get(key);
        if (val) {
          state.utms[key] = val;
          sessionStorage.setItem(`elce_${key}`, val);
        } else {
          const cached = sessionStorage.getItem(`elce_${key}`);
          if (cached) state.utms[key] = cached;
        }
      });

      if (window.SITE_CONFIG && window.SITE_CONFIG.analytics && window.SITE_CONFIG.analytics.debugMode) {
        console.log('[Analytics] UTMs capturadas:', state.utms);
      }
    } catch (e) {
      console.warn('Erro ao processar UTMs:', e);
    }
  }

  // =========================================================================
  // 3. ANALYTICS (META PIXEL & GA4)
  // =========================================================================

  function setupAnalytics() {
    const config = window.SITE_CONFIG ? window.SITE_CONFIG.analytics : {};

    // Meta Pixel
    if (config.metaPixelId && config.metaPixelId !== 'SEU_PIXEL_ID' && config.metaPixelId !== '') {
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window, document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');

      fbq('init', config.metaPixelId);
    }

    // Google Analytics 4
    if (config.googleAnalyticsId && config.googleAnalyticsId !== 'G-XXXXXXXXXX' && config.googleAnalyticsId !== '') {
      const gaScript = document.createElement('script');
      gaScript.async = true;
      gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${config.googleAnalyticsId}`;
      document.head.appendChild(gaScript);

      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      window.gtag = gtag;
      gtag('js', new Date());
      gtag('config', config.googleAnalyticsId);
    }
  }

  function trackEvent(eventName, params = {}) {
    const payload = { ...params, ...state.utms, timestamp: new Date().toISOString() };
    const debug = window.SITE_CONFIG && window.SITE_CONFIG.analytics && window.SITE_CONFIG.analytics.debugMode;

    if (debug) {
      console.log(`[Event Tracked] ${eventName}:`, payload);
    }

    // Meta Pixel
    if (typeof window.fbq === 'function') {
      if (eventName === 'PageView') {
        window.fbq('track', 'PageView');
      } else if (eventName === 'WhatsAppClick') {
        window.fbq('track', 'Contact', payload);
        window.fbq('trackCustom', 'WhatsAppClick', payload);
      } else {
        window.fbq('trackCustom', eventName, payload);
      }
    }

    // Google Analytics 4
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, payload);
    }

    // DataLayer
    if (window.dataLayer) {
      window.dataLayer.push({ event: eventName, ...payload });
    }
  }

  // =========================================================================
  // 4. CONFIGURAÇÃO DOS LINKS DE WHATSAPP
  // =========================================================================

  function setupWhatsAppLinks() {
    const contact = (window.SITE_CONFIG && window.SITE_CONFIG.contact) || {};
    const baseNumber = contact.whatsappNumber || "553397336847";
    let baseMessage = contact.whatsappMessage || "Olá, Elce. Conheci seu trabalho pelo site e me identifiquei com algumas das situações apresentadas. Gostaria de entender melhor como funciona o acompanhamento terapêutico.";

    // Anexa informações de origem se presentes
    if (state.utms.utm_source) {
      baseMessage += ` (Origem: ${state.utms.utm_source}`;
      if (state.utms.utm_campaign) baseMessage += ` / Campanha: ${state.utms.utm_campaign}`;
      baseMessage += `)`;
    }

    const whatsappUrl = `https://wa.me/${baseNumber}?text=${encodeURIComponent(baseMessage)}`;

    // Aplica a todos os botões de WhatsApp
    document.querySelectorAll('.js-whatsapp-btn').forEach(btn => {
      btn.href = whatsappUrl;
      btn.target = "_blank";
      btn.rel = "noopener noreferrer";

      btn.addEventListener('click', function () {
        trackEvent('WhatsAppClick', {
          button_id: btn.id || 'whatsapp_button',
          phone_number: baseNumber
        });
      });
    });
  }

  // =========================================================================
  // 5. INTERATIVIDADE DOS CHECKBOXES DA SEÇÃO 2
  // =========================================================================

  function setupChecklistInteractivity() {
    const items = document.querySelectorAll('.interactive-checklist .check-item');
    const feedbackBox = document.getElementById('checklist-feedback');
    const feedbackCounter = document.getElementById('feedback-counter');
    const feedbackText = document.getElementById('feedback-text');
    const reflectionBox = document.querySelector('.reflection-box');

    function updateSelection() {
      const selectedItems = document.querySelectorAll('.interactive-checklist .check-item.selected');
      const count = selectedItems.length;

      if (feedbackBox) {
        if (count > 0) {
          feedbackBox.style.display = 'flex';
          if (feedbackCounter) {
            feedbackCounter.textContent = `${count} de ${items.length} situações identificadas`;
          }
          if (feedbackText) {
            if (count === 1) {
              feedbackText.textContent = "Reconhecer esse padrão é o primeiro passo para não precisar carregar tudo sozinho(a).";
            } else if (count <= 3) {
              feedbackText.textContent = "Esses padrões costumam se alimentar mutuamente, gerando sobrecarga interna mesmo quando tudo parece bem por fora.";
            } else {
              feedbackText.textContent = "Identificar múltiplos padrões mostra que seu cansaço não é fraqueza, mas reflexo de respostas emocionais sobrecarregadas.";
            }
          }
          if (reflectionBox) {
            reflectionBox.classList.add('highlighted');
          }
        } else {
          feedbackBox.style.display = 'none';
          if (reflectionBox) {
            reflectionBox.classList.remove('highlighted');
          }
        }
      }
    }

    items.forEach(item => {
      // Clique / Toque direto no card
      item.addEventListener('click', function () {
        const isSelected = item.classList.toggle('selected');
        item.setAttribute('aria-checked', isSelected ? 'true' : 'false');
        updateSelection();

        if (isSelected) {
          trackEvent('IdentificationSelected', {
            situation: item.getAttribute('data-text')
          });
        }
      });

      // Suporte a teclado (Enter ou Espaço)
      item.addEventListener('keydown', function (e) {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          item.click();
        }
      });
    });
  }

  // =========================================================================
  // 6. VÍDEOS DE RELATOS (PAUSA AUTOMÁTICA ENTRE VÍDEOS)
  // =========================================================================

  function setupTestimonialVideos() {
    const videos = document.querySelectorAll('.testimonial-video');
    if (!videos.length) return;

    videos.forEach(video => {
      video.addEventListener('play', () => {
        videos.forEach(other => {
          if (other !== video && !other.paused) {
            other.pause();
          }
        });
      });
    });
  }

  // =========================================================================
  // 7. MODAL DE PRIVACIDADE
  // =========================================================================

  function setupPrivacyModal() {
    const modal = document.getElementById('privacy-modal');
    const openTriggers = document.querySelectorAll('.trigger-open-privacy');
    const closeTriggers = document.querySelectorAll('.trigger-close-privacy');

    openTriggers.forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        if (modal) modal.classList.add('open');
      });
    });

    closeTriggers.forEach(btn => {
      btn.addEventListener('click', () => {
        if (modal) modal.classList.remove('open');
      });
    });

    if (modal) {
      modal.addEventListener('click', e => {
        if (e.target === modal) {
          modal.classList.remove('open');
        }
      });
    }

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
        modal.classList.remove('open');
      }
    });
  }

  // Inicializa quando o DOM estiver pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
