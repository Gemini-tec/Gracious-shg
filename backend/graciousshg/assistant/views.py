from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from members.models import Member


class AssistantView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        member = Member.objects.filter(
            user=request.user
        ).first()

        if member is None:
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
                'membership_number': member.membership_number,
                'name': member.user.get_full_name(),
            },
        })