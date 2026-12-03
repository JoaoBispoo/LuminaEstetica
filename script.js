/* Guarda a referência ao botão que abre e fecha a navegação em telas pequenas. */
const menuToggle = document.querySelector(".menu-toggle");
/* Guarda a referência ao painel de links para sincronizar sua visibilidade e acessibilidade. */
const siteNav = document.querySelector(".site-nav");
/* Guarda a referência ao formulário que encaminha as informações para o WhatsApp. */
const contactForm = document.querySelector("#contact-form");
/* Guarda o elemento do ano para manter automaticamente o rodapé atualizado. */
const currentYear = document.querySelector("#current-year");
/* Define o número de WhatsApp usado nos links deste exemplo; substitua pelo número oficial da clínica. */
const whatsappNumber = "5511998765432";

/* Abre ou fecha o menu móvel e mantém o estado visual, acessível e de rolagem em sincronia. */
function toggleMobileMenu(shouldOpen) {
  /* Interrompe a função com segurança se os elementos esperados não estiverem nesta página. */
  if (!menuToggle || !siteNav) return;

  /* Define o estado pelo argumento recebido e atualiza as classes que controlam o painel. */
  const menuIsOpen = shouldOpen;
  siteNav.classList.toggle("is-open", menuIsOpen);
  document.body.classList.toggle("menu-open", menuIsOpen);

  /* Informa a leitores de tela e ao navegador se o botão revela um menu expandido. */
  menuToggle.setAttribute("aria-expanded", String(menuIsOpen));
  menuToggle.setAttribute("aria-label", menuIsOpen ? "Fechar menu" : "Abrir menu");
}

/* Trata o clique do botão e alterna o painel entre aberto e fechado. */
if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    /* Lê o estado atual para pedir à função principal a ação inversa. */
    const menuIsCurrentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
    toggleMobileMenu(!menuIsCurrentlyOpen);
  });
}

/* Fecha o painel assim que a pessoa seleciona um destino, permitindo ver a seção escolhida. */
if (siteNav) {
  siteNav.querySelectorAll("a").forEach((navigationLink) => {
    /* Cada clique em um link da navegação recolhe o menu móvel aberto. */
    navigationLink.addEventListener("click", () => toggleMobileMenu(false));
  });
}

/* Fecha o painel ao pressionar Escape, um padrão esperado por usuários de teclado. */
document.addEventListener("keydown", (keyboardEvent) => {
  /* Confere se a tecla pressionada foi Escape e se o painel está aberto antes de fechar. */
  const menuIsOpen = menuToggle?.getAttribute("aria-expanded") === "true";
  if (keyboardEvent.key === "Escape" && menuIsOpen) {
    toggleMobileMenu(false);
    menuToggle.focus();
  }
});

/* Fecha o menu se a tela passar ao tamanho de desktop enquanto ele estiver aberto. */
window.addEventListener("resize", () => {
  /* A consulta só fecha o painel acima do ponto em que o layout móvel deixa de ser usado. */
  if (window.innerWidth > 720) toggleMobileMenu(false);
});

/* Lê o formulário, organiza os dados e abre o WhatsApp com uma mensagem pronta para envio. */
if (contactForm) {
  contactForm.addEventListener("submit", (submitEvent) => {
    /* Impede o recarregamento da página porque o destino da mensagem é uma nova conversa. */
    submitEvent.preventDefault();

    /* Cria uma coleção simples com os campos do formulário para leitura pelo nome do campo. */
    const formData = new FormData(contactForm);
    /* Obtém e limpa o nome antes de inseri-lo na mensagem de contato. */
    const visitorName = String(formData.get("nome") || "").trim();
    /* Obtém e limpa o e-mail para facilitar uma resposta posterior. */
    const visitorEmail = String(formData.get("email") || "").trim();
    /* Obtém e limpa o telefone informado pela pessoa. */
    const visitorPhone = String(formData.get("telefone") || "").trim();
    /* Obtém e limpa a mensagem para evitar espaços desnecessários no texto enviado. */
    const visitorMessage = String(formData.get("mensagem") || "").trim();

    /* Monta uma mensagem de WhatsApp legível, com uma informação por linha. */
    const whatsappMessage = [
      "Olá, Lumina Estética! Gostaria de conversar sobre um atendimento.",
      "",
      `Nome: ${visitorName}`,
      `E-mail: ${visitorEmail}`,
      `Telefone: ${visitorPhone}`,
      "",
      `Mensagem: ${visitorMessage}`
    ].join("\n");

    /* Codifica a mensagem e constrói o link oficial wa.me com o telefone configurado acima. */
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    /* Abre o WhatsApp em outra aba; a pessoa ainda revisa e envia a mensagem no próprio app. */
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

/* Atualiza o ano do rodapé para que a informação continue correta em anos futuros. */
if (currentYear) {
  /* Converte o ano atual em texto e o escreve no ponto reservado do HTML. */
  currentYear.textContent = String(new Date().getFullYear());
}
