// script.js
document.addEventListener("DOMContentLoaded", () => {
  // Navegação para links
  const homeLink = document.querySelector('nav a[href="#home"]');
  const produtosLink = document.querySelector('nav a[href="#produtos"]');
  const contatoLink = document.querySelector('nav a[href="#contato"]');

  // Home - atualizar página
  if (homeLink) {
    homeLink.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.reload();
    });
  }

  // Produtos - centralizar na seção
  if (produtosLink) {
    produtosLink.addEventListener('click', (e) => {
      e.preventDefault();
      const produtosSection = document.getElementById('produtos');
      if (produtosSection) {
        produtosSection.scrollIntoView({ 
          behavior: 'smooth',
          block: 'center'
        });
      }
    });
  }

  // Contato - centralizar na seção
  if (contatoLink) {
    contatoLink.addEventListener('click', (e) => {
      e.preventDefault();
      const contatoSection = document.getElementById('contato');
      if (contatoSection) {
        contatoSection.scrollIntoView({ 
          behavior: 'smooth',
          block: 'center'
        });
      }
    });
  }

  // Formulário WhatsApp
  const form = document.getElementById("form-contato");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = document.getElementById("nome").value;
      const cpfcnpj = document.getElementById("cpfcnpj").value;
      const endereco = document.getElementById("endereco").value;
      const quantidade = document.getElementById("quantidade").value;
      const descricao = document.getElementById("descricao").value;

      const msg = `*Novo Pedido via Site TonerPro*\n\n*Nome/Razão:* ${nome}\n*CPF/CNPJ:* ${cpfcnpj}\n*Endereço:* ${endereco}\n*Qtd. Toners/Cartuchos:* ${quantidade}\n*Descrição:* ${descricao}`;
      const whatsappURL = `https://wa.me/5527998049502?text=${encodeURIComponent(msg)}`;
      window.open(whatsappURL, "_blank");
    });
  }
});
