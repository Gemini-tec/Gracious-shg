def route_assistant_message(message):
    message = message.lower().strip()

    if any(
        phrase in message
        for phrase in [
            'take me to my savings',
            'open my savings',
            'view my savings',
            'where can i see my savings',
        ]
    ):
        return 'navigate:member_savings'

    if any(
        phrase in message
        for phrase in [
            'take me to my loans',
            'open my loans',
            'view my loans',
            'where can i see my loans',
        ]
    ):
        return 'navigate:member_loans'

    if any(
        phrase in message
        for phrase in [
            'take me to my payments',
            'open my payments',
            'view my payments',
            'where can i see my payments',
        ]
    ):
        return 'navigate:member_payments'

    if any(
        phrase in message
        for phrase in [
            'take me to my transactions',
            'open my transactions',
            'view my transactions',
            'where can i see my transactions',
        ]
    ):
        return 'navigate:member_transactions'

    if any(
        phrase in message
        for phrase in [
            'take me to my profile',
            'open my profile',
            'view my profile',
        ]
    ):
        return 'navigate:member_profile'

    if any(
        phrase in message
        for phrase in [
            'my savings',
            'how much have i saved',
            'savings balance',
            'savings history',
        ]
    ):
        return 'get_my_savings'

    if any(
        phrase in message
        for phrase in [
            'my loan',
            'my loans',
            'loan balance',
            'outstanding loan',
            'how much do i owe',
        ]
    ):
        return 'get_my_loans'

    if any(
        phrase in message
        for phrase in [
            'my payments',
            'payment history',
            'my payment',
        ]
    ):
        return 'get_my_payments'

    if any(
        phrase in message
        for phrase in [
            'my transactions',
            'transaction history',
            'recent transactions',
        ]
    ):
        return 'get_my_transactions'

    if any(
        phrase in message
        for phrase in [
            'my profile',
            'my account',
            'my membership',
            'my membership number',
        ]
    ):
        return 'get_my_profile'

    return 'get_public_knowledge'
