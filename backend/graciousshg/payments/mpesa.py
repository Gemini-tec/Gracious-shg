import base64
from datetime import datetime
from urllib.parse import urlparse
from zoneinfo import ZoneInfo

import requests
from django.conf import settings


def get_mpesa_base_url():
    if settings.MPESA_ENVIRONMENT == 'sandbox':
        return 'https://sandbox.safaricom.co.ke'

    return 'https://api.safaricom.co.ke'


def get_mpesa_access_token():
    base_url = get_mpesa_base_url()

    response = requests.get(
        f'{base_url}/oauth/v1/generate',
        params={
            'grant_type': 'client_credentials'
        },
        auth=(
            settings.MPESA_CONSUMER_KEY,
            settings.MPESA_CONSUMER_SECRET
        ),
        timeout=30
    )

    response.raise_for_status()

    data = response.json()

    return data['access_token']


def generate_mpesa_password():
    shortcode = str(
        settings.MPESA_SHORTCODE
    )

    timestamp = datetime.now(
        ZoneInfo('Africa/Nairobi')
    ).strftime(
        '%Y%m%d%H%M%S'
    )

    password_string = (
        f'{shortcode}'
        f'{settings.MPESA_PASSKEY}'
        f'{timestamp}'
    )

    password = base64.b64encode(
        password_string.encode()
    ).decode()

    return password, timestamp


def initiate_stk_push(
    phone_number,
    amount,
    account_reference,
    transaction_description
):
    access_token = get_mpesa_access_token()

    password, timestamp = (
        generate_mpesa_password()
    )

    base_url = get_mpesa_base_url()

    url = (
        f'{base_url}'
        '/mpesa/stkpush/v1/processrequest'
    )

    headers = {
        'Authorization': (
            f'Bearer {access_token}'
        ),
        'Content-Type': 'application/json'
    }

    shortcode = str(
        settings.MPESA_SHORTCODE
    )

    callback_url = (
        settings.MPESA_CALLBACK_URL
    )

    callback_parts = urlparse(
        callback_url or ''
    )

    print(
        'MPESA ENVIRONMENT:',
        settings.MPESA_ENVIRONMENT
    )

    print(
        'MPESA CALLBACK CONFIG:',
        {
            'configured': bool(callback_url),
            'scheme': callback_parts.scheme,
            'host': callback_parts.netloc,
            'path': callback_parts.path,
        }
    )

    if settings.MPESA_ENVIRONMENT == 'production':
        till_number = str(
            settings.MPESA_TILL_NUMBER
        )

        transaction_type = (
            'CustomerBuyGoodsOnline'
        )

        party_b = till_number

        print(
            'MPESA PRODUCTION MERCHANT CONFIG:',
            {
                'business_shortcode': shortcode,
                'till_number': till_number,
                'transaction_type': transaction_type,
            }
        )

    else:
        transaction_type = (
            'CustomerPayBillOnline'
        )

        party_b = shortcode

    payload = {
        'BusinessShortCode': shortcode,
        'Password': password,
        'Timestamp': timestamp,
        'TransactionType': transaction_type,
        'Amount': int(amount),
        'PartyA': phone_number,
        'PartyB': party_b,
        'PhoneNumber': phone_number,
        'CallBackURL': callback_url,
        'AccountReference': account_reference,
        'TransactionDesc': transaction_description,
    }

    response = requests.post(
        url,
        json=payload,
        headers=headers,
        timeout=30
    )

    if not response.ok:
        raise Exception(
            'M-Pesa STK Push failed: '
            f'{response.status_code} '
            f'{response.text}'
        )

    return response.json()


def query_stk_push(checkout_request_id):
    access_token = (
        get_mpesa_access_token()
    )

    password, timestamp = (
        generate_mpesa_password()
    )

    base_url = get_mpesa_base_url()

    url = (
        f'{base_url}'
        '/mpesa/stkpushquery/v1/query'
    )

    headers = {
        'Authorization': (
            f'Bearer {access_token}'
        ),
        'Content-Type': 'application/json'
    }

    shortcode = str(
        settings.MPESA_SHORTCODE
    )

    payload = {
        'BusinessShortCode': shortcode,
        'Password': password,
        'Timestamp': timestamp,
        'CheckoutRequestID': (
            checkout_request_id
        ),
    }

    response = requests.post(
        url,
        json=payload,
        headers=headers,
        timeout=30
    )

    if not response.ok:
        raise Exception(
            'M-Pesa STK Query failed: '
            f'{response.status_code} '
            f'{response.text}'
        )

    return response.json()