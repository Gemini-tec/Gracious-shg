from decimal import Decimal

from django.db.models import Count, Sum

from members.models import Member
from savings.models import Savings
from loans.models import Loan, LoanRepayment
from payments.models import Payment
from transactions.models import Transaction


def _money(value):
    if value is None:
        return 0.0

    return float(
        Decimal(value).quantize(
            Decimal('0.01')
        )
    )


def get_admin_dashboard_summary():
    active_members = Member.objects.filter(
        status='active'
    ).count()

    pending_members = Member.objects.filter(
        status='pending'
    ).count()

    inactive_members = Member.objects.filter(
        status='inactive'
    ).count()

    total_savings = Savings.objects.aggregate(
        total=Sum('amount')
    )['total']

    total_loans = Loan.objects.count()

    active_loans = Loan.objects.filter(
        status='active'
    ).count()

    pending_loans = Loan.objects.filter(
        status='pending'
    ).count()

    completed_loans = Loan.objects.filter(
        status='completed'
    ).count()

    rejected_loans = Loan.objects.filter(
        status='rejected'
    ).count()

    total_loan_amount = Loan.objects.aggregate(
        total=Sum('amount')
    )['total']

    total_repayment_expected = Loan.objects.aggregate(
        total=Sum('repayment_amount')
    )['total']

    total_repayments = LoanRepayment.objects.aggregate(
        total=Sum('amount')
    )['total']

    pending_payments = Payment.objects.filter(
        status='pending'
    ).count()

    completed_payments = Payment.objects.filter(
        status='completed'
    ).count()

    failed_payments = Payment.objects.filter(
        status='failed'
    ).count()

    return {
        'members': {
            'active': active_members,
            'pending': pending_members,
            'inactive': inactive_members,
            'total': (
                active_members
                + pending_members
                + inactive_members
            ),
        },
        'savings': {
            'total': _money(total_savings),
        },
        'loans': {
            'total': total_loans,
            'active': active_loans,
            'pending': pending_loans,
            'completed': completed_loans,
            'rejected': rejected_loans,
            'principal_disbursed': _money(
                total_loan_amount
            ),
            'repayment_expected': _money(
                total_repayment_expected
            ),
            'repayments_received': _money(
                total_repayments
            ),
            'outstanding': _money(
                (
                    total_repayment_expected or Decimal('0')
                ) - (
                    total_repayments or Decimal('0')
                )
            ),
        },
        'payments': {
            'pending': pending_payments,
            'completed': completed_payments,
            'failed': failed_payments,
            'total': (
                pending_payments
                + completed_payments
                + failed_payments
            ),
        },
    }


def get_admin_members_summary():
    members = Member.objects.values(
        'status'
    ).annotate(
        count=Count('id')
    )

    summary = {
        'total': Member.objects.count(),
        'active': 0,
        'inactive': 0,
        'pending': 0,
    }

    for item in members:
        status = item['status']

        if status in summary:
            summary[status] = item['count']

    return summary


def search_admin_members(query):
    query = (query or '').strip()

    if not query:
        return {
            'query': query,
            'results': [],
        }

    members = Member.objects.select_related(
        'user'
    ).filter(
        membership_number__iexact=query
    )[:10]

    if not members:
        members = Member.objects.select_related(
            'user'
        ).filter(
            user__first_name__icontains=query
        )[:10]

    if not members:
        members = Member.objects.select_related(
            'user'
        ).filter(
            user__last_name__icontains=query
        )[:10]

    if not members:
        members = Member.objects.select_related(
            'user'
        ).filter(
            user__first_name__icontains=query
        ).filter(
            user__last_name__icontains=query
        )[:10]

    results = []

    for member in members:
        results.append({
            'membership_number': member.membership_number,
            'name': member.user.get_full_name(),
            'phone_number': member.phone_number,
            'status': member.status,
            'joined_at': (
                member.joined_at.isoformat()
                if member.joined_at
                else None
            ),
        })

    return {
        'query': query,
        'results': results,
    }


def get_admin_savings_summary():
    total = Savings.objects.aggregate(
        total=Sum('amount')
    )['total']

    entries = Savings.objects.count()

    members_with_savings = Savings.objects.values(
        'member'
    ).distinct().count()

    return {
        'total_savings': _money(total),
        'entries': entries,
        'members_with_savings': members_with_savings,
    }


def get_admin_loans_summary():
    loans = Loan.objects.all()

    principal = loans.aggregate(
        total=Sum('amount')
    )['total']

    expected = loans.aggregate(
        total=Sum('repayment_amount')
    )['total']

    repayments = LoanRepayment.objects.aggregate(
        total=Sum('amount')
    )['total']

    outstanding = (
        expected or Decimal('0')
    ) - (
        repayments or Decimal('0')
    )

    status_counts = {
        'pending': loans.filter(
            status='pending'
        ).count(),
        'active': loans.filter(
            status='active'
        ).count(),
        'completed': loans.filter(
            status='completed'
        ).count(),
        'rejected': loans.filter(
            status='rejected'
        ).count(),
    }

    return {
        'total_loans': loans.count(),
        'status': status_counts,
        'principal_disbursed': _money(principal),
        'repayment_expected': _money(expected),
        'repayments_received': _money(repayments),
        'outstanding': _money(outstanding),
    }


def get_admin_payments_summary():
    summary = {}

    for status in (
        'pending',
        'completed',
        'failed',
    ):
        queryset = Payment.objects.filter(
            status=status
        )

        summary[status] = {
            'count': queryset.count(),
            'amount': _money(
                queryset.aggregate(
                    total=Sum('amount')
                )['total']
            ),
        }

    purposes = {}

    for purpose in (
        'savings',
        'loan',
        'membership',
    ):
        queryset = Payment.objects.filter(
            purpose=purpose
        )

        purposes[purpose] = {
            'count': queryset.count(),
            'amount': _money(
                queryset.aggregate(
                    total=Sum('amount')
                )['total']
            ),
        }

    return {
        'statuses': summary,
        'purposes': purposes,
        'total': Payment.objects.count(),
    }


def get_admin_transactions_summary(limit=10):
    transactions = Transaction.objects.select_related(
        'member',
        'member__user',
    ).order_by(
        '-created_at'
    )[:limit]

    results = []

    for transaction in transactions:
        results.append({
            'reference': transaction.reference,
            'membership_number': (
                transaction.member.membership_number
            ),
            'member_name': (
                transaction.member.user.get_full_name()
            ),
            'type': transaction.transaction_type,
            'amount': _money(transaction.amount),
            'status': transaction.status,
            'description': transaction.description,
            'created_at': (
                transaction.created_at.isoformat()
                if transaction.created_at
                else None
            ),
        })

    return {
        'total_transactions': Transaction.objects.count(),
        'recent': results,
    }
