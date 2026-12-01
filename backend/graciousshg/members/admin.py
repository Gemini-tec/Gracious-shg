from django.contrib import admin
from .models import Member


@admin.register(Member)
class MemberAdmin(admin.ModelAdmin):
    list_display = (
        'membership_number',
        'get_full_name',
        'phone_number',
        'status',
        'joined_at',
    )

    list_filter = ('status',)

    search_fields = (
        'membership_number',
        'phone_number',
        'user__first_name',
        'user__last_name',
        'user__username',
    )

    def get_full_name(self, obj):
        return obj.user.get_full_name()

    get_full_name.short_description = 'Name'