from django.urls import path

from .views import MemberLoansView


urlpatterns = [
    path('', MemberLoansView.as_view(), name='member-loans'),
]