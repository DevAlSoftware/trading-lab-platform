import pandas as pd
import pytest
from pydantic import ValidationError

from tradinglab.domain.rules import Condition, Group, evaluate


def _frame(closes):
    return pd.DataFrame({"open": closes, "high": closes, "low": closes, "close": closes})


def test_crosses_above_only_fires_on_the_crossing_bar():
    condition = Condition.model_validate(
        {
            "left": {"kind": "price", "field": "close"},
            "op": "crosses_above",
            "right": {"kind": "const", "value": 2.5},
        }
    )
    signal = evaluate(condition, _frame([1.0, 2, 3, 2, 1, 2, 3]))
    assert signal.tolist() == [False, False, True, False, False, False, True]


def test_group_all_and_any():
    gt = {"left": {"kind": "price"}, "op": "gt", "right": {"kind": "const", "value": 1}}
    lt = {"left": {"kind": "price"}, "op": "lt", "right": {"kind": "const", "value": 3}}
    frame = _frame([0.0, 2.0, 4.0])
    both = Group.model_validate({"all": [gt, lt]})
    either = Group.model_validate({"any": [gt, lt]})
    assert evaluate(both, frame).tolist() == [False, True, False]
    assert evaluate(either, frame).tolist() == [True, True, True]


def test_group_needs_exactly_one_of_all_or_any():
    with pytest.raises(ValidationError):
        Group.model_validate({})
    condition = {"left": {"kind": "price"}, "op": "gt", "right": {"kind": "const", "value": 1}}
    with pytest.raises(ValidationError):
        Group.model_validate({"all": [condition], "any": [condition]})
