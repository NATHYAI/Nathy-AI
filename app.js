
// ======================================
// NATHY AI - SISTEMA PRINCIPAL
// ======================================

document.addEventListener("DOMContentLoaded", () => {
  const pages = document.querySelectorAll(".page");
  const navItems = document.querySelectorAll(".nav-item");
  const sidebar = document.getElementById("sidebar");
  const menuButton = document.getElementById("menuButton");

  // NAVEGAÇÃO ENTRE TELAS
  function showPage(name) {
    const target = document.getElementById(name);

    if (!target) return;

    pages.forEach(page => {
      page.classList.toggle("active", page.id === name);
    });

    navItems.forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.page === name
      );
    });

    sidebar?.classList.remove("open");
  }

  navItems.forEach(button => {
    button.addEventListener("click", () => {
      showPage(button.dataset.page);
    });
  });

  document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => {
      showPage(button.dataset.go);
    });
  });

  // MENU PARA CELULAR
  menuButton?.addEventListener("click", () => {
    sidebar?.classList.toggle("open");
  });

  // CHAT
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatMessages = document.getElementById("chatMessages");

  function addMessage(message, type) {
    const bubble = document.createElement("div");

    bubble.className = `bubble ${type}`;
    bubble.textContent = message;

    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  chatForm?.addEventListener("submit", event => {
    event.preventDefault();

    const message = chatInput.value.trim();

    if (!message) return;

    addMessage(message, "user");

    chatInput.value = "";
    chatInput.focus();

    addMessage(
      "Recebi sua mensagem! 💗 Minha conexão com a inteligência artificial ainda precisa ser configurada. Em breve poderei conversar com você de verdade!",
      "bot"
    );
  });

  // SERVICE WORKER
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("./service-worker.js")
        .catch(error => {
          console.log("Service Worker:", error);
        });
    });
  }

  console.log("NATHY AI carregada com sucesso! 💗");
});
