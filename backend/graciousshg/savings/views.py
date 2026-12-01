from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Savings
from .serializers import SavingsSerializer


class MemberSavingsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            member = request.user.member
        except request.user.member.RelatedObjectDoesNotExist:
            return Response(
                {'detail': 'Member profile not found.'},
                status=404
            )

        savings = Savings.objects.filter(
            member=member
        )

        serializer = SavingsSerializer(
            savings,
            many=True
        )

        return Response(serializer.data)