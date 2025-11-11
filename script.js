// ========================================
// 1. ANIMAÇÕES AO SCROLL (Intersection Observer)
// ========================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const animateOnScroll = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Aplicar animação aos cards
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    animateOnScroll.observe(card);
  });
});

// ========================================
// 2. CONTADOR ANIMADO
// ========================================
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = Math.floor(target);
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(start);
    }
  }, 16);
}

// ========================================
// 3. BOTÃO VOLTAR AO TOPO
// ========================================
function createBackToTop() {
  const button = document.createElement('button');
  button.innerHTML = '↑';
  button.className = 'back-to-top';
  button.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #6b6666 0%, #544f4f 100%);
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 24px;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    z-index: 999;
  `;
  
  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      button.style.opacity = '1';
      button.style.visibility = 'visible';
    } else {
      button.style.opacity = '0';
      button.style.visibility = 'hidden';
    }
  });
  
  button.addEventListener('mouseenter', () => {
    button.style.transform = 'scale(1.1) translateY(-5px)';
  });
  
  button.addEventListener('mouseleave', () => {
    button.style.transform = 'scale(1) translateY(0)';
  });
  
  document.body.appendChild(button);
}

// ========================================
// 4. LIGHTBOX PARA IMAGENS
// ========================================
function createLightbox() {
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.9);
    display: none;
    justify-content: center;
    align-items: center;
    z-index: 10000;
    cursor: pointer;
  `;
  
  const img = document.createElement('img');
  img.style.cssText = `
    max-width: 90%;
    max-height: 90%;
    border-radius: 8px;
    box-shadow: 0 8px 40px rgba(0,0,0,0.5);
  `;
  
  const closeBtn = document.createElement('button');
  closeBtn.innerHTML = '✕';
  closeBtn.style.cssText = `
    position: absolute;
    top: 20px;
    right: 20px;
    background: white;
    border: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    font-size: 24px;
    cursor: pointer;
    box-shadow: 0 2px 10px rgba(0,0,0,0.3);
  `;
  
  lightbox.appendChild(img);
  lightbox.appendChild(closeBtn);
  document.body.appendChild(lightbox);
  
  const closeLightbox = () => {
    lightbox.style.display = 'none';
  };
  
  lightbox.addEventListener('click', closeLightbox);
  closeBtn.addEventListener('click', closeLightbox);
  img.addEventListener('click', (e) => e.stopPropagation());
  
  // Adicionar click aos cards
  document.querySelectorAll('.card img').forEach(image => {
    image.style.cursor = 'zoom-in';
    image.addEventListener('click', (e) => {
      e.stopPropagation();
      img.src = image.src;
      lightbox.style.display = 'flex';
    });
  });
}

// ========================================
// 5. FILTRO EM TEMPO REAL
// ========================================
function setupRealtimeFilter() {
  const inputs = document.querySelectorAll('.filter-input, .filter-select');
  
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      // Simula click no botão de pesquisa
      const btnPesquisar = document.getElementById('btnPesquisar');
      if (btnPesquisar) {
        btnPesquisar.click();
      }
    });
  });
}

