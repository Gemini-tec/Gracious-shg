from django.urls import path

from .views import MemberSavingsView


urlpatterns = [
    path('', MemberSavingsView.as_view(), name='member-savings' ),
]