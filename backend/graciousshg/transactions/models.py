from django.db import models

from members.models import Member


class Transaction(models.Model):
    TRANSACTION_TYPES = [
        ('savings', 'Savings'),
        ('loan_repayment', 'Loan Repayment'),
        ('membership_fee', 'Membership Fee'),
        ('other', 'Other'),
    ]

    TRANSACTION_STATUS = [
        ('pending', 'Pending'),
        ('completed', 'Completed'),
        ('failed', 'Failed'),
    ]

    member = models.ForeignKey(
        Member,
        on_delete=models.CASCADE,
        related_name='transactions'
    )

    transaction_type = models.CharField(
        max_length=30,
        choices=TRANSACTION_TYPES
    )

    amount = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    reference = models.CharField(
        max_length=100,
        unique=True
    )

    description = models.CharField(
        max_length=255,
        blank=True
    )

    status = models.CharField(
        max_length=20,
        choices=TRANSACTION_STATUS,
        default='pending'
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return (
            f'{self.reference} - '
            f'{self.member.membership_number} - '
            f'KSh {self.amount}'
        )