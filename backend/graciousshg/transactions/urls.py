from django.urls import path

from .views import MemberTransactionsView


urlpatterns = [
    path('', MemberTransactionsView.as_view(), name='member-transactions'),
]