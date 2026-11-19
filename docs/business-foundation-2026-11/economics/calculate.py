#!/usr/bin/env python3
"""Calculate SE Ocean cash-first 30-day bootstrap scenarios without inventing capacity."""
import argparse
import json
import math
from pathlib import Path


def calculate(inputs):
    actual = inputs['owner_confirmed']
    a = inputs['proposed_assumptions']
    for name in ('minimum_monthly_personal_income', 'opening_business_reserve'):
        if actual[name] < 0:
            raise ValueError(f'{name} must be non-negative')
    for name in ('review_fee', 'review_direct_cash_cost', 'review_founder_delivery_hours',
                 'bridge_deliverable_fee', 'bridge_deliverable_direct_cash_cost',
                 'bridge_deliverable_founder_hours', 'incremental_monthly_fixed_business_cash_cost',
                 'monthly_sales_admin_learning_hours'):
        if a[name] < 0:
            raise ValueError(f'{name} must be non-negative')
    if a['payment_before_start_fraction'] != 1:
        raise ValueError('This no-reserve bootstrap model requires prepayment; model other terms separately')
    review_contribution = a['review_fee'] - a['review_direct_cash_cost']
    bridge_contribution = a['bridge_deliverable_fee'] - a['bridge_deliverable_direct_cash_cost']
    if min(review_contribution, bridge_contribution) <= 0:
        raise ValueError('Offers must have positive cash contribution')
    requirement = actual['minimum_monthly_personal_income'] + a['incremental_monthly_fixed_business_cash_cost']
    results = {
        'as_of': inputs['as_of'], 'currency': inputs['currency'],
        'interpretation': inputs['interpretation'],
        'income_basis': 'Completed, accepted and paid work; gross prepayments for uncompleted work remain delivery obligations.',
        'personal_income_floor': actual['minimum_monthly_personal_income'],
        'review_contribution_before_personal_income_and_tax': review_contribution,
        'review_count_covering_floor_before_tax': math.ceil(requirement / review_contribution),
        'bridge_count_covering_floor_before_tax': math.ceil(requirement / bridge_contribution),
        'capacity_status': 'Unknown until owner provides available hours per day and existing commitments.',
        'scenarios': {}
    }
    for name, counts in a['counts_for_each_scenario'].items():
        if any(type(value) is not int or value < 0 for value in counts.values()):
            raise ValueError('Completed unit counts must be non-negative integers')
        reviews = counts['reviews_delivered']
        bridges = counts['bridge_deliverables_delivered']
        receipts = reviews * a['review_fee'] + bridges * a['bridge_deliverable_fee']
        direct = reviews * a['review_direct_cash_cost'] + bridges * a['bridge_deliverable_direct_cash_cost']
        contribution = receipts - direct - a['incremental_monthly_fixed_business_cash_cost']
        hours = (reviews * a['review_founder_delivery_hours'] + bridges * a['bridge_deliverable_founder_hours']
                 + a['monthly_sales_admin_learning_hours'])
        income_gap = max(0, actual['minimum_monthly_personal_income'] - contribution)
        results['scenarios'][name] = {
            **counts, 'earned_revenue_and_cash_receipts': receipts, 'direct_cash_costs': direct,
            'contribution_available_before_personal_income_and_tax': contribution,
            'minimum_founder_hours_including_proposed_non_delivery_hours': hours,
            'capacity_verified': False,
            'personal_income_shortfall_before_tax': income_gap,
            'cash_after_personal_floor_before_tax': actual['opening_business_reserve'] + contribution - actual['minimum_monthly_personal_income'],
            'new_external_cash_commitment_before_customer_prepayment': 0,
        }
    return results


def main():
    here = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--inputs', type=Path, default=here / 'inputs.json')
    parser.add_argument('--output', type=Path, default=here / 'results.json')
    args = parser.parse_args()
    results = calculate(json.loads(args.inputs.read_text()))
    args.output.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n')
    print(f'Wrote {args.output}')
    for name, row in results['scenarios'].items():
        print(f'{name}: contribution {row["contribution_available_before_personal_income_and_tax"]:,.0f}; '
              f'income shortfall {row["personal_income_shortfall_before_tax"]:,.0f}; '
              f'hours needed {row["minimum_founder_hours_including_proposed_non_delivery_hours"]:,.0f}; capacity unknown')


if __name__ == '__main__':
    main()
