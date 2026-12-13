/**
 * Brilho Car - Estética Automotiva
 * Script estático otimizado (Vanilla JS, sem dependências externas)
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '5511970300901';
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const yearSpan = document.getElementById('currentYear');

  // Atualiza ano automaticamente no rodapé
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Controle acessível do menu mobile
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isExpanded));
      navMenu.classList.toggle('is-open');
    });

    // Fecha o menu ao clicar em qualquer link
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('is-open');
      });
    });
  }

  // Garante redirecionamento limpo para a API oficial do WhatsApp em qualquer link de telefone
  document.querySelectorAll('a[href*="wa.me"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || !href.includes(WHATSAPP_NUMBER)) {
        event.preventDefault();
        window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank', 'noopener,noreferrer');
      }
    });
  });
});
