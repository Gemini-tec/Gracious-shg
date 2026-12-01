from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.db.models import Sum

from rest_framework import serializers

from .models import Member


class MemberSerializer(serializers.ModelSerializer):
    full_name = serializers.SerializerMethodField()

    class Meta:
        model = Member
        fields = [
            'id',
            'membership_number',
            'full_name',
            'phone_number',
            'status',
            'joined_at',
        ]

    def get_full_name(self, obj):
        return obj.user.get_full_name()


class LoginSerializer(serializers.Serializer):
    membership_number = serializers.CharField()

    password = serializers.CharField(
        write_only=True,
        style={'input_type': 'password'}
    )

    def validate(self, attrs):
        membership_number = attrs.get('membership_number')
        password = attrs.get('password')

        try:
            member = Member.objects.select_related('user').get(
                membership_number=membership_number
            )
        except Member.DoesNotExist:
            raise serializers.ValidationError(
                'Invalid membership number or password.'
            )

        user = authenticate(
            username=member.user.username,
            password=password
        )

        if user is None:
            raise serializers.ValidationError(
                'Invalid membership number or password.'
            )

        if not user.is_active:
            raise serializers.ValidationError(
                'This account is inactive.'
            )

        if member.status != 'active':
            raise serializers.ValidationError(
                'Your membership account is not active.'
            )

        attrs['user'] = user
        attrs['member'] = member

        return attrs


class RegistrationSerializer(serializers.Serializer):
    full_name = serializers.CharField(
        max_length=150
    )

    username = serializers.CharField(
        max_length=150
    )

    email = serializers.EmailField()

    national_id = serializers.CharField(
        max_length=20
    )

    phone_number = serializers.CharField(
        max_length=20
    )

    password = serializers.CharField(
        write_only=True,
        style={'input_type': 'password'}
    )

    confirm_password = serializers.CharField(
        write_only=True,
        style={'input_type': 'password'}
    )

    def validate_username(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError(
                'This username is already in use.'
            )

        return value

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError(
                'This email address is already registered.'
            )

        return value

    def validate_national_id(self, value):
        if Member.objects.filter(national_id=value).exists():
            raise serializers.ValidationError(
                'This National ID is already registered.'
            )

        return value

    def validate_phone_number(self, value):
        if Member.objects.filter(phone_number=value).exists():
            raise serializers.ValidationError(
                'This phone number is already registered.'
            )

        return value

    def validate(self, attrs):
        if attrs['password'] != attrs['confirm_password']:
            raise serializers.ValidationError({
                'confirm_password': 'Passwords do not match.'
            })

        return attrs


class PasswordResetRequestSerializer(serializers.Serializer):
    account = serializers.CharField(
        max_length=150
    )


class PasswordResetConfirmSerializer(serializers.Serializer):
    membership_number = serializers.CharField()

    otp = serializers.CharField(
        min_length=6,
        max_length=6
    )

    password = serializers.CharField(
        write_only=True,
        min_length=8,
        style={'input_type': 'password'}
    )

    confirm_password = serializers.CharField(
        write_only=True,
        min_length=8,
        style={'input_type': 'password'}
    )

    def validate(self, attrs):
        if attrs['password'] != attrs['confirm_password']:
            raise serializers.ValidationError({
                'confirm_password': 'Passwords do not match.'
            })

        return attrs


class DashboardSerializer(serializers.ModelSerializer):
    full_name = serializers.SerializerMethodField()
    total_savings = serializers.SerializerMethodField()
    total_loans = serializers.SerializerMethodField()
    active_loans = serializers.SerializerMethodField()
    outstanding_balance = serializers.SerializerMethodField()

    class Meta:
        model = Member
        fields = [
            'id',
            'membership_number',
            'full_name',
            'phone_number',
            'status',
            'joined_at',
            'total_savings',
            'total_loans',
            'active_loans',
            'outstanding_balance',
        ]

    def get_full_name(self, obj):
        return obj.user.get_full_name()

    def get_total_savings(self, obj):
        total = obj.savings.aggregate(
            total=Sum('amount')
        )['total']

        return total or 0

    def get_total_loans(self, obj):
        return obj.loans.count()

    def get_active_loans(self, obj):
        return obj.loans.filter(
            status='active'
        ).count()

    def get_outstanding_balance(self, obj):
        total = 0

        loans = obj.loans.filter(
            status='active'
        ).prefetch_related('repayments')

        for loan in loans:
            total_repaid = sum(
                repayment.amount
                for repayment in loan.repayments.all()
            )

            balance = loan.repayment_amount - total_repaid

            if balance > 0:
                total += balance

        return total