from django.urls import path

from . import views


urlpatterns = [
    path('', views.MemberPaymentsView.as_view(), name='member-payments'),

    path('<int:payment_id>/', views.MemberPaymentDetailView.as_view(), name='member-payment-detail'),
]