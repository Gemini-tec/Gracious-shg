from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import ContactMessage


@api_view(['POST'])
def submit_contact_message(request):

    full_name = request.data.get('full_name', '').strip()
    phone = request.data.get('phone', '').strip()
    email = request.data.get('email', '').strip()
    subject = request.data.get('subject', '').strip()
    message = request.data.get('message', '').strip()

    if not full_name:
        return Response(
            {'error': 'Full name is required.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if not email:
        return Response(
            {'error': 'Email address is required.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if not subject:
        return Response(
            {'error': 'Subject is required.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if not message:
        return Response(
            {'error': 'Message is required.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    contact_message = ContactMessage.objects.create(
        full_name=full_name,
        phone=phone,
        email=email,
        subject=subject,
        message=message,
    )

    return Response(
        {
            'message': 'Your message has been received. We will get back to you soon.',
            'id': contact_message.id,
        },
        status=status.HTTP_201_CREATED
    )