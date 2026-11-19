#!/usr/bin/env python3
"""Reproduce proposed SE Ocean capacity and cash scenarios using standard Python."""
import argparse
import json
import math
from pathlib import Path


def validate(inputs):
    monthly = inputs['monthly']
    offers = inputs['offers']
    for name, value in monthly.items():
        if not isinstance(value, (int, float)) or value < 0:
            raise ValueError(f'Monthly assumption {name} must be non-negative')
    overhead_hours = sum(monthly[key] for key in (
        'sales_and_partnership_hours', 'administration_hours', 'learning_hours',
        'contingency_hours'))
    if overhead_hours > monthly['founder_available_hours']:
        raise ValueError('Non-delivery hours exceed available founder hours')
    for name, offer in offers.items():
        if any(offer[key] < 0 for key in ('fee', 'founder_delivery_hours', 'direct_cash_cost')):
            raise ValueError(f'Negative offer input in {name}')
        if offer['fee'] <= offer['direct_cash_cost'] or offer['founder_delivery_hours'] <= 0:
            raise ValueError(f'Offer {name} requires positive contribution and hours')
    for key in ('delivery_month_weights', 'direct_cost_month_weights', 'collection_month_weights'):
        weights = offers['pilot'][key]
        if not 1 <= len(weights) <= 6 or any(weight < 0 for weight in weights) or not math.isclose(sum(weights), 1):
            raise ValueError(f'Invalid pilot weights for {key}')
    for name, scenario in inputs['scenarios'].items():
        if {len(values) for values in scenario.values()} != {12}:
            raise ValueError(f'Scenario {name} must contain twelve months for every schedule')
        if any(type(count) is not int or count < 0 for values in scenario.values() for count in values):
            raise ValueError(f'Scenario {name} contains invalid counts')


def weighted(schedule, month_index, weights):
    return sum(schedule[month_index - lag] * weight
               for lag, weight in enumerate(weights)
               if 0 <= month_index - lag < len(schedule))


