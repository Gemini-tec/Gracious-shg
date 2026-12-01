from django.db import models
from django.contrib.auth.models import User


class Member(models.Model):
    MEMBERSHIP_STATUS = [
        ('active', 'Active'),
        ('inactive', 'Inactive'),
        ('pending', 'Pending'),
    ]

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='member'
    )

    membership_number = models.CharField(
        max_length=50,
        unique=True
    )

    phone_number = models.CharField(
        max_length=20,
        unique=True,
    )

    national_id = models.CharField(
        max_length=20,
        unique=True,
    )

    status = models.CharField(
        max_length=20,
        choices=MEMBERSHIP_STATUS,
        default='pending'
    )

    joined_at = models.DateField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def save(self, *args, **kwargs):
        if not self.membership_number:
            last_member = Member.objects.order_by('-id').first()

            if last_member and last_member.membership_number.startswith('GRAC'):
                last_number = int(last_member.membership_number[4:])
                next_number = last_number + 1
            else:
                next_number = 1

            self.membership_number = f'GRAC{next_number:03d}'

        super().save(*args, **kwargs)

    def __str__(self):
        return f'{self.membership_number} - {self.user.get_full_name()}'


class MemberOTP(models.Model):
    member = models.ForeignKey(
        Member,
        on_delete=models.CASCADE,
        related_name='otps'
    )

    code = models.CharField(
        max_length=6
    )

    expires_at = models.DateTimeField()

    is_used = models.BooleanField(
        default=False
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f'OTP - {self.member.membership_number}'