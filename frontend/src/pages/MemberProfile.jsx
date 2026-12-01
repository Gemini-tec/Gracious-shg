import { useEffect, useState } from 'react'

import { getProfile } from '../services/api'

import './MemberProfile.css'


function MemberProfile() {
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')


    useEffect(() => {
        const loadProfile = async () => {
            try {
                setError('')

                const data = await getProfile()

                setProfile(data)
            } catch (error) {
                setError(
                    error.message ||
                    'Unable to load your profile.'
                )
            } finally {
                setLoading(false)
            }
        }

        loadProfile()
    }, [])


    const formatDate = (date) => {
        if (!date) {
            return '—'
        }

        return new Date(date).toLocaleDateString(
            'en-KE',
            {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
            }
        )
    }


    const formatStatus = (status) => {
        if (!status) {
            return '—'
        }

        return status.charAt(0).toUpperCase() +
            status.slice(1)
    }


    if (loading) {
        return (
            <div className="member-profile-page">

                <div className="member-profile-header">

                    <span className="member-profile-label">
                        PROFILE
                    </span>

                    <h1>
                        Your
                        <span>Profile.</span>
                    </h1>

                    <p>
                        Loading your profile information...
                    </p>

                </div>


                <div className="profile-loading">

                    <div className="profile-loading-icon">
                        <i className="bi bi-person"></i>
                    </div>

                    <div className="profile-loading-lines">

                        <span></span>
                        <span></span>
                        <span></span>

                    </div>

                </div>

            </div>
        )
    }


    if (error) {
        return (
            <div className="member-profile-page">

                <div className="member-profile-header">

                    <span className="member-profile-label">
                        PROFILE
                    </span>

                    <h1>
                        Unable to Load
                        <span>Profile.</span>
                    </h1>

                    <p>
                        {error}
                    </p>

                </div>


                <div className="profile-error">

                    <div className="profile-error-icon">
                        <i className="bi bi-exclamation-triangle"></i>
                    </div>

                    <div>
                        <h3>
                            Profile Unavailable
                        </h3>

                        <p>
                            We could not retrieve your
                            membership information. Please
                            refresh the page and try again.
                        </p>
                    </div>

                </div>

            </div>
        )
    }


    return (
        <div className="member-profile-page">

            <div className="member-profile-header">

                <div>

                    <span className="member-profile-label">
                        PROFILE
                    </span>

                    <h1>
                        Your
                        <span>Profile.</span>
                    </h1>

                    <p>
                        View your Gracious SHG membership
                        and personal information.
                    </p>

                </div>

            </div>


            <div className="profile-overview">

                <div className="profile-avatar">
                    <i className="bi bi-person"></i>
                </div>


                <div className="profile-overview-details">

                    <span className="profile-overview-label">
                        GRACIOUS SHG MEMBER
                    </span>

                    <h2>
                        {profile?.full_name || 'Member'}
                    </h2>

                    <p>
                        {profile?.membership_number || '—'}
                    </p>

                    <span className="profile-status">
                        <i className="bi bi-check-circle"></i>

                        {formatStatus(profile?.status)}
                    </span>

                </div>


                <div className="profile-overview-mark">
                    <i className="bi bi-shield-check"></i>

                    <span>
                        Account Verified
                    </span>
                </div>

            </div>


            <div className="profile-section">

                <div className="profile-section-heading">

                    <div>

                        <span>
                            MEMBERSHIP INFORMATION
                        </span>

                        <h2>
                            Membership Details
                        </h2>

                    </div>

                    <div className="profile-section-icon">
                        <i className="bi bi-card-checklist"></i>
                    </div>

                </div>


                <div className="profile-details-grid">

                    <div className="profile-detail">

                        <div className="profile-detail-icon">
                            <i className="bi bi-person-badge"></i>
                        </div>

                        <div>

                            <span>
                                Membership Number
                            </span>

                            <strong>
                                {profile?.membership_number || '—'}
                            </strong>

                        </div>

                    </div>


                    <div className="profile-detail">

                        <div className="profile-detail-icon">
                            <i className="bi bi-patch-check"></i>
                        </div>

                        <div>

                            <span>
                                Membership Status
                            </span>

                            <strong>
                                {formatStatus(profile?.status)}
                            </strong>

                        </div>

                    </div>


                    <div className="profile-detail">

                        <div className="profile-detail-icon">
                            <i className="bi bi-calendar-check"></i>
                        </div>

                        <div>

                            <span>
                                Member Since
                            </span>

                            <strong>
                                {formatDate(profile?.joined_at)}
                            </strong>

                        </div>

                    </div>

                </div>

            </div>


            <div className="profile-section">

                <div className="profile-section-heading">

                    <div>

                        <span>
                            PERSONAL INFORMATION
                        </span>

                        <h2>
                            Your Details
                        </h2>

                    </div>

                    <div className="profile-section-icon">
                        <i className="bi bi-person-vcard"></i>
                    </div>

                </div>


                <div className="profile-details-grid">

                    <div className="profile-detail">

                        <div className="profile-detail-icon">
                            <i className="bi bi-person"></i>
                        </div>

                        <div>

                            <span>
                                Full Name
                            </span>

                            <strong>
                                {profile?.full_name || '—'}
                            </strong>

                        </div>

                    </div>


                    <div className="profile-detail">

                        <div className="profile-detail-icon">
                            <i className="bi bi-telephone"></i>
                        </div>

                        <div>

                            <span>
                                Phone Number
                            </span>

                            <strong>
                                {profile?.phone_number || '—'}
                            </strong>

                        </div>

                    </div>

                </div>

            </div>


            <div className="profile-information-note">

                <i className="bi bi-info-circle"></i>

                <p>
                    Need to update your personal information?
                    Contact the Gracious SHG administration
                    team for assistance.
                </p>

            </div>

        </div>
    )
}


export default MemberProfile;