def calculate(inputs):
    validate(inputs)
    m = inputs['monthly']
    offers = inputs['offers']
    non_delivery = sum(m[key] for key in (
        'sales_and_partnership_hours', 'administration_hours', 'learning_hours'))
    delivery_capacity = m['founder_available_hours'] - non_delivery - m['contingency_hours']
    fixed_requirement = m['fixed_cash_costs'] + m['founder_compensation_requirement']
    units = {}
    for name, offer in offers.items():
        contribution = offer['fee'] - offer['direct_cash_cost']
        count = math.ceil(fixed_requirement / contribution)
        units[name] = {
            'contribution_before_founder_and_fixed': contribution,
            'contribution_margin_percent': round(100 * contribution / offer['fee'], 2),
            'contribution_per_founder_delivery_hour': round(contribution / offer['founder_delivery_hours'], 2),
            'steady_state_units_to_cover_monthly_requirement': count,
            'steady_state_hours_for_those_units': count * offer['founder_delivery_hours'],
            'hours_within_capacity': count * offer['founder_delivery_hours'] <= delivery_capacity,
            'steady_state_client_or_concurrency_limit_permits_break_even_count': (
                count * len(offers['pilot']['delivery_month_weights']) <= m['maximum_active_pilots']
                if name == 'pilot' else count <= m['maximum_care_clients'] if name == 'care' else True),
        }
    results = {'model_version': inputs['model_version'], 'currency': inputs['currency'],
               'status': inputs['status'], 'tax_basis': inputs['tax_basis'],
               'monthly_delivery_capacity_hours': delivery_capacity,
               'monthly_founder_and_fixed_requirement': fixed_requirement,
               'unit_economics': units, 'scenarios': {}}
    for name, scenario in inputs['scenarios'].items():
        discoveries = scenario['discovery_starts']
        pilots = scenario['pilot_starts']
        care = scenario['active_care_clients']
        balance = m['opening_cash']
        minimum_balance = balance
        rows = []
        # Two runoff months collect the final pilot invoices and complete all committed delivery.
        for index in range(12 + max(len(offers['pilot'][key]) for key in ('delivery_month_weights', 'direct_cost_month_weights', 'collection_month_weights')) - 1):
            d = discoveries[index] if index < 12 else 0
            c = care[index] if index < 12 else 0
            starts = pilots[index] if index < 12 else 0
            completions = pilots[index - 1] if 0 <= index - 1 < 12 else 0
            active = starts + completions
            hours = (d * offers['discovery']['founder_delivery_hours']
                     + c * offers['care']['founder_delivery_hours']
                     + weighted(pilots, index, offers['pilot']['delivery_month_weights'])
                     * offers['pilot']['founder_delivery_hours'])
            earned = d * offers['discovery']['fee'] + c * offers['care']['fee'] + completions * offers['pilot']['fee']
            receipts = (d * offers['discovery']['fee'] + c * offers['care']['fee']
                        + weighted(pilots, index, offers['pilot']['collection_month_weights']) * offers['pilot']['fee'])
            cash_direct = (d * offers['discovery']['direct_cash_cost'] + c * offers['care']['direct_cash_cost']
                           + weighted(pilots, index, offers['pilot']['direct_cost_month_weights']) * offers['pilot']['direct_cash_cost'])
            earned_direct = (d * offers['discovery']['direct_cash_cost'] + c * offers['care']['direct_cash_cost']
                             + completions * offers['pilot']['direct_cash_cost'])
            net_cash = receipts - cash_direct - fixed_requirement
            balance += net_cash
            minimum_balance = min(minimum_balance, balance)
            failures = []
            if hours > delivery_capacity:
                failures.append('founder_delivery_hours')
            if active > m['maximum_active_pilots']:
                failures.append('active_pilot_limit')
            if c > m['maximum_care_clients']:
                failures.append('care_client_limit')
            rows.append({
                'month': index + 1, 'runoff_month': index >= 12,
                'discovery_starts': d, 'pilot_starts': starts, 'pilot_acceptances': completions,
                'active_pilots': active, 'active_care_clients': c,
                'founder_delivery_hours': hours,
                'founder_hours_including_non_delivery_and_reserved_buffer': hours + non_delivery + m['contingency_hours'],
                'capacity_failures': failures,
                'earned_revenue': earned, 'earned_direct_cost': earned_direct,
                'contribution_before_founder_and_fixed': earned - earned_direct,
                'operating_surplus_after_founder_requirement_before_tax': earned - earned_direct - fixed_requirement,
                'cash_receipts': receipts, 'cash_direct_cost': cash_direct,
                'founder_and_fixed_cash_requirement': fixed_requirement,
                'net_cash': net_cash, 'closing_cash_from_stated_opening': balance,
            })
        year = rows[:12]
        deficit = max(0, -minimum_balance)
        totals = {key: round(sum(row[key] for row in year), 2) for key in (
            'earned_revenue', 'earned_direct_cost', 'operating_surplus_after_founder_requirement_before_tax',
            'cash_receipts', 'cash_direct_cost', 'net_cash', 'founder_delivery_hours')}
        final = year[-1]
        receivable = max(0, sum(row['earned_revenue'] for row in rows) - sum(row['cash_receipts'] for row in year))
        results['scenarios'][name] = {
            'year_one_totals': totals,
            'maximum_delivery_hours_in_any_month': max(row['founder_delivery_hours'] for row in rows),
            'capacity_failure_months': [row['month'] for row in rows if row['capacity_failures']],
            'first_month_covering_founder_and_fixed_on_earned_basis': next((row['month'] for row in year if row['operating_surplus_after_founder_requirement_before_tax'] >= 0), None),
            'year_end_cash_balance_from_stated_opening': final['closing_cash_from_stated_opening'],
            'runoff_months_keep_fixed_requirements': True,
            'modeled_cash_top_up_to_avoid_negative_balance_including_runoff': round(deficit, 2),
            'proposed_initial_reserve': round(max(deficit, m['reserve_months_fixed_requirements'] * fixed_requirement) + m['contingency_cash'], 2),
            'remaining_collection_after_month_12_for_completed_and_committed_pilots': round(receivable, 2),
            'monthly': rows,
        }
    return results


def main():
    directory = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--inputs', type=Path, default=directory / 'inputs.json')
    parser.add_argument('--output', type=Path, default=directory / 'results.json')
    args = parser.parse_args()
    inputs = json.loads(args.inputs.read_text())
    results = calculate(inputs)
    args.output.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n')
    print(f'Wrote {args.output}')
    for name, result in results['scenarios'].items():
        totals = result['year_one_totals']
        print(f'{name}: earned {totals["earned_revenue"]:,.0f}; surplus {totals["operating_surplus_after_founder_requirement_before_tax"]:,.0f}; '
              f'reserve {result["proposed_initial_reserve"]:,.0f}; capacity flags {result["capacity_failure_months"]}')


if __name__ == '__main__':
    main()
