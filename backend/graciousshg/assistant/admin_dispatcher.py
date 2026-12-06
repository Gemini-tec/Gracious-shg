import re

from .admin_tools import (
    get_admin_dashboard_summary,
    get_admin_members_summary,
    get_admin_savings_summary,
    get_admin_loans_summary,
    get_admin_payments_summary,
    get_admin_transactions_summary,
    search_admin_members,
)


ADMIN_READ_ONLY_TOOLS = {
    'dashboard_summary',
    'members_summary',
    'member_search',
    'savings_summary',
    'loans_summary',
    'payments_summary',
    'transactions_summary',
}


def _extract_membership_number(message):
    match = re.search(
        r'\bGRAC\d+\b',
        message or '',
        re.IGNORECASE,
    )

    if not match:
        return None

    return match.group(0).upper()


def _normalise_message(message):
    return ' '.join(
        (message or '').strip().lower().split()
    )


def dispatch_admin_message(message):
    """
    Route an administrator's natural-language request
    to an approved read-only administrative tool.
    """

    message = _normalise_message(message)

    if not message:
        return {
            'tool': 'none',
            'data': {},
        }

    membership_number = _extract_membership_number(
        message
    )

    if membership_number:
        return {
            'tool': 'member_search',
            'data': search_admin_members(
                membership_number
            ),
        }

    if any(
        phrase in message
        for phrase in (
            'dashboard',
            'overall',
            'overall summary',
            'group summary',
            'how is the group doing',
            'financial position',
            'financial summary',
            'summary of the group',
        )
    ):
        return {
            'tool': 'dashboard_summary',
            'data': get_admin_dashboard_summary(),
        }

    if any(
        phrase in message
        for phrase in (
            'member count',
            'member counts',
            'how many members',
            'how many active members',
            'members do we have',
            'membership summary',
            'membership numbers',
            'members summary',
        )
    ):
        return {
            'tool': 'members_summary',
            'data': get_admin_members_summary(),
        }

    if any(
        phrase in message
        for phrase in (
            'saving',
            'savings',
            'saved',
            'how much has the group saved',
            'total savings',
        )
    ):
        return {
            'tool': 'savings_summary',
            'data': get_admin_savings_summary(),
        }

    if any(
        phrase in message
        for phrase in (
            'loan',
            'loans',
            'loan portfolio',
            'outstanding loan',
            'outstanding loans',
            'borrowed',
            'repayment',
            'repayments',
        )
    ):
        return {
            'tool': 'loans_summary',
            'data': get_admin_loans_summary(),
        }

    if any(
        phrase in message
        for phrase in (
            'payment',
            'payments',
            'pending payment',
            'pending payments',
            'failed payment',
            'failed payments',
            'payment status',
            'mpesa payment',
        )
    ):
        return {
            'tool': 'payments_summary',
            'data': get_admin_payments_summary(),
        }

    if any(
        phrase in message
        for phrase in (
            'transaction',
            'transactions',
            'recent transactions',
            'latest transactions',
            'transaction history',
        )
    ):
        return {
            'tool': 'transactions_summary',
            'data': get_admin_transactions_summary(),
        }

    return {
        'tool': 'none',
        'data': {},
    }
