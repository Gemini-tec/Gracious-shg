from django.db import models

from members.models import Member
from loans.models import Loan


class Payment(models.Model):
    PAYMENT_PURPOSE = [
        ('savings', 'Savings'),
        ('loan', 'Loan Repayment'),
        ('membership', 'Membership Fee'),
    ]

    PAYMENT_STATUS = [
        ('pending', 'Pending'),
        ('completed', 'Completed'),
        ('failed', 'Failed'),
    ]

    member = models.ForeignKey(
        Member,
        on_delete=models.CASCADE,
        related_name='payments'
    )

    purpose = models.CharField(
        max_length=20,
        choices=PAYMENT_PURPOSE
    )

    loan = models.ForeignKey(
        Loan,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='payments'
    )

    amount = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    phone_number = models.CharField(
        max_length=20
    )

    status = models.CharField(
        max_length=20,
        choices=PAYMENT_STATUS,
        default='pending'
    )

    merchant_request_id = models.CharField(
        max_length=100,
        blank=True,
        null=True
    )

    checkout_request_id = models.CharField(
        max_length=100,
        blank=True,
        null=True
    )

    mpesa_receipt_number = models.CharField(
        max_length=100,
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def __str__(self):
        return (
            f'{self.member.membership_number} - '
            f'{self.purpose} - '
            f'KSh {self.amount}'
        )