from django.urls import path


from .views import (
    CsrfTokenView,
    LoginView,
    LogoutView,
    MemberDashboardView,
    MemberProfileView,
    PasswordResetConfirmView,
    PasswordResetRequestView,
    RegistrationView,
    VerifyOTPView,
)


urlpatterns = [
    path('csrf/', CsrfTokenView.as_view(), name='csrf-token'),

    path('login/', LoginView.as_view(), name='member-login'),

    path('logout/', LogoutView.as_view(), name='member-logout'),

    path('profile/', MemberProfileView.as_view(), name='member-profile'),

    path('dashboard/', MemberDashboardView.as_view(), name='member-dashboard'),

    path('register/', RegistrationView.as_view(), name='member-register'),

    path('verify-otp/', VerifyOTPView.as_view(), name='verify-otp'),

    path(
        'password-reset/',
        PasswordResetRequestView.as_view(),
        name='password-reset'
    ),

    path(
        'password-reset/confirm/',
        PasswordResetConfirmView.as_view(),
        name='password-reset-confirm'
    ),
]