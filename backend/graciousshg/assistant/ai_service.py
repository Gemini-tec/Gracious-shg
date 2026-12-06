import os

import requests
from dotenv import load_dotenv

from .prompts import build_system_prompt
from .admin_prompts import build_admin_system_prompt


load_dotenv()


CLOUDFLARE_ACCOUNT_ID = os.getenv(
    'CLOUDFLARE_ACCOUNT_ID'
)

CLOUDFLARE_API_TOKEN = os.getenv(
    'CLOUDFLARE_API_TOKEN'
)

CLOUDFLARE_MODEL = (
    '@cf/zai-org/glm-4.7-flash'
)


def generate_ai_response(
    messages,
    timeout=60
):
    if not CLOUDFLARE_ACCOUNT_ID:
        raise RuntimeError(
            'CLOUDFLARE_ACCOUNT_ID is not configured.'
        )

    if not CLOUDFLARE_API_TOKEN:
        raise RuntimeError(
            'CLOUDFLARE_API_TOKEN is not configured.'
        )

    url = (
        'https://api.cloudflare.com/client/v4/accounts/'
        f'{CLOUDFLARE_ACCOUNT_ID}'
        f'/ai/run/{CLOUDFLARE_MODEL}'
    )

    response = requests.post(
        url,
        headers={
            'Authorization': (
                f'Bearer {CLOUDFLARE_API_TOKEN}'
            ),
            'Content-Type': 'application/json',
        },
        json={
            'messages': [
                {
                    'role': 'system',
                    'content': build_system_prompt(),
                },
                *messages,
            ],
        },
        timeout=timeout,
    )

    response.raise_for_status()

    data = response.json()

    if not data.get('success'):
        raise RuntimeError(
            'Cloudflare Workers AI request failed.'
        )

    choices = data.get(
        'result',
        {}
    ).get(
        'choices',
        []
    )

    if not choices:
        raise RuntimeError(
            'Cloudflare Workers AI returned no response.'
        )

    return choices[0]['message']['content']


def generate_admin_ai_response(
    messages,
    timeout=60
):
    if not CLOUDFLARE_ACCOUNT_ID:
        raise RuntimeError(
            'CLOUDFLARE_ACCOUNT_ID is not configured.'
        )

    if not CLOUDFLARE_API_TOKEN:
        raise RuntimeError(
            'CLOUDFLARE_API_TOKEN is not configured.'
        )

    url = (
        'https://api.cloudflare.com/client/v4/accounts/'
        f'{CLOUDFLARE_ACCOUNT_ID}'
        f'/ai/run/{CLOUDFLARE_MODEL}'
    )

    response = requests.post(
        url,
        headers={
            'Authorization': (
                f'Bearer {CLOUDFLARE_API_TOKEN}'
            ),
            'Content-Type': 'application/json',
        },
        json={
            'messages': [
                {
                    'role': 'system',
                    'content': (
                        build_admin_system_prompt()
                    ),
                },
                *messages,
            ],
        },
        timeout=timeout,
    )

    response.raise_for_status()

    data = response.json()

    if not data.get('success'):
        raise RuntimeError(
            'Cloudflare Workers AI request failed.'
        )

    choices = data.get(
        'result',
        {}
    ).get(
        'choices',
        []
    )

    if not choices:
        raise RuntimeError(
            'Cloudflare Workers AI returned no response.'
        )

    return choices[0]['message']['content']
