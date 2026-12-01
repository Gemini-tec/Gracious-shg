from django.contrib import admin

from .models import Loan, LoanRepayment


@admin.register(Loan)
class LoanAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'member',
        'amount',
        'repayment_amount',
        'status',
        'issued_at',
        'due_date',
    )

    list_filter = (
        'status',
        'issued_at',
        'due_date',
    )

    search_fields = (
        'member__membership_number',
    )


@admin.register(LoanRepayment)
class LoanRepaymentAdmin(admin.ModelAdmin):
    list_display = (
        'loan',
        'amount',
        'payment_reference',
        'created_at',
    )

    list_filter = (
        'created_at',
    )

    search_fields = (
        'loan__member__membership_number',
        'payment_reference',
    )