import json
from collections import defaultdict
from datetime import timedelta

from django import template
from django.db.models import Sum
from django.utils import timezone

from members.models import Member
from savings.models import Savings
from loans.models import Loan, LoanRepayment
from payments.models import Payment
from transactions.models import Transaction


register = template.Library()


@register.simple_tag
def get_admin_dashboard_data():
    today = timezone.localdate()

    # ---------------------------------------------------------
    # KPI DATA
    # ---------------------------------------------------------

    active_members = Member.objects.filter(status='active').count()

    total_savings = (
        Savings.objects.aggregate(total=Sum('amount'))['total']
        or 0
    )

    active_loans = Loan.objects.filter(status='active').count()

    outstanding_balance = 0

    for loan in Loan.objects.filter(status='active'):
        total_repaid = (
            LoanRepayment.objects.filter(loan=loan)
            .aggregate(total=Sum('amount'))['total']
            or 0
        )

        balance = loan.repayment_amount - total_repaid

        if balance > 0:
            outstanding_balance += balance

    completed_payments = Payment.objects.filter(
        status='completed'
    ).count()

    pending_payments = Payment.objects.filter(
        status='pending'
    ).count()

    # ---------------------------------------------------------
    # FINANCIAL OVERVIEW
    # Last 12 months
    # ---------------------------------------------------------

    monthly_labels = []
    savings_data = []
    repayments_data = []

    current_month = today.replace(day=1)

    for month_offset in range(11, -1, -1):
        month_start = current_month

        for _ in range(month_offset):
            month_start = (
                month_start - timedelta(days=1)
            ).replace(day=1)

        if month_start.month == 12:
            next_month = month_start.replace(
                year=month_start.year + 1,
                month=1,
                day=1,
            )
        else:
            next_month = month_start.replace(
                month=month_start.month + 1,
                day=1,
            )

        savings_total = (
            Savings.objects.filter(
                created_at__gte=month_start,
                created_at__lt=next_month,
            ).aggregate(total=Sum('amount'))['total']
            or 0
        )

        repayment_total = (
            LoanRepayment.objects.filter(
                created_at__gte=month_start,
                created_at__lt=next_month,
            ).aggregate(total=Sum('amount'))['total']
            or 0
        )

        monthly_labels.append(
            month_start.strftime('%b')
        )

        savings_data.append(
            float(savings_total)
        )

        repayments_data.append(
            float(repayment_total)
        )

    # ---------------------------------------------------------
    # PAYMENT STATUS
    # ---------------------------------------------------------

    payment_status_data = {
        'completed': Payment.objects.filter(
            status='completed'
        ).count(),

        'pending': Payment.objects.filter(
            status='pending'
        ).count(),

        'failed': Payment.objects.filter(
            status='failed'
        ).count(),
    }

    # ---------------------------------------------------------
    # LOAN STATUS
    # ---------------------------------------------------------

    loan_status_data = {
        'active': Loan.objects.filter(
            status='active'
        ).count(),

        'pending': Loan.objects.filter(
            status='pending'
        ).count(),

        'completed': Loan.objects.filter(
            status='completed'
        ).count(),

        'rejected': Loan.objects.filter(
            status='rejected'
        ).count(),
    }

    # ---------------------------------------------------------
    # MEMBER STATUS
    # ---------------------------------------------------------

    member_status_data = {
        'active': Member.objects.filter(
            status='active'
        ).count(),

        'pending': Member.objects.filter(
            status='pending'
        ).count(),

        'inactive': Member.objects.filter(
            status='inactive'
        ).count(),
    }

    # ---------------------------------------------------------
    # RECENT ACTIVITY
    # ---------------------------------------------------------

    recent_transactions = Transaction.objects.select_related(
        'member'
    ).order_by('-created_at')[:8]

    recent_activity = []

    for transaction in recent_transactions:
        recent_activity.append({
            'reference': transaction.reference,
            'member': transaction.member.membership_number,
            'type': transaction.get_transaction_type_display(),
            'amount': float(transaction.amount),
            'status': transaction.status,
            'created_at': timezone.localtime(
                transaction.created_at
            ).strftime('%d %b %Y, %H:%M'),
        })

    # ---------------------------------------------------------
    # RETURN DASHBOARD DATA
    # ---------------------------------------------------------

    return {
        'kpis': {
            'active_members': active_members,
            'total_savings': float(total_savings),
            'active_loans': active_loans,
            'outstanding_balance': float(
                outstanding_balance
            ),
            'completed_payments': completed_payments,
            'pending_payments': pending_payments,
        },

        'financial_overview': {
            'labels': json.dumps(monthly_labels),
            'savings': json.dumps(savings_data),
            'repayments': json.dumps(repayments_data),
        },

        'payment_status': payment_status_data,

        'loan_status': loan_status_data,

        'member_status': member_status_data,

        'recent_activity': recent_activity,
    }
