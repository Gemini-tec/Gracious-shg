import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

import '../styles/PageTransition.css'
import logo from '../assets/gracious-logo.png'


function PageTransition() {
    const location = useLocation()

    const [isVisible, setIsVisible] = useState(true)

    useEffect(() => {
        setIsVisible(true)

        const timer = setTimeout(() => {
            setIsVisible(false)
        }, 1250)

        return () => {
            clearTimeout(timer)
        }
    }, [location.pathname])

    if (!isVisible) {
        return null
    }

    return (
        <div className="page-transition">
            <div className="page-transition-loader">

                <img
                    src={logo}
                    alt="Gracious SHG"
                    className="page-transition-logo"
                />

                <div className="page-transition-dots">

                    <span className="page-transition-dot"></span>
                    <span className="page-transition-dot"></span>
                    <span className="page-transition-dot"></span>

                </div>

            </div>
        </div>
    )
}


export default PageTransition