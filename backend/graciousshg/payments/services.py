from django.db import transaction

from loans.models import LoanRepayment
from savings.models import Savings
from transactions.models import Transaction

from .models import Payment


def complete_payment(
    payment,
    mpesa_receipt_number
):
    with transaction.atomic():

        payment = (
            Payment.objects
            .select_for_update()
            .select_related('member')
            .get(id=payment.id)
        )

        if payment.status == 'completed':
            return payment

        if not mpesa_receipt_number:
            raise ValueError(
                'M-Pesa receipt number is required.'
            )

        payment.mpesa_receipt_number = (
            mpesa_receipt_number
        )

        payment.status = 'completed'

        payment.save(
            update_fields=[
                'mpesa_receipt_number',
                'status',
                'updated_at'
            ]
        )

        if payment.purpose == 'savings':

            Savings.objects.get_or_create(
                payment_reference=mpesa_receipt_number,
                defaults={
                    'member': payment.member,
                    'amount': payment.amount,
                    'description': 'M-Pesa savings payment',
                }
            )

            transaction_type = 'savings'
            transaction_description = (
                'M-Pesa payment - Savings'
            )

        elif payment.purpose == 'loan':

            if not payment.loan:
                raise ValueError(
                    'Loan is missing from payment.'
                )

            loan = payment.loan

            LoanRepayment.objects.get_or_create(
                payment_reference=mpesa_receipt_number,
                defaults={
                    'loan': loan,
                    'amount': payment.amount,
                    'description': 'M-Pesa loan repayment',
                }
            )

            total_repaid = sum(
                repayment.amount
                for repayment in loan.repayments.all()
            )

            if total_repaid >= loan.repayment_amount:
                loan.status = 'completed'

                loan.save(
                    update_fields=[
                        'status',
                        'updated_at'
                    ]
                )

            transaction_type = 'loan_repayment'
            transaction_description = (
                'M-Pesa payment - Loan Repayment'
            )

        elif payment.purpose == 'membership':

            transaction_type = 'membership_fee'
            transaction_description = (
                'M-Pesa payment - Membership Fee'
            )

        else:

            transaction_type = 'other'
            transaction_description = (
                'M-Pesa payment'
            )

        Transaction.objects.get_or_create(
            reference=mpesa_receipt_number,
            defaults={
                'member': payment.member,
                'transaction_type': transaction_type,
                'amount': payment.amount,
                'description': transaction_description,
                'status': 'completed',
            }
        )

        return payment