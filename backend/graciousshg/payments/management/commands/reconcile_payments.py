from django.core.management.base import BaseCommand
from django.utils import timezone

from payments.models import Payment
from payments.mpesa import query_stk_push


class Command(BaseCommand):
    help = 'Reconcile pending M-Pesa payments using STK Query.'

    def handle(self, *args, **options):

        payments = Payment.objects.filter(
            status='pending',
            checkout_request_id__isnull=False
        ).exclude(
            checkout_request_id=''
        )

        if not payments.exists():
            self.stdout.write(
                self.style.SUCCESS(
                    'No pending payments require reconciliation.'
                )
            )
            return

        for payment in payments:

            self.stdout.write(
                f'Checking Payment #{payment.id}...'
            )

            try:
                response = query_stk_push(
                    payment.checkout_request_id
                )

                result_code = response.get(
                    'ResultCode'
                )

                result_description = response.get(
                    'ResultDesc',
                    ''
                )

                if str(result_code) == '0':

                    self.stdout.write(
                        self.style.SUCCESS(
                            f'Payment #{payment.id} was successful. '
                            'Waiting for callback processing.'
                        )
                    )

                else:

                    payment.status = 'failed'

                    payment.save(
                        update_fields=[
                            'status',
                            'updated_at'
                        ]
                    )

                    self.stdout.write(
                        self.style.WARNING(
                            f'Payment #{payment.id} marked failed: '
                            f'{result_description}'
                        )
                    )

            except Exception as error:

                self.stdout.write(
                    self.style.ERROR(
                        f'Payment #{payment.id} could not be checked. '
                        f'It remains pending.'
                    )
                )