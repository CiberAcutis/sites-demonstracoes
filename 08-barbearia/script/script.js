const $ = id => document.getElementById(id);
$('ano').textContent = new Date().getFullYear();
$('menuToggle').onclick = () => $('menuToggle').setAttribute('aria-expanded', $('navMenu').classList.toggle('open'));
const abrir = (n, t) => 'https://wa.me/' + n + '?text=' + encodeURIComponent(t);
const plano = $('plano-modalidade'), dur = $('plano-duracao');
if (plano) {
  const calcular = () => {
    const p = plano.selectedOptions[0], f = dur.selectedOptions[0];
    const total = Math.round(p.dataset.preco * (1 - f.dataset.desconto));
    $('res-titulo').textContent = p.text;
    $('res-valor').textContent = total;
    $('res-beneficios').replaceChildren(...p.dataset.beneficios.split('|').map(b => Object.assign(document.createElement('li'), {textContent: b})));
    $('btn-contratar').href = abrir($('btn-contratar').dataset.zap, `Olá! Tenho interesse no ${p.text} (${f.text}), por R$ ${total}/mês.`);
  };
  plano.onchange = dur.onchange = calcular;
  calcular();
}
const form = $('form-contato');
if (form) form.onsubmit = e => {
  e.preventDefault();
  location.href = abrir(form.dataset.zap, `Olá! Meu nome é ${$('nome').value}. Quero agendar: ${$('servico').value}.`);
};
