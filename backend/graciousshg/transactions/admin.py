from django.contrib import admin

from .models import Transaction


@admin.register(Transaction)
class TransactionAdmin(admin.ModelAdmin):
    list_display = (
        'reference',
        'member',
        'transaction_type',
        'amount',
        'status',
        'created_at',
    )

    list_filter = (
        'transaction_type',
        'status',
        'created_at',
    )

    search_fields = (
        'reference',
        'member__membership_number',
    )