from decimal import Decimal
import re

from rest_framework import serializers

from .models import Payment


class PaymentSerializer(serializers.ModelSerializer):
    purpose_display = serializers.CharField(
        source='get_purpose_display',
        read_only=True
    )

    status_display = serializers.CharField(
        source='get_status_display',
        read_only=True
    )

    class Meta:
        model = Payment
        fields = [
            'id',
            'purpose',
            'purpose_display',
            'loan',
            'amount',
            'phone_number',
            'status',
            'status_display',
            'merchant_request_id',
            'checkout_request_id',
            'mpesa_receipt_number',
            'created_at',
            'updated_at',
        ]

    def validate_amount(self, value):
        if value <= Decimal('0'):
            raise serializers.ValidationError(
                'Payment amount must be greater than zero.'
            )

        if value.as_tuple().exponent < -2:
            raise serializers.ValidationError(
                'Payment amount cannot have more than 2 decimal places.'
            )

        return value

    def validate_phone_number(self, value):
        value = str(value).strip()

        if not re.fullmatch(
            r'(?:2547\d{8}|2541\d{8})',
            value
        ):
            raise serializers.ValidationError(
                'Enter a valid Kenyan M-Pesa number in the format 2547XXXXXXXX or 2541XXXXXXXX.'
            )

        return value

    def validate(self, attrs):
        purpose = attrs.get('purpose')
        loan = attrs.get('loan')
        amount = attrs.get('amount')

        member = self.context['request'].user.member

        existing_pending_payment = Payment.objects.filter(
            member=member,
            status='pending'
        ).exists()

        if existing_pending_payment:
            raise serializers.ValidationError({
                'detail': (
                    'You already have a pending payment. '
                    'Please complete it before starting another payment.'
                )
            })

        if purpose == 'loan':
            if not loan:
                raise serializers.ValidationError({
                    'loan': (
                        'A loan is required for loan repayment.'
                    )
                })

            if loan.member_id != member.id:
                raise serializers.ValidationError({
                    'loan': (
                        'You can only repay your own loan.'
                    )
                })

            if loan.status != 'active':
                raise serializers.ValidationError({
                    'loan': (
                        'Only active loans can receive repayments.'
                    )
                })

            total_repaid = sum(
                repayment.amount
                for repayment in loan.repayments.all()
            )

            outstanding_balance = (
                loan.repayment_amount - total_repaid
            )

            if outstanding_balance <= Decimal('0'):
                raise serializers.ValidationError({
                    'loan': (
                        'This loan has already been fully repaid.'
                    )
                })

            if amount > outstanding_balance:
                raise serializers.ValidationError({
                    'amount': (
                        'Payment amount cannot be greater than '
                        f'the outstanding balance of '
                        f'{outstanding_balance:.2f}.'
                    )
                })

        elif purpose in [
            'savings',
            'membership'
        ]:
            if loan:
                raise serializers.ValidationError({
                    'loan': (
                        'A loan can only be selected for loan repayment.'
                    )
                })

        return attrs