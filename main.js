/**
 * Arquivo principal JavaScript
 * Projeto de exemplo com Grunt
 */

var App = (function() {
  'use strict';

  var config = {
    debug: false,
    version: '1.0.0'
  };

  function init() {
    console.log('App iniciado - versão ' + config.version);
    bindEvents();
  }

  function bindEvents() {
    var buttons = document.querySelectorAll('.btn');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', handleClick);
    }
  }

  function handleClick(event) {
    event.preventDefault();
    if (config.debug) {
      console.log('Botão clicado:', event.target);
    }
    showMessage('Ação executada com sucesso!');
  }

  function showMessage(message) {
    var el = document.getElementById('message');
    if (el) {
      el.textContent = message;
    }
  }

  return {
    init: init
  };
})();

document.addEventListener('DOMContentLoaded', function() {
  App.init();
});
