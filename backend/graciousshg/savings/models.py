from django.db import models

from members.models import Member


class Savings(models.Model):
    member = models.ForeignKey(
        Member,
        on_delete=models.CASCADE,
        related_name='savings'
    )

    amount = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    payment_reference = models.CharField(
        max_length=100,
        blank=True,
        null=True
    )

    description = models.CharField(
        max_length=255,
        blank=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return (
            f'{self.member.membership_number} - '
            f'KSh {self.amount}'
        )