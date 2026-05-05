function numero(id) {
  return Number(document.getElementById(id).value || 0);
}
function fmt(n) {
  return new Intl.NumberFormat('es-ES', { maximumFractionDigits: 2 }).format(n);
}
function euro(n) {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
}
function calcularConsultasMensuales(ticketsMensuales, consultasPorTicket) {
  return ticketsMensuales * consultasPorTicket;
}
function calcularTokensEntrada(consultasMensuales, tokensEntradaPorConsulta) {
  return consultasMensuales * tokensEntradaPorConsulta;
}
function calcularTokensSalida(consultasMensuales, tokensSalidaPorConsulta) {
  return consultasMensuales * tokensSalidaPorConsulta;
}
function calcularAhorroBruto(ticketsMensuales, tiempoActual, tiempoEsperado, costeHora) {
  const minutosPorTicket = Math.max(0, tiempoActual - tiempoEsperado);
  const minutosMes = ticketsMensuales * minutosPorTicket;
  const horasMes = minutosMes / 60;
  const ahorro = horasMes * costeHora;
  return { minutosPorTicket, minutosMes, horasMes, ahorro };
}
function calcular() {
  const tickets = numero('tickets');
  const consultasTicket = numero('consultas');
  const inTok = numero('tokensIn');
  const outTok = numero('tokensOut');
  const tActual = numero('tiempoActual');
  const tIA = numero('tiempoIA');
  const costeHora = numero('costeHora');
  const consultas = calcularConsultasMensuales(tickets, consultasTicket);
  const tokensIn = calcularTokensEntrada(consultas, inTok);
  const tokensOut = calcularTokensSalida(consultas, outTok);
  const ahorro = calcularAhorroBruto(tickets, tActual, tIA, costeHora);
  document.getElementById('resConsultas').textContent = fmt(consultas);
  document.getElementById('resIn').textContent = fmt(tokensIn);
  document.getElementById('resOut').textContent = fmt(tokensOut);
  document.getElementById('resAhorro').textContent = euro(ahorro.ahorro);
  const resumen = `Diagnóstico M4-S26 / S21\n` +
    `Consultas mensuales: ${fmt(consultas)}\n` +
    `Tokens entrada mensuales: ${fmt(tokensIn)}\n` +
    `Tokens salida mensuales: ${fmt(tokensOut)}\n` +
    `Tiempo ahorrado por ticket: ${fmt(ahorro.minutosPorTicket)} min\n` +
    `Horas ahorradas al mes: ${fmt(ahorro.horasMes)} h\n` +
    `Ahorro humano bruto: ${euro(ahorro.ahorro)}\n` +
    `Decisión recomendada: plataforma cloud gestionada con revisión humana, RAG, RBAC, masking PII, logs auditables y fallback manual.\n` +
    `Métrica de éxito: reducir AHT de 12 a 8 min/ticket, mantener CSAT y cero incidentes PII.`;
  document.getElementById('resumen').value = resumen;
  return { consultas, tokensIn, tokensOut, ahorro };
}
document.getElementById('calcularBtn').addEventListener('click', calcular);
document.getElementById('copiarBtn').addEventListener('click', async () => {
  const txt = document.getElementById('resumen').value;
  try { await navigator.clipboard.writeText(txt); alert('Resumen copiado.'); }
  catch { alert('No se pudo copiar automáticamente. Selecciona el texto manualmente.'); }
});
window.addEventListener('DOMContentLoaded', calcular);
if (typeof module !== 'undefined') {
  module.exports = { calcularConsultasMensuales, calcularTokensEntrada, calcularTokensSalida, calcularAhorroBruto };
}
