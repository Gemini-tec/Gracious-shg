from .registry import get_assistant_tool


def execute_assistant_tool(tool_name, user=None):
    tool = get_assistant_tool(tool_name)

    if tool is None:
        raise ValueError(
            f'Assistant tool "{tool_name}" is not allowed.'
        )

    if tool_name == 'get_public_knowledge':
        return tool()

    return tool(user)