// ========================================
// 6. MODAL DE CONTACTO
// ========================================
function createContactModal() {
  const modal = document.createElement('div');
  modal.className = 'contact-modal';
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    display: none;
    justify-content: center;
    align-items: center;
    z-index: 10000;
  `;
  
  const modalContent = document.createElement('div');
  modalContent.style.cssText = `
    background: white;
    padding: 40px;
    border-radius: 16px;
    max-width: 500px;
    width: 90%;
    box-shadow: 0 10px 50px rgba(0,0,0,0.3);
  `;
  
  modalContent.innerHTML = `
    <h3 style="margin-top: 0; color: #122; font-size: 1.8rem;">Pedir Mais Informações</h3>
    <form id="contactForm">
      <div style="margin-bottom: 15px;">
        <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #445;">Nome</label>
        <input type="text" required style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 1rem;">
      </div>
      <div style="margin-bottom: 15px;">
        <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #445;">Email</label>
        <input type="email" required style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 1rem;">
      </div>
      <div style="margin-bottom: 15px;">
        <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #445;">Telefone</label>
        <input type="tel" required style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 1rem;">
      </div>
      <div style="margin-bottom: 20px;">
        <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #445;">Mensagem</label>
        <textarea rows="4" required style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 1rem; resize: vertical;"></textarea>
      </div>
      <div style="display: flex; gap: 10px;">
        <button type="submit" style="flex: 1; padding: 12px; background: linear-gradient(135deg, #6b6666 0%, #544f4f 100%); color: white; border: none; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer;">Enviar</button>
        <button type="button" class="close-modal" style="flex: 1; padding: 12px; background: #e0e0e0; color: #445; border: none; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer;">Cancelar</button>
      </div>
    </form>
  `;
  
  modal.appendChild(modalContent);
  document.body.appendChild(modal);
  
  // Adicionar botões de contacto aos cards
  document.querySelectorAll('.card').forEach(card => {
    const btn = document.createElement('button');
    btn.className = 'contact-btn';
    btn.textContent = 'Pedir Informações';
    btn.style.cssText = `
      margin-top: 10px;
      width: 100%;
      padding: 10px;
      background: #6b6666;
      color: white;
      border: none;
      border-radius: 6px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    `;
    
    btn.addEventListener('mouseenter', () => {
      btn.style.background = '#544f4f';
    });
    
    btn.addEventListener('mouseleave', () => {
      btn.style.background = '#6b6666';
    });
    
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      modal.style.display = 'flex';
    });
    
    const cardContent = card.querySelector('.card-content');
    if (cardContent) {
      cardContent.appendChild(btn);
    }
  });
  
  // Fechar modal
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });
  
  document.querySelector('.close-modal').addEventListener('click', () => {
    modal.style.display = 'none';
  });
  
  // Submit do formulário
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Mensagem enviada com sucesso! Entraremos em contacto em breve.');
    modal.style.display = 'none';
    e.target.reset();
  });
}

// ========================================
// 7. SISTEMA DE FAVORITOS
// ========================================
function createFavoritesSystem() {
  let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
  
  // Adicionar ícones de coração aos cards
  document.querySelectorAll('.card').forEach((card, index) => {
    const heartBtn = document.createElement('button');
    heartBtn.className = 'favorite-btn';
    heartBtn.innerHTML = favorites.includes(index) ? '❤️' : '🤍';
    heartBtn.style.cssText = `
      position: absolute;
      top: 10px;
      right: 10px;
      background: rgba(255, 255, 255, 0.9);
      border: none;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      font-size: 20px;
      cursor: pointer;
      z-index: 10;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
      transition: transform 0.2s ease;
    `;
    
    heartBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = favorites.indexOf(index);
      if (idx > -1) {
        favorites.splice(idx, 1);
        heartBtn.innerHTML = '🤍';
      } else {
        favorites.push(index);
        heartBtn.innerHTML = '❤️';
        heartBtn.style.transform = 'scale(1.3)';
        setTimeout(() => heartBtn.style.transform = 'scale(1)', 200);
      }
      localStorage.setItem('favorites', JSON.stringify(favorites));
    });
    
    card.style.position = 'relative';
    card.appendChild(heartBtn);
  });
}

// ========================================
// 8. COMPARADOR DE IMÓVEIS
// ========================================
function createComparator() {
  let compareList = [];
  
  const compareBar = document.createElement('div');
  compareBar.className = 'compare-bar';
  compareBar.style.cssText = `
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    background: linear-gradient(135deg, #6b6666 0%, #544f4f 100%);
    color: white;
    padding: 15px;
    display: none;
    justify-content: space-between;
    align-items: center;
    z-index: 999;
    box-shadow: 0 -4px 20px rgba(0,0,0,0.2);
  `;
  
  compareBar.innerHTML = `
    <div class="compare-info" style="font-weight: 600;">
      <span id="compareCount">0</span> imóveis selecionados para comparar
    </div>
    <div style="display: flex; gap: 10px;">
      <button id="btnCompare" style="padding: 10px 20px; background: white; color: #6b6666; border: none; border-radius: 6px; font-weight: 600; cursor: pointer;">Comparar</button>
      <button id="btnClearCompare" style="padding: 10px 20px; background: rgba(255,255,255,0.2); color: white; border: none; border-radius: 6px; font-weight: 600; cursor: pointer;">Limpar</button>
    </div>
  `;
  
  document.body.appendChild(compareBar);
  
  // Adicionar checkboxes aos cards
  document.querySelectorAll('.card').forEach((card, index) => {
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'compare-checkbox';
    checkbox.style.cssText = `
      position: absolute;
      top: 10px;
      left: 10px;
      width: 20px;
      height: 20px;
      cursor: pointer;
      z-index: 10;
    `;
    
    checkbox.addEventListener('change', (e) => {
      e.stopPropagation();
      if (checkbox.checked && compareList.length < 3) {
        compareList.push({index, card});
      } else if (!checkbox.checked) {
        compareList = compareList.filter(item => item.index !== index);
      } else {
        checkbox.checked = false;
        alert('Máximo de 3 imóveis para comparar');
      }
      
      document.getElementById('compareCount').textContent = compareList.length;
      compareBar.style.display = compareList.length > 0 ? 'flex' : 'none';
    });
    
    card.appendChild(checkbox);
  });
  
  document.getElementById('btnClearCompare').addEventListener('click', () => {
    compareList = [];
    document.querySelectorAll('.compare-checkbox').forEach(cb => cb.checked = false);
    compareBar.style.display = 'none';
  });
  
  document.getElementById('btnCompare').addEventListener('click', () => {
    if (compareList.length < 2) {
      alert('Selecione pelo menos 2 imóveis para comparar');
      return;
    }
    
    // Criar modal de comparação
    const compareModal = document.createElement('div');
    compareModal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 10001;
      padding: 20px;
      overflow-y: auto;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
      background: white;
      border-radius: 16px;
      padding: 30px;
      max-width: 1200px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
    `;
    
    let compareHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px;">
        <h2 style="margin: 0; color: #122;">Comparação de Imóveis</h2>
        <button class="close-compare" style="background: #e0e0e0; border: none; width: 35px; height: 35px; border-radius: 50%; cursor: pointer; font-size: 20px;">✕</button>
      </div>
      <div style="display: grid; grid-template-columns: repeat(${compareList.length}, 1fr); gap: 20px;">
    `;
    
    compareList.forEach(item => {
      const card = item.card;
      const img = card.querySelector('img');
      const title = card.querySelector('h3');
      const description = card.querySelector('p:not(.price)');
      const price = card.querySelector('.price');
      const features = card.querySelector('.features');
      
      let featuresHTML = '';
      if (features) {
        const featuresList = features.innerHTML;
        featuresHTML = `<div style="margin: 15px 0; padding: 10px; background: #f4f6f8; border-radius: 8px;">${featuresList}</div>`;
      }
      
      compareHTML += `
        <div style="border: 2px solid #e0e0e0; border-radius: 12px; overflow: hidden;">
          <img src="${img.src}" alt="${img.alt}" style="width: 100%; height: 200px; object-fit: cover;">
          <div style="padding: 20px;">
            <h3 style="margin: 0 0 10px; color: #122; font-size: 1.2rem;">${title.textContent}</h3>
            <p style="color: #445; font-size: 0.9rem; line-height: 1.6; margin-bottom: 15px;">${description.textContent}</p>
            ${featuresHTML}
            <div style="font-size: 1.5rem; font-weight: 700; color: #6b6666; margin-top: 15px;">${price.textContent}</div>
          </div>
        </div>
      `;
    });
    
    compareHTML += `
      </div>
      <div style="margin-top: 30px; text-align: center;">
        <button class="close-compare" style="padding: 12px 30px; background: linear-gradient(135deg, #6b6666 0%, #544f4f 100%); color: white; border: none; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer;">Fechar Comparação</button>
      </div>
    `;
    
    modalContent.innerHTML = compareHTML;
    compareModal.appendChild(modalContent);
    document.body.appendChild(compareModal);
    
    // Fechar modal
    const closeButtons = compareModal.querySelectorAll('.close-compare');
    closeButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        compareModal.remove();
      });
    });
    
    compareModal.addEventListener('click', (e) => {
      if (e.target === compareModal) {
        compareModal.remove();
      }
    });
  });
}

// ========================================
// 9. CALCULADORA DE CRÉDITO HABITAÇÃO
// ========================================
function createMortgageCalculator() {
  const calculator = document.createElement('div');
  calculator.className = 'mortgage-calculator';
  calculator.style.cssText = `
    position: fixed;
    bottom: 80px;
    right: 30px;
    background: white;
    padding: 25px;
    border-radius: 16px;
    box-shadow: 0 8px 30px rgba(0,0,0,0.2);
    width: 320px;
    display: none;
    z-index: 998;
  `;
  
  calculator.innerHTML = `
    <h4 style="margin: 0 0 20px; color: #122;">Simulador de Crédito</h4>
    <div style="margin-bottom: 15px;">
      <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #445; font-size: 0.9rem;">Valor do Imóvel (€)</label>
      <input type="number" id="calcPrice" value="300000" style="width: 100%; padding: 10px; border: 2px solid #e0e0e0; border-radius: 6px;">
    </div>
    <div style="margin-bottom: 15px;">
      <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #445; font-size: 0.9rem;">Entrada (€)</label>
      <input type="number" id="calcDownPayment" value="30000" style="width: 100%; padding: 10px; border: 2px solid #e0e0e0; border-radius: 6px;">
    </div>
    <div style="margin-bottom: 15px;">
      <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #445; font-size: 0.9rem;">Taxa de Juro (%)</label>
      <input type="number" id="calcRate" value="3.5" step="0.1" style="width: 100%; padding: 10px; border: 2px solid #e0e0e0; border-radius: 6px;">
    </div>
    <div style="margin-bottom: 20px;">
      <label style="display: block; margin-bottom: 5px; font-weight: 600; color: #445; font-size: 0.9rem;">Prazo (anos)</label>
      <input type="number" id="calcYears" value="30" style="width: 100%; padding: 10px; border: 2px solid #e0e0e0; border-radius: 6px;">
    </div>
    <button id="btnCalculate" style="width: 100%; padding: 12px; background: linear-gradient(135deg, #6b6666 0%, #544f4f 100%); color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; margin-bottom: 15px;">Calcular</button>
    <div id="calcResult" style="padding: 15px; background: #f4f6f8; border-radius: 8px; display: none;">
      <div style="margin-bottom: 8px;"><strong>Prestação Mensal:</strong> <span id="monthlyPayment" style="color: #6b6666; font-size: 1.2rem; font-weight: 700;"></span></div>
      <div style="font-size: 0.85rem; color: #556;">Total a pagar: <span id="totalPayment"></span></div>
    </div>
  `;
  
  document.body.appendChild(calculator);
  
  // Botão flutuante para abrir calculadora
  const calcBtn = document.createElement('button');
  calcBtn.innerHTML = '🧮';
  calcBtn.title = 'Calculadora de Crédito';
  calcBtn.style.cssText = `
    position: fixed;
    bottom: 90px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #6b6666 0%, #544f4f 100%);
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 24px;
    cursor: pointer;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    z-index: 999;
    transition: all 0.3s ease;
  `;
  
  calcBtn.addEventListener('click', () => {
    calculator.style.display = calculator.style.display === 'none' ? 'block' : 'none';
  });
  
  calcBtn.addEventListener('mouseenter', () => {
    calcBtn.style.transform = 'scale(1.1)';
  });
  
  calcBtn.addEventListener('mouseleave', () => {
    calcBtn.style.transform = 'scale(1)';
  });
  
  document.body.appendChild(calcBtn);
  
  // Cálculo
  document.getElementById('btnCalculate').addEventListener('click', () => {
    const price = parseFloat(document.getElementById('calcPrice').value);
    const downPayment = parseFloat(document.getElementById('calcDownPayment').value);
    const rate = parseFloat(document.getElementById('calcRate').value) / 100 / 12;
    const years = parseFloat(document.getElementById('calcYears').value);
    
    const principal = price - downPayment;
    const months = years * 12;
    
    const monthlyPayment = principal * (rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);
    const totalPayment = monthlyPayment * months;
    
    document.getElementById('monthlyPayment').textContent = monthlyPayment.toLocaleString('pt-PT', {minimumFractionDigits: 2, maximumFractionDigits: 2}) + ' €';
    document.getElementById('totalPayment').textContent = totalPayment.toLocaleString('pt-PT', {minimumFractionDigits: 2, maximumFractionDigits: 2}) + ' €';
    document.getElementById('calcResult').style.display = 'block';
  });
}

// ========================================
// 10. CONTADOR DE ESTATÍSTICAS
// ========================================
function createStatsCounter() {
  const statsSection = document.createElement('section');
  statsSection.style.cssText = `
    background: linear-gradient(135deg, #6b6666 0%, #544f4f 100%);
    padding: 60px 0;
    margin: 40px 0;
  `;
  
  statsSection.innerHTML = `
    <div class="container">
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 40px; text-align: center;">
        <div>
          <div class="counter" data-target="1250" style="font-size: 3rem; font-weight: 700; color: white;">0</div>
          <div style="color: rgba(255,255,255,0.9); font-size: 1.1rem; margin-top: 10px;">Imóveis Vendidos</div>
        </div>
        <div>
          <div class="counter" data-target="850" style="font-size: 3rem; font-weight: 700; color: white;">0</div>
          <div style="color: rgba(255,255,255,0.9); font-size: 1.1rem; margin-top: 10px;">Clientes Satisfeitos</div>
        </div>
        <div>
          <div class="counter" data-target="25" style="font-size: 3rem; font-weight: 700; color: white;">0</div>
          <div style="color: rgba(255,255,255,0.9); font-size: 1.1rem; margin-top: 10px;">Anos de Experiência</div>
        </div>
        <div>
          <div class="counter" data-target="320" style="font-size: 3rem; font-weight: 700; color: white;">0</div>
          <div style="color: rgba(255,255,255,0.9); font-size: 1.1rem; margin-top: 10px;">Imóveis Disponíveis</div>
        </div>
      </div>
    </div>
  `;
  
  // Inserir antes do footer
  const footer = document.querySelector('.site-footer');
  if (footer) {
    footer.parentNode.insertBefore(statsSection, footer);
  }
  
  // Animar contadores quando visíveis
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        animateCounter(entry.target, target);
        entry.target.classList.add('counted');
      }
    });
  }, { threshold: 0.5 });
  
  document.querySelectorAll('.counter').forEach(counter => {
    statsObserver.observe(counter);
  });
}

// ========================================
// INICIALIZAR TUDO
// ========================================
document.addEventListener('DOMContentLoaded', () => {
  createBackToTop();
  createLightbox();
  
  // Apenas em páginas com motor de pesquisa
  if (document.getElementById('btnPesquisar')) {
    setupRealtimeFilter();
  }
  
  createContactModal();
  createFavoritesSystem();
  createComparator();
  createMortgageCalculator();
  
  // Apenas na homepage
  if (document.querySelector('#destaques')) {
    createStatsCounter();
  }
  
  console.log('🎉 Todas as funcionalidades JavaScript carregadas com sucesso!');
});
