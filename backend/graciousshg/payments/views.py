import json
from decimal import Decimal

from django.db import transaction
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Payment
from .mpesa import initiate_stk_push
from .serializers import PaymentSerializer
from .services import complete_payment


class MemberPaymentsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            member = request.user.member
        except request.user.member.RelatedObjectDoesNotExist:
            return Response(
                {'detail': 'Member profile not found.'},
                status=404
            )

        payments = Payment.objects.filter(
            member=member
        )

        serializer = PaymentSerializer(
            payments,
            many=True
        )

        return Response(serializer.data)

    def post(self, request):
        try:
            member = request.user.member
        except request.user.member.RelatedObjectDoesNotExist:
            return Response(
                {'detail': 'Member profile not found.'},
                status=404
            )

        serializer = PaymentSerializer(
            data=request.data,
            context={
                'request': request
            }
        )

        if not serializer.is_valid():
            return Response(
                serializer.errors,
                status=400
            )

        validated_data = serializer.validated_data

        purpose = validated_data['purpose']
        amount = validated_data['amount']
        phone_number = validated_data['phone_number']
        loan = validated_data.get('loan')

        payment = Payment.objects.create(
            member=member,
            purpose=purpose,
            loan=loan,
            amount=amount,
            phone_number=phone_number,
            status='pending'
        )

        if purpose == 'savings':
            account_reference = (
                f'SAV-{payment.id}'
            )

            transaction_description = (
                'Gracious SHG Savings'
            )

        elif purpose == 'loan':
            account_reference = (
                f'LOAN-{payment.id}'
            )

            transaction_description = (
                'Gracious SHG Loan Repayment'
            )

        else:
            account_reference = (
                f'MEM-{payment.id}'
            )

            transaction_description = (
                'Gracious SHG Membership Fee'
            )

        try:
            mpesa_response = initiate_stk_push(
                phone_number=phone_number,
                amount=amount,
                account_reference=account_reference,
                transaction_description=transaction_description
            )

            print(
                'MPESA RESPONSE:',
                mpesa_response
            )

            payment.merchant_request_id = (
                mpesa_response.get(
                    'MerchantRequestID'
                )
            )

            payment.checkout_request_id = (
                mpesa_response.get(
                    'CheckoutRequestID'
                )
            )

            response_code = mpesa_response.get(
                'ResponseCode'
            )

            if response_code != '0':
                payment.status = 'failed'

            payment.save()

            response_serializer = PaymentSerializer(
                payment
            )

            return Response(
                {
                    'payment': response_serializer.data,
                    'mpesa_response': mpesa_response,
                },
                status=201
            )

        except Exception:
            payment.status = 'failed'

            payment.save(
                update_fields=[
                    'status',
                    'updated_at'
                ]
            )

            return Response(
                {
                    'detail': (
                        'Unable to initiate M-Pesa payment.'
                    )
                },
                status=502
            )


class MemberPaymentDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, payment_id):
        try:
            member = request.user.member
        except request.user.member.RelatedObjectDoesNotExist:
            return Response(
                {'detail': 'Member profile not found.'},
                status=404
            )

        try:
            payment = Payment.objects.get(
                id=payment_id,
                member=member
            )
        except Payment.DoesNotExist:
            return Response(
                {'detail': 'Payment not found.'},
                status=404
            )

        serializer = PaymentSerializer(
            payment
        )

        return Response(
            serializer.data
        )


@csrf_exempt
def mpesa_callback(request):
    if request.method != 'POST':
        return JsonResponse(
            {
                'detail': 'Method not allowed.'
            },
            status=405
        )

    try:
        data = json.loads(
            request.body.decode('utf-8')
        )

        stk_callback = (
            data.get('Body', {})
            .get('stkCallback', {})
        )

        checkout_request_id = (
            stk_callback.get(
                'CheckoutRequestID'
            )
        )

        result_code = (
            stk_callback.get(
                'ResultCode'
            )
        )

        result_desc = (
            stk_callback.get(
                'ResultDesc',
                ''
            )
        )

        print(
            'MPESA CALLBACK RESULT:',
            {
                'checkout_request_id': checkout_request_id,
                'result_code': result_code,
                'result_description': result_desc,
            }
        )

        if not checkout_request_id:
            return JsonResponse(
                {
                    'detail': (
                        'CheckoutRequestID missing.'
                    )
                },
                status=400
            )

        try:
            result_code = int(result_code)
        except (TypeError, ValueError):
            return JsonResponse(
                {
                    'detail': 'Invalid ResultCode.'
                },
                status=400
            )

        with transaction.atomic():

            payment = (
                Payment.objects
                .select_for_update()
                .select_related(
                    'member'
                )
                .filter(
                    checkout_request_id=checkout_request_id
                )
                .first()
            )

            if not payment:
                return JsonResponse(
                    {
                        'message': (
                            'Callback received but '
                            'payment was not found.'
                        )
                    },
                    status=200
                )

            if payment.status == 'completed':
                return JsonResponse(
                    {
                        'message': (
                            'Payment already processed.'
                        )
                    },
                    status=200
                )

            if result_code != 0:
                payment.status = 'failed'

                payment.save(
                    update_fields=[
                        'status',
                        'updated_at'
                    ]
                )

                return JsonResponse(
                    {
                        'message': 'Payment failed.',
                        'result_code': result_code,
                        'result_description': result_desc,
                    },
                    status=200
                )

            callback_metadata = (
                stk_callback.get(
                    'CallbackMetadata',
                    {}
                )
            )

            metadata_items = (
                callback_metadata.get(
                    'Item',
                    []
                )
            )

            metadata = {}

            for item in metadata_items:
                name = item.get('Name')
                value = item.get('Value')

                if name:
                    metadata[name] = value

            mpesa_receipt_number = (
                metadata.get(
                    'MpesaReceiptNumber'
                )
            )

            callback_amount = (
                metadata.get(
                    'Amount'
                )
            )

            callback_phone = (
                metadata.get(
                    'PhoneNumber'
                )
            )

            if not mpesa_receipt_number:
                payment.status = 'failed'

                payment.save(
                    update_fields=[
                        'status',
                        'updated_at'
                    ]
                )

                return JsonResponse(
                    {
                        'detail': (
                            'M-Pesa receipt number missing.'
                        )
                    },
                    status=200
                )

            if callback_amount is None:
                payment.status = 'failed'

                payment.save(
                    update_fields=[
                        'status',
                        'updated_at'
                    ]
                )

                return JsonResponse(
                    {
                        'detail': (
                            'M-Pesa amount missing.'
                        )
                    },
                    status=200
                )

            try:
                callback_amount = Decimal(
                    str(callback_amount)
                )
            except (ValueError, TypeError):
                payment.status = 'failed'

                payment.save(
                    update_fields=[
                        'status',
                        'updated_at'
                    ]
                )

                return JsonResponse(
                    {
                        'detail': (
                            'Invalid M-Pesa amount.'
                        )
                    },
                    status=200
                )

            if callback_amount != payment.amount:
                payment.status = 'failed'

                payment.save(
                    update_fields=[
                        'status',
                        'updated_at'
                    ]
                )

                return JsonResponse(
                    {
                        'detail': (
                            'Payment amount mismatch.'
                        )
                    },
                    status=200
                )

            if callback_phone:
                callback_phone = str(
                    callback_phone
                )

                payment_phone = str(
                    payment.phone_number
                )

                if callback_phone != payment_phone:
                    payment.status = 'failed'

                    payment.save(
                        update_fields=[
                            'status',
                            'updated_at'
                        ]
                    )

                    return JsonResponse(
                        {
                            'detail': (
                                'Payment phone number mismatch.'
                            )
                        },
                        status=200
                    )

            complete_payment(
                payment=payment,
                mpesa_receipt_number=(
                    mpesa_receipt_number
                )
            )

        return JsonResponse(
            {
                'message': (
                    'Payment processed successfully.'
                )
            },
            status=200
        )

    except json.JSONDecodeError:
        return JsonResponse(
            {
                'detail': 'Invalid JSON payload.'
            },
            status=400
        )

    except Exception as error:
        import traceback

        print(
            'MPESA CALLBACK ERROR:',
            str(error)
        )

        traceback.print_exc()

        return JsonResponse(
            {
                'detail': (
                    'Unable to process callback.'
                ),
                'error': str(error),
            },
            status=500
        )