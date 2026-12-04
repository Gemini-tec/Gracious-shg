from .knowledge_service import get_public_knowledge

from .tools import (
    get_my_profile,
    get_my_savings,
    get_my_loans,
    get_my_payments,
    get_my_transactions,
)


ASSISTANT_TOOLS = {
    'get_public_knowledge': get_public_knowledge,

    'get_my_profile': get_my_profile,
    'get_my_savings': get_my_savings,
    'get_my_loans': get_my_loans,
    'get_my_payments': get_my_payments,
    'get_my_transactions': get_my_transactions,
}


def get_assistant_tool(name):
    return ASSISTANT_TOOLS.get(name)
