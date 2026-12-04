from .knowledge_service import get_public_knowledge


def resolve_navigation(destination):
    knowledge = get_public_knowledge()
    navigation = knowledge['navigation']

    return navigation.get(destination)
