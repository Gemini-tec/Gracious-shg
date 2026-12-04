from members.models import Member


def get_my_profile(user):
    member = (
        Member.objects
        .select_related('user')
        .filter(user=user)
        .first()
    )

    if member is None:
        return None

    return {
        'membership_number': member.membership_number,
        'full_name': member.user.get_full_name(),
        'phone_number': member.phone_number,
        'status': member.status,
        'joined_at': member.joined_at,
    }


def get_my_savings(user):
    member = (
        Member.objects
        .filter(user=user)
        .first()
    )

    if member is None:
        return None

    return [
        {
            'amount': str(saving.amount),
            'payment_reference': saving.payment_reference,
            'description': saving.description,
            'created_at': saving.created_at.isoformat(),
        }
        for saving in member.savings.all()
    ]


def get_my_loans(user):
    from loans.models import Loan
    from loans.serializers import LoanSerializer

    member = (
        Member.objects
        .filter(user=user)
        .first()
    )

    if member is None:
        return None

    loans = (
        Loan.objects
        .filter(member=member)
        .prefetch_related('repayments')
    )

    data = LoanSerializer(
        loans,
        many=True
    ).data

    for loan in data:
        loan['amount'] = str(loan['amount'])
        loan['interest_rate'] = str(loan['interest_rate'])
        loan['repayment_amount'] = str(loan['repayment_amount'])
        loan['total_repaid'] = str(loan['total_repaid'])
        loan['outstanding_balance'] = str(
            loan['outstanding_balance']
        )

        for repayment in loan['repayments']:
            repayment['amount'] = str(
                repayment['amount']
            )

    return data

def get_my_payments(user):
    from payments.models import Payment
    from payments.serializers import PaymentSerializer

    member = (
        Member.objects
        .filter(user=user)
        .first()
    )

    if member is None:
        return None

    payments = (
        Payment.objects
        .filter(member=member)
        .select_related('loan')
    )

    data = PaymentSerializer(
        payments,
        many=True
    ).data

    for payment in data:
        payment['amount'] = str(
            payment['amount']
        )

    return data

def get_my_transactions(user):
    from transactions.models import Transaction
    from transactions.serializers import TransactionSerializer

    member = (
        Member.objects
        .filter(user=user)
        .first()
    )

    if member is None:
        return None

    transactions = (
        Transaction.objects
        .filter(member=member)
    )

    data = TransactionSerializer(
        transactions,
        many=True
    ).data

    for transaction in data:
        transaction['amount'] = str(
            transaction['amount']
        )

    return data