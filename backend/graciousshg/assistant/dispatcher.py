from .navigation import resolve_navigation
from .registry import get_assistant_tool
from .router import route_assistant_message
from .services import execute_assistant_tool
from .ai_service import generate_ai_response


MEMBER_DATA_TOOLS = {
    'get_my_profile',
    'get_my_savings',
    'get_my_loans',
    'get_my_payments',
    'get_my_transactions',
}


def dispatch_assistant_message(message, user):
    route = route_assistant_message(message)

    if route.startswith('navigate:'):
        destination = route.split(':', 1)[1]

        path = resolve_navigation(destination)

        if path is None:
            raise ValueError(
                'Assistant navigation destination is not allowed.'
            )

        return {
            'type': 'navigation',
            'destination': destination,
            'path': path,
        }

    if route == 'get_public_knowledge':
        return {
            'type': 'knowledge',
            'data': execute_assistant_tool(
                'get_public_knowledge'
            ),
        }

    if route not in MEMBER_DATA_TOOLS:
        raise ValueError(
            f'Assistant route "{route}" is not allowed.'
        )

    if get_assistant_tool(route) is None:
        raise ValueError(
            f'Assistant tool "{route}" is not available.'
        )

    return {
        'type': 'member_data',
        'tool': route,
        'data': execute_assistant_tool(
            route,
            user
        ),
    }

def dispatch_ai_assistant_message(message, user):
    route = route_assistant_message(message)

    if route.startswith('navigate:'):
        destination = route.split(':', 1)[1]

        path = resolve_navigation(destination)

        if path is None:
            raise ValueError(
                'Assistant navigation destination is not allowed.'
            )

        return {
            'type': 'navigation',
            'destination': destination,
            'path': path,
        }

    if route == 'get_public_knowledge':
        messages = [
            {
                'role': 'user',
                'content': message,
            },
        ]

        return {
            'type': 'answer',
            'answer': generate_ai_response(
                messages
            ),
        }

    if route not in MEMBER_DATA_TOOLS:
        raise ValueError(
            f'Assistant route "{route}" is not allowed.'
        )

    if get_assistant_tool(route) is None:
        raise ValueError(
            f'Assistant tool "{route}" is not available.'
        )

    data = execute_assistant_tool(
        route,
        user
    )

    messages = [
        {
            'role': 'user',
            'content': (
                f'User request:\n{message}\n\n'
                f'Authorized Gracious SHG member data:\n'
                f'{data}'
            ),
        },
    ]

    return {
        'type': 'answer',
        'answer': generate_ai_response(
            messages
        ),
    }