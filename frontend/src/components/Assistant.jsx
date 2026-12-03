import { useState } from 'react'

import './Assistant.css'


function Assistant() {

    const [isOpen, setIsOpen] = useState(false)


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

                            <button type="button">
                                How do I apply for a loan?
                            </button>

                            <button type="button">
                                How do I make a payment?
                            </button>

                            <button type="button">
                                Tell me about savings
                            </button>

                            <button type="button">
                                How does Gracious SHG work?
                            </button>

                        </div>

                    </div>


                    <div className="gracious-assistant-input">

                        <input
                            type="text"
                            placeholder="Ask me anything..."
                            aria-label="Ask Gracious Assistant"
                        />

                        <button
                            type="button"
                            aria-label="Send message"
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