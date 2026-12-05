/* Monta o catálogo, os filtros e a sacola. Os dados ficam em dados.js. */
(function () {
  "use strict";

  var VR = window.VR;
  var loja = VR.loja;
  var real = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  var CHAVE_SACOLA = "vr-moreira-sacola";
  var ICONE_SACOLA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M12 12v5M9.5 14.5h5"/></svg>';

  // ---------- WhatsApp ----------
  function linkWhats(texto) {
    return "https://wa.me/" + loja.whatsapp + "?text=" + encodeURIComponent(texto);
  }

  function preencherContatos() {
    var geral = linkWhats("Olá! Vim pelo site da VR Moreira e gostaria de atendimento.");
    document.querySelectorAll("[data-whats]").forEach(function (a) {
      a.href = geral;
    });
    document.querySelectorAll("[data-whats-numero]").forEach(function (el) {
      el.textContent = loja.whatsappExibicao;
    });
    document.querySelectorAll("[data-insta]").forEach(function (a) {
      a.href = "https://instagram.com/" + loja.instagram;
    });
    document.querySelectorAll("[data-insta-nome]").forEach(function (el) {
      el.textContent = "@" + loja.instagram;
    });
    var ano = document.getElementById("ano");
    if (ano) ano.textContent = new Date().getFullYear();
    if (VR.prototipo) document.body.classList.add("com-aviso");
  }

  // ---------- Frasco desenhado (quando não há foto) ----------
  function frascoSVG(f) {
    var liq = f.liquido, tampa = f.tampa, corpo;
    if (f.forma === "redondo") {
      corpo = '<circle cx="60" cy="102" r="44" fill="' + liq + '" fill-opacity=".85"/>' +
        '<circle cx="60" cy="102" r="44" fill="url(#brilho)"/>' +
        '<rect x="48" y="44" width="24" height="16" rx="2" fill="#d9b36c"/>' +
        '<rect x="44" y="18" width="32" height="28" rx="3" fill="' + tampa + '"/>';
    } else if (f.forma === "alto") {
      corpo = '<rect x="30" y="58" width="60" height="92" rx="6" fill="' + liq + '" fill-opacity=".9"/>' +
        '<rect x="30" y="58" width="60" height="92" rx="6" fill="url(#brilho)"/>' +
        '<rect x="48" y="44" width="24" height="16" rx="2" fill="#d9b36c"/>' +
        '<rect x="42" y="10" width="36" height="36" rx="4" fill="' + tampa + '"/>';
    } else if (f.forma === "gota") {
      corpo = '<path d="M60 52 C 84 80, 96 108, 92 128 C 88 148, 32 148, 28 128 C 24 108, 36 80, 60 52 Z" fill="' + liq + '" fill-opacity=".9"/>' +
        '<path d="M60 52 C 84 80, 96 108, 92 128 C 88 148, 32 148, 28 128 C 24 108, 36 80, 60 52 Z" fill="url(#brilho)"/>' +
        '<rect x="52" y="40" width="16" height="14" rx="2" fill="#d9b36c"/>' +
        '<circle cx="60" cy="28" r="14" fill="' + tampa + '"/>';
    } else {
      corpo = '<rect x="24" y="62" width="72" height="84" rx="10" fill="' + liq + '" fill-opacity=".85"/>' +
        '<rect x="24" y="62" width="72" height="84" rx="10" fill="url(#brilho)"/>' +
        '<rect x="48" y="48" width="24" height="16" rx="2" fill="#d9b36c"/>' +
        '<path d="M60 10 L80 28 L72 50 L48 50 L40 28 Z" fill="' + tampa + '"/>';
    }
    return '<svg class="frasco" viewBox="0 0 120 160" aria-hidden="true">' +
      '<defs><linearGradient id="brilho" x1="0" x2="1">' +
      '<stop offset="0" stop-color="#fff" stop-opacity=".35"/>' +
      '<stop offset=".35" stop-color="#fff" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="#000" stop-opacity=".15"/></linearGradient></defs>' +
      '<ellipse cx="60" cy="152" rx="46" ry="6" fill="#000" fill-opacity=".12"/>' +
      corpo + "</svg>";
  }

  // ---------- Catálogo ----------
  var estado = { categoria: "todos", busca: "" };

  function emPromocao(p) {
    return typeof p.precoDe === "number" && p.precoDe > p.preco;
  }

  function passaNoFiltro(p) {
    var c = estado.categoria;
    if (c === "promocao" && !emPromocao(p)) return false;
    if (c !== "todos" && c !== "promocao" && p.categorias.indexOf(c) === -1) return false;
    if (estado.busca) {
      var alvo = (p.nome + " " + p.marca + " " + p.notas).toLowerCase()
        .normalize("NFD").replace(/[̀-ͯ]/g, "");
      if (alvo.indexOf(estado.busca) === -1) return false;
    }
    return true;
  }

  function escapar(t) {
    return String(t).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function cartao(p) {
    var midia = p.foto
      ? '<img src="' + escapar(p.foto) + '" alt="Frasco do perfume ' + escapar(p.nome) + '" loading="lazy">'
      : frascoSVG(p.frasco) + '<span class="ilustrativo">imagem ilustrativa</span>';
    var desconto = emPromocao(p)
      ? '<span class="selo-desconto">-' + Math.round((1 - p.preco / p.precoDe) * 100) + "%</span>"
      : "";
    var de = emPromocao(p) ? '<s class="preco-de">' + real.format(p.precoDe) + "</s>" : "";
    var msg = "Olá! Tenho interesse no perfume " + p.nome + " (" + p.marca + "), de " +
      real.format(p.preco) + ", que vi no site. Está disponível?";
    return '<article class="cartao">' +
      '<div class="cartao-midia' + (p.foto ? " tem-foto" : "") + '">' + midia + desconto + "</div>" +
      '<div class="cartao-corpo">' +
      '<p class="marca">' + escapar(p.marca) + "</p>" +
      '<h3 class="nome">' + escapar(p.nome) + "</h3>" +
      '<p class="tipo">' + escapar(p.tipo) + "</p>" +
      '<p class="notas">' + escapar(p.notas) + "</p>" +
      '<p class="precos">' + de + '<span class="preco">' + real.format(p.preco) + "</span></p>" +
      '<div class="cartao-acoes">' +
      '<a class="botao botao-whats" target="_blank" rel="noopener" href="' + linkWhats(msg) + '">' +
      iconeWhats() + "Pedir no WhatsApp</a>" +
      '<button type="button" class="botao botao-sacola" data-add="' + escapar(p.id) + '" aria-label="Adicionar ' +
      escapar(p.nome) + ' à sacola" title="Pôr na sacola">' + ICONE_SACOLA + "</button>" +
      "</div></div></article>";
  }

  function iconeWhats() {
    return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>';
  }

  function desenharFiltros() {
    var box = document.getElementById("filtros");
    box.innerHTML = VR.categorias.map(function (c) {
      return '<button type="button" class="chip" role="tab" data-cat="' + c.id + '" aria-selected="' +
        (c.id === estado.categoria) + '">' + c.nome + "</button>";
    }).join("");
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cat]");
      if (!b) return;
      estado.categoria = b.dataset.cat;
      box.querySelectorAll(".chip").forEach(function (x) {
        x.setAttribute("aria-selected", String(x === b));
      });
      desenharCatalogo();
    });
  }

  function desenharCatalogo() {
    var lista = VR.produtos.filter(passaNoFiltro);
    var grade = document.getElementById("grade");
    grade.innerHTML = lista.map(cartao).join("");
    var vazio = document.getElementById("vazio");
    vazio.hidden = lista.length > 0;
    document.getElementById("contagem").textContent =
      lista.length + (lista.length === 1 ? " perfume" : " perfumes");
  }

  // ---------- Sacola (vira uma única mensagem no WhatsApp) ----------
  var sacola = carregarSacola();

  function carregarSacola() {
    try {
      var s = JSON.parse(localStorage.getItem(CHAVE_SACOLA) || "{}");
      return s && typeof s === "object" ? s : {};
    } catch (e) {
      return {};
    }
  }

  function salvarSacola() {
    try { localStorage.setItem(CHAVE_SACOLA, JSON.stringify(sacola)); } catch (e) { /* modo privado */ }
  }

  function produtoPorId(id) {
    for (var i = 0; i < VR.produtos.length; i++) if (VR.produtos[i].id === id) return VR.produtos[i];
    return null;
  }

  function itensSacola() {
    return Object.keys(sacola).map(function (id) {
      return { p: produtoPorId(id), qtd: sacola[id] };
    }).filter(function (i) { return i.p && i.qtd > 0; });
  }

  function desenharSacola() {
    var itens = itensSacola();
    var qtd = itens.reduce(function (s, i) { return s + i.qtd; }, 0);
    var total = itens.reduce(function (s, i) { return s + i.qtd * i.p.preco; }, 0);
    var barra = document.getElementById("barra-sacola");
    barra.hidden = qtd === 0;
    document.body.classList.toggle("com-sacola", qtd > 0);
    document.getElementById("sacola-qtd").textContent = qtd + (qtd === 1 ? " item" : " itens");
    document.getElementById("sacola-total").textContent = real.format(total);

    var linhas = itens.map(function (i) {
      return "• " + i.qtd + "x " + i.p.nome + " (" + i.p.marca + ") — " + real.format(i.p.preco * i.qtd);
    });
    var msg = "Olá! Montei este pedido no site da VR Moreira:\n\n" + linhas.join("\n") +
      "\n\nTotal: " + real.format(total) + "\n\nPode confirmar a disponibilidade?";
    document.getElementById("sacola-enviar").href = linkWhats(msg);

    document.getElementById("sacola-lista").innerHTML = itens.map(function (i) {
      return '<li><span class="sl-nome">' + escapar(i.p.nome) + "</span>" +
        '<span class="sl-qtd"><button type="button" data-menos="' + i.p.id + '" aria-label="Tirar um">−</button>' +
        "<b>" + i.qtd + '</b><button type="button" data-add="' + i.p.id + '" aria-label="Pôr mais um">+</button></span>' +
        '<span class="sl-preco">' + real.format(i.p.preco * i.qtd) + "</span></li>";
    }).join("");
  }

  function mudar(id, delta) {
    sacola[id] = Math.max(0, (sacola[id] || 0) + delta);
    if (!sacola[id]) delete sacola[id];
    salvarSacola();
    desenharSacola();
  }

  function ligarSacola() {
    document.addEventListener("click", function (e) {
      var add = e.target.closest("[data-add]");
      var menos = e.target.closest("[data-menos]");
      if (add) {
        mudar(add.dataset.add, 1);
        if (add.classList.contains("botao-sacola")) {
          add.classList.add("ok");
          setTimeout(function () { add.classList.remove("ok"); }, 900);
        }
      } else if (menos) {
        mudar(menos.dataset.menos, -1);
      }
    });
    var painel = document.getElementById("sacola-painel");
    var abrir = document.getElementById("sacola-abrir");
    abrir.addEventListener("click", function () {
      var aberto = painel.hidden;
      painel.hidden = !aberto;
      abrir.setAttribute("aria-expanded", String(aberto));
    });
    document.getElementById("sacola-limpar").addEventListener("click", function () {
      sacola = {};
      salvarSacola();
      desenharSacola();
      painel.hidden = true;
      abrir.setAttribute("aria-expanded", "false");
    });
  }

  // ---------- Início ----------
  document.addEventListener("DOMContentLoaded", function () {
    preencherContatos();
    desenharFiltros();
    desenharCatalogo();
    ligarSacola();
    desenharSacola();
    document.getElementById("busca").addEventListener("input", function (e) {
      estado.busca = e.target.value.trim().toLowerCase()
        .normalize("NFD").replace(/[̀-ͯ]/g, "");
      desenharCatalogo();
    });
  });
})();
