from rest_framework import serializers

from .models import Loan, LoanRepayment


class LoanRepaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = LoanRepayment
        fields = [
            'id',
            'amount',
            'payment_reference',
            'description',
            'created_at',
        ]


class LoanSerializer(serializers.ModelSerializer):
    total_repaid = serializers.SerializerMethodField()
    outstanding_balance = serializers.SerializerMethodField()

    class Meta:
        model = Loan
        fields = [
            'id',
            'amount',
            'interest_rate',
            'repayment_amount',
            'status',
            'issued_at',
            'due_date',
            'created_at',
            'total_repaid',
            'outstanding_balance',
            'repayments',
        ]

    repayments = LoanRepaymentSerializer(
        many=True,
        read_only=True
    )

    def get_total_repaid(self, obj):
        return sum(
            repayment.amount
            for repayment in obj.repayments.all()
        )

    def get_outstanding_balance(self, obj):
        total_repaid = self.get_total_repaid(obj)

        balance = obj.repayment_amount - total_repaid

        if balance < 0:
            return 0

        return balance