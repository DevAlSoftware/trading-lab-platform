import json
from pathlib import Path

from fastapi.testclient import TestClient

from tradinglab.main import create_app

EXAMPLE = Path(__file__).parents[2] / "examples" / "ema_cross.json"
client = TestClient(create_app())


def _payload(**changes) -> dict:
    body = json.loads(EXAMPLE.read_text())
    body["data_source"] = "synthetic"
    body.update(changes)
    return body


def test_health_and_instruments():
    assert client.get("/health").json() == {"status": "ok"}
    symbols = {i["symbol"] for i in client.get("/instruments").json()}
    assert symbols == {"XAUUSD", "NAS100"}


def test_run_backtest_end_to_end_with_both_markets():
    for symbol in ("XAUUSD", "NAS100"):
        response = client.post("/backtests/run", json=_payload(symbol=symbol))
        assert response.status_code == 200, response.text
        report = response.json()
        assert report["symbol"] == symbol
        assert report["data_source"] == "synthetic"
        assert report["in_sample"]["trades"] >= 0
        assert report["out_of_sample"] is not None
        assert len(report["equity_curve"]) <= 501
        assert any("sintéticos" in w for w in report["warnings"])
        assert "no es asesoría" in report["disclaimer"]


def test_unknown_symbol_is_404():
    assert client.post("/backtests/run", json=_payload(symbol="FOO")).status_code == 404


def test_risk_above_the_cap_is_rejected():
    body = _payload()
    body["strategy"]["risk_per_trade_pct"] = 10
    assert client.post("/backtests/run", json=body).status_code == 422
