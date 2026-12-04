from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from assistant.dispatcher import dispatch_ai_assistant_message
from assistant.tools import get_my_profile


class AssistantView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        profile = get_my_profile(request.user)

        if profile is None:
            return Response(
                {
                    'detail': (
                        'The Gracious Assistant is available '
                        'to members only.'
                    )
                },
                status=403
            )

        return Response({
            'message': 'Gracious Assistant is ready.',
            'member': {
                'membership_number': profile['membership_number'],
                'name': profile['full_name'],
            },
        })

    def post(self, request):
        profile = get_my_profile(request.user)

        if profile is None:
            return Response(
                {
                    'detail': (
                        'The Gracious Assistant is available '
                        'to members only.'
                    )
                },
                status=403
            )

        message = request.data.get('message', '').strip()

        if not message:
            return Response(
                {
                    'detail': 'Please provide a message.'
                },
                status=400
            )

        result = dispatch_ai_assistant_message(
            message,
            request.user
        )

        return Response({
            'message': message,
            'result': result,
        })