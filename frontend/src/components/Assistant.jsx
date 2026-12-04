import { useState } from 'react'

import ReactMarkdown from 'react-markdown'

import { sendAssistantMessage } from '../services/api'

import './Assistant.css'


function Assistant() {

    const [isOpen, setIsOpen] = useState(false)

    const [messages, setMessages] = useState([])

    const [input, setInput] = useState('')

    const [isLoading, setIsLoading] = useState(false)


    const handleSend = async (
        message = input
    ) => {

        const trimmedMessage = message.trim()

        if (!trimmedMessage || isLoading) {
            return
        }

        setMessages((currentMessages) => [
            ...currentMessages,
            {
                role: 'user',
                content: trimmedMessage,
            },
        ])

        setInput('')

        setIsLoading(true)

        try {

            const data = await sendAssistantMessage(
                trimmedMessage
            )

            const result = data.result

            if (result?.type === 'navigation') {

                setMessages((currentMessages) => [
                    ...currentMessages,
                    {
                        role: 'assistant',
                        content: (
                            `You can open the requested section here: `
                            + result.path
                        ),
                        path: result.path,
                    },
                ])

            } else {

                setMessages((currentMessages) => [
                    ...currentMessages,
                    {
                        role: 'assistant',
                        content:
                            result?.answer ||
                            'I was unable to generate a response.',
                    },
                ])

            }

        } catch (error) {

            setMessages((currentMessages) => [
                ...currentMessages,
                {
                    role: 'assistant',
                    content:
                        error.message ||
                        'Something went wrong. Please try again.',
                },
            ])

        } finally {

            setIsLoading(false)

        }
    }


    const handleSuggestion = (
        suggestion
    ) => {
        handleSend(suggestion)
    }


    return (
        <div className="gracious-assistant">

            {isOpen && (
                <div className="gracious-assistant-panel">

                    <div className="gracious-assistant-header">

                        <div className="gracious-assistant-brand">

                            <div className="gracious-assistant-icon">
                                <i className="bi bi-robot"></i>
                            </div>

                            <div>
                                <strong>
                                    Gracious Assistant
                                </strong>

                                <span>
                                    Here to help
                                </span>
                            </div>

                        </div>

                        <button
                            type="button"
                            className="gracious-assistant-close"
                            onClick={() => setIsOpen(false)}
                            aria-label="Close assistant"
                        >
                            ×
                        </button>

                    </div>


                    <div className="gracious-assistant-body">

                        {messages.length === 0 ? (

                            <>

                                <div className="gracious-assistant-welcome">

                                    <div className="gracious-assistant-welcome-icon">
                                        <i className="bi bi-robot"></i>
                                    </div>

                                    <div>

                                        <strong>
                                            Hello 👋
                                        </strong>

                                        <p>
                                            How can I help you today?
                                        </p>

                                    </div>

                                </div>


                                <div className="gracious-assistant-suggestions">

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleSuggestion(
                                                'How do I apply for a loan?'
                                            )
                                        }
                                    >
                                        How do I apply for a loan?
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleSuggestion(
                                                'How do I make a payment?'
                                            )
                                        }
                                    >
                                        How do I make a payment?
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleSuggestion(
                                                'Tell me about savings'
                                            )
                                        }
                                    >
                                        Tell me about savings
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleSuggestion(
                                                'How does Gracious SHG work?'
                                            )
                                        }
                                    >
                                        How does Gracious SHG work?
                                    </button>

                                </div>

                            </>

                        ) : (

                            <div className="gracious-assistant-messages">

                                {messages.map(
                                    (
                                        message,
                                        index
                                    ) => (

                                        <div
                                            key={index}
                                            className={`gracious-assistant-message ${
                                                message.role
                                            }`}
                                        >

                                            <div>
                                                {message.role === 'assistant' ? (
                                                    <ReactMarkdown>
                                                        {message.content}
                                                    </ReactMarkdown>
                                                ) : (
                                                    message.content
                                                )}
                                            </div>

                                        </div>

                                    )
                                )}

                                {isLoading && (
                                    <div className="gracious-assistant-message assistant">

                                        <div>
                                            Thinking...
                                        </div>

                                    </div>
                                )}

                            </div>

                        )}

                    </div>


                    <div className="gracious-assistant-input">

                        <input
                            type="text"
                            value={input}
                            onChange={(event) =>
                                setInput(event.target.value)
                            }
                            onKeyDown={(event) => {

                                if (
                                    event.key === 'Enter'
                                ) {
                                    handleSend()
                                }

                            }}
                            placeholder="Ask me anything..."
                            aria-label="Ask Gracious Assistant"
                            disabled={isLoading}
                        />

                        <button
                            type="button"
                            aria-label="Send message"
                            onClick={() => handleSend()}
                            disabled={
                                isLoading ||
                                !input.trim()
                            }
                        >
                            ➤
                        </button>

                    </div>

                </div>
            )}


            <button
                type="button"
                className={`gracious-assistant-toggle ${
                    isOpen ? 'is-open' : ''
                }`}
                onClick={() => setIsOpen(!isOpen)}
                aria-label={
                    isOpen
                        ? 'Close Gracious Assistant'
                        : 'Open Gracious Assistant'
                }
                aria-expanded={isOpen}
            >

                <span className="assistant-toggle-icon">

                    {isOpen ? (
                        <i className="bi bi-x-lg"></i>
                    ) : (
                        <i className="bi bi-chat-dots-fill"></i>
                    )}

                </span>

            </button>

        </div>
    )
}


export default Assistant;