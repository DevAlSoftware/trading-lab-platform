import pandas as pd

from tradinglab.domain import indicators


def test_sma_known_values():
    result = indicators.sma(pd.Series([1.0, 2.0, 3.0, 4.0, 5.0]), 3)
    assert result.isna().tolist() == [True, True, False, False, False]
    assert result.iloc[2:].tolist() == [2.0, 3.0, 4.0]


def test_rsi_is_100_in_a_straight_uptrend():
    result = indicators.rsi(pd.Series(range(1, 60), dtype=float), 14)
    assert result.dropna().iloc[-1] == 100.0


def test_rsi_stays_between_0_and_100():
    series = pd.Series([10, 11, 10, 12, 9, 13, 8, 14, 7, 15, 6, 16, 5, 17, 4, 18, 3.0])
    values = indicators.rsi(series, 5).dropna()
    assert ((values >= 0) & (values <= 100)).all()


def test_atr_is_positive():
    frame = pd.DataFrame(
        {
            "high": [11.0, 12, 13, 12, 14],
            "low": [9.0, 10, 11, 10, 12],
            "close": [10.0, 11, 12, 11, 13],
        }
    )
    assert (indicators.atr(frame, 3).dropna() > 0).all()
