from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Loan
from .serializers import LoanSerializer


class MemberLoansView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            member = request.user.member
        except request.user.member.RelatedObjectDoesNotExist:
            return Response(
                {'detail': 'Member profile not found.'},
                status=404
            )

        loans = Loan.objects.filter(
            member=member
        ).prefetch_related(
            'repayments'
        )

        serializer = LoanSerializer(
            loans,
            many=True
        )

        return Response(serializer.data)