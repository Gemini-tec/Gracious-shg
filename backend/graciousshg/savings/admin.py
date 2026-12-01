from django.contrib import admin

from .models import Savings


@admin.register(Savings)
class SavingsAdmin(admin.ModelAdmin):
    list_display = (
        'member',
        'amount',
        'payment_reference',
        'created_at',
    )

    list_filter = (
        'created_at',
    )

    search_fields = (
        'member__membership_number',
        'payment_reference',
    )