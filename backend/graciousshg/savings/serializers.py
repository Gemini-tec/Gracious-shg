from rest_framework import serializers

from .models import Savings


class SavingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Savings
        fields = [
            'id',
            'amount',
            'payment_reference',
            'description',
            'created_at',
        ]