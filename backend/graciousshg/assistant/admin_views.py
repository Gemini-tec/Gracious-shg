import json

from django.http import JsonResponse
from django.views import View
from django.views.decorators.csrf import csrf_protect
from django.utils.decorators import method_decorator

from .admin_dispatcher import dispatch_admin_message
from .ai_service import generate_admin_ai_response


@method_decorator(csrf_protect, name='dispatch')
class AdminAssistantView(View):

    def post(self, request):
        if not request.user.is_authenticated:
            return JsonResponse(
                {
                    'detail': 'Authentication required.'
                },
                status=401,
            )

        if not request.user.is_active:
            return JsonResponse(
                {
                    'detail': 'Account is inactive.'
                },
                status=403,
            )

        if not request.user.is_staff:
            return JsonResponse(
                {
                    'detail': 'Administrator access required.'
                },
                status=403,
            )

        try:
            body = json.loads(
                request.body.decode('utf-8')
            )
        except (json.JSONDecodeError, UnicodeDecodeError):
            return JsonResponse(
                {
                    'detail': 'Invalid request body.'
                },
                status=400,
            )

        message = body.get('message', '')

        if not isinstance(message, str):
            return JsonResponse(
                {
                    'detail': 'Message must be text.'
                },
                status=400,
            )

        message = message.strip()

        if not message:
            return JsonResponse(
                {
                    'detail': 'Message is required.'
                },
                status=400,
            )

        if len(message) > 2000:
            return JsonResponse(
                {
                    'detail': (
                        'Message is too long. '
                        'Please keep it under 2000 characters.'
                    )
                },
                status=400,
            )

        try:
            dispatch_result = dispatch_admin_message(
                message
            )

            ai_messages = [
                {
                    'role': 'user',
                    'content': (
                        f'Administrator request:\n{message}\n\n'
                        f'Authorized backend data:\n'
                        f'{json.dumps(dispatch_result["data"])}'
                    ),
                }
            ]

            response_text = generate_admin_ai_response(
                ai_messages
            )

            return JsonResponse(
                {
                    'response': response_text,
                }
            )

        except Exception:
            return JsonResponse(
                {
                    'detail': (
                        'The admin assistant is temporarily '
                        'unavailable. Please try again.'
                    )
                },
                status=500,
            )
