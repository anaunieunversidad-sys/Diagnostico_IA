import re
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]

def test_required_files_exist():
    for name in ['index.html','style.css','script.js','README.md','.nojekyll']:
        assert (ROOT/name).exists()

def test_html_has_required_sections():
    html = (ROOT/'index.html').read_text(encoding='utf-8')
    for section in ['caso','datos','resultados','matriz','raid','decision']:
        assert f'id="{section}"' in html

def test_js_contains_formulas():
    js = (ROOT/'script.js').read_text(encoding='utf-8')
    assert 'ticketsMensuales * consultasPorTicket' in js
    assert 'consultasMensuales * tokensEntradaPorConsulta' in js
    assert 'consultasMensuales * tokensSalidaPorConsulta' in js
    assert 'horasMes * costeHora' in js

def test_reference_results_from_case():
    tickets = 12000
    consultas = 2
    tokens_in = 2500
    tokens_out = 600
    actual = 12
    esperado = 8
    coste_hora = 22
    consultas_mes = tickets * consultas
    assert consultas_mes == 24000
    assert consultas_mes * tokens_in == 60000000
    assert consultas_mes * tokens_out == 14400000
    horas = tickets * (actual - esperado) / 60
    assert horas == 800
    assert horas * coste_hora == 17600
