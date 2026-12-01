from django.contrib.auth import login, logout
from django.contrib.auth.models import User
from django.db import transaction
from django.middleware.csrf import get_token
from django.utils import timezone

from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Member
from .otp import generate_otp, verify_otp

from .serializers import (
    DashboardSerializer,
    LoginSerializer,
    MemberSerializer,
    PasswordResetConfirmSerializer,
    PasswordResetRequestSerializer,
    RegistrationSerializer,
)


class CsrfTokenView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        return Response({
            'csrfToken': get_token(request)
        })


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = LoginSerializer(
            data=request.data
        )

        if not serializer.is_valid():
            return Response(
                serializer.errors,
                status=400
            )

        user = serializer.validated_data['user']
        member = serializer.validated_data['member']

        login(request, user)

        return Response({
            'message': 'Login successful.',
            'member': MemberSerializer(member).data,
        })


class RegistrationView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegistrationSerializer(
            data=request.data
        )

        if not serializer.is_valid():
            return Response(
                serializer.errors,
                status=400
            )

        data = serializer.validated_data

        with transaction.atomic():
            user = User.objects.create_user(
                username=data['username'],
                email=data['email'],
                password=data['password'],
                first_name=data['full_name'],
            )

            member = Member.objects.create(
                user=user,
                phone_number=data['phone_number'],
                national_id=data['national_id'],
                status='pending',
            )

            otp = generate_otp(member)

        return Response({
            'message': (
                'Registration successful. '
                'Please verify your account.'
            ),
            'membership_number': member.membership_number,
            'status': member.status,
            'otp': otp.code,
        }, status=201)


class VerifyOTPView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        membership_number = request.data.get(
            'membership_number'
        )

        code = request.data.get(
            'otp'
        )

        if not membership_number or not code:
            return Response(
                {
                    'detail': (
                        'Membership number and OTP are required.'
                    )
                },
                status=400
            )

        try:
            member = Member.objects.get(
                membership_number=membership_number
            )

        except Member.DoesNotExist:
            return Response(
                {
                    'detail': (
                        'Invalid membership number or OTP.'
                    )
                },
                status=400
            )

        success, message = verify_otp(
            member,
            code
        )

        if not success:
            return Response(
                {
                    'detail': message
                },
                status=400
            )

        return Response({
            'message': 'Account verified successfully.',
            'membership_number': member.membership_number,
            'status': member.status,
        })


class PasswordResetRequestView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = PasswordResetRequestSerializer(
            data=request.data
        )

        if not serializer.is_valid():
            return Response(
                serializer.errors,
                status=400
            )

        account = serializer.validated_data['account'].strip()

        member = Member.objects.filter(
            membership_number__iexact=account
        ).select_related('user').first()

        if not member:
            member = Member.objects.filter(
                phone_number=account
            ).select_related('user').first()

        if not member:
            return Response(
                {
                    'detail': (
                        'No account was found with those details.'
                    )
                },
                status=404
            )

        otp = generate_otp(member)

        return Response({
            'message': (
                'Password reset code generated successfully.'
            ),
            'membership_number': member.membership_number,
            'otp': otp.code,
        })


class PasswordResetConfirmView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = PasswordResetConfirmSerializer(
            data=request.data
        )

        if not serializer.is_valid():
            return Response(
                serializer.errors,
                status=400
            )

        membership_number = (
            serializer.validated_data['membership_number']
        )

        code = serializer.validated_data['otp']
        password = serializer.validated_data['password']

        try:
            member = Member.objects.select_related('user').get(
                membership_number=membership_number
            )
        except Member.DoesNotExist:
            return Response(
                {
                    'detail': 'Invalid password reset request.'
                },
                status=400
            )

        otp = member.otps.filter(
            is_used=False
        ).order_by('-created_at').first()

        if not otp:
            return Response(
                {
                    'detail': 'No valid password reset code found.'
                },
                status=400
            )

        if otp.expires_at < timezone.now():
            otp.is_used = True
            otp.save(update_fields=['is_used'])

            return Response(
                {
                    'detail': 'This password reset code has expired.'
                },
                status=400
            )

        if otp.code != code:
            return Response(
                {
                    'detail': 'Invalid password reset code.'
                },
                status=400
            )

        otp.is_used = True
        otp.save(update_fields=['is_used'])

        member.user.set_password(password)
        member.user.save(update_fields=['password'])

        return Response({
            'message': (
                'Password reset successful. '
                'You can now log in with your new password.'
            )
        })


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        logout(request)

        return Response({
            'message': 'Logout successful.'
        })


class MemberProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            member = request.user.member

        except request.user.member.RelatedObjectDoesNotExist:
            return Response(
                {
                    'detail': 'Member profile not found.'
                },
                status=404
            )

        serializer = MemberSerializer(member)

        return Response(serializer.data)


class MemberDashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            member = request.user.member

        except request.user.member.RelatedObjectDoesNotExist:
            return Response(
                {
                    'detail': 'Member profile not found.'
                },
                status=404
            )

        serializer = DashboardSerializer(member)

        return Response(serializer.data)