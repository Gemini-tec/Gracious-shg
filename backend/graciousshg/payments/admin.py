from django.contrib import admin

from .models import Payment


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'get_membership_number',
        'purpose',
        'amount',
        'phone_number',
        'status',
        'mpesa_receipt_number',
        'created_at',
    )

    list_filter = (
        'purpose',
        'status',
        'created_at',
    )

    search_fields = (
        'member__membership_number',
        'member__user__first_name',
        'member__user__last_name',
        'member__user__username',
        'phone_number',
        'merchant_request_id',
        'checkout_request_id',
        'mpesa_receipt_number',
    )

    readonly_fields = (
        'merchant_request_id',
        'checkout_request_id',
        'mpesa_receipt_number',
        'created_at',
        'updated_at',
    )

    ordering = (
        '-created_at',
    )

    list_per_page = 25

    def get_membership_number(self, obj):
        return obj.member.membership_number

    get_membership_number.short_description = 'Member'