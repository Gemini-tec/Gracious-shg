import secrets
from datetime import timedelta

from django.utils import timezone

from .models import Member, MemberOTP


def generate_otp(member):
    MemberOTP.objects.filter(
        member=member,
        is_used=False
    ).update(
        is_used=True
    )

    code = f'{secrets.randbelow(1000000):06d}'

    otp = MemberOTP.objects.create(
        member=member,
        code=code,
        expires_at=timezone.now() + timedelta(minutes=10)
    )

    return otp


def verify_otp(member, code):
    otp = MemberOTP.objects.filter(
        member=member,
        is_used=False
    ).order_by('-created_at').first()

    if not otp:
        return False, 'No valid OTP found.'

    if timezone.now() > otp.expires_at:
        otp.is_used = True
        otp.save(update_fields=['is_used'])

        return False, 'This OTP has expired.'

    if otp.code != code:
        return False, 'Invalid OTP.'

    otp.is_used = True
    otp.save(update_fields=['is_used'])

    member.status = 'active'
    member.save(update_fields=['status', 'updated_at'])

    return True, 'OTP verified successfully.'