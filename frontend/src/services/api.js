const API_BASE_URL = 'https://gracious-shg-api.vercel.app/api'


async function getCsrfToken() {
  const response = await fetch(
    `${API_BASE_URL}/members/csrf/`,
    {
      credentials: 'include',
    }
  )

  if (!response.ok) {
    throw new Error(
      'Unable to get CSRF token.'
    )
  }

  const data = await response.json()

  return data.csrfToken
}


/* ========================================
   AUTHENTICATION
======================================== */

export async function loginMember(
  membershipNumber,
  password
) {
  const csrfToken = await getCsrfToken()

  const response = await fetch(
    `${API_BASE_URL}/members/login/`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': csrfToken,
      },
      credentials: 'include',
      body: JSON.stringify({
        membership_number: membershipNumber,
        password: password,
      }),
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data.detail ||
      'Unable to login.'
    )
  }

  return data
}


export async function logoutMember() {
  const csrfToken = await getCsrfToken()

  const response = await fetch(
    `${API_BASE_URL}/members/logout/`,
    {
      method: 'POST',
      headers: {
        'X-CSRFToken': csrfToken,
      },
      credentials: 'include',
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data.detail ||
      'Unable to logout.'
    )
  }

  return data
}


/* ========================================
   REGISTRATION
======================================== */

export async function registerMember(
  formData
) {
  const csrfToken = await getCsrfToken()

  const response = await fetch(
    `${API_BASE_URL}/members/register/`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': csrfToken,
      },
      credentials: 'include',
      body: JSON.stringify(formData),
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data.detail ||
      data.full_name?.[0] ||
      data.username?.[0] ||
      data.email?.[0] ||
      data.national_id?.[0] ||
      data.phone_number?.[0] ||
      data.password?.[0] ||
      data.confirm_password?.[0] ||
      'Unable to register.'
    )
  }

  return data
}


/* ========================================
   OTP VERIFICATION
======================================== */

export async function verifyOTP(
  membershipNumber,
  otp
) {
  let csrfToken

  try {
    csrfToken = await getCsrfToken()
  } catch (error) {
    console.error(
      'OTP CSRF error:',
      error
    )

    throw new Error(
      'Unable to connect to the server.'
    )
  }

  let response

  try {
    response = await fetch(
      `${API_BASE_URL}/members/verify-otp/`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': csrfToken,
        },
        credentials: 'include',
        body: JSON.stringify({
          membership_number: membershipNumber,
          otp: otp,
        }),
      }
    )
  } catch (error) {
    console.error(
      'OTP network error:',
      error
    )

    throw new Error(
      'Unable to connect to the server.'
    )
  }

  const text = await response.text()

  let data = {}

  try {
    data = text
      ? JSON.parse(text)
      : {}
  } catch {
    data = {
      detail: text
    }
  }

  console.log(
    'OTP verification response:',
    {
      status: response.status,
      ok: response.ok,
      data: data,
    }
  )

  if (!response.ok) {
    const errorMessage =
      data.detail ||
      data.membership_number?.[0] ||
      data.otp?.[0] ||
      data.error ||
      `OTP verification failed (${response.status}).`

    const error = new Error(
      errorMessage
    )

    error.status = response.status
    error.data = data

    throw error
  }

  return data
}


/* ========================================
   PASSWORD RESET
======================================== */

export async function requestPasswordReset(
  account
) {
  const csrfToken = await getCsrfToken()

  const response = await fetch(
    `${API_BASE_URL}/members/password-reset/`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': csrfToken,
      },
      credentials: 'include',
      body: JSON.stringify({
        account: account,
      }),
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data.detail ||
      data.account?.[0] ||
      'Unable to start password reset.'
    )
  }

  return data
}


export async function confirmPasswordReset(
  membershipNumber,
  otp,
  password,
  confirmPassword
) {
  const csrfToken = await getCsrfToken()

  const response = await fetch(
    `${API_BASE_URL}/members/password-reset/confirm/`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': csrfToken,
      },
      credentials: 'include',
      body: JSON.stringify({
        membership_number: membershipNumber,
        otp: otp,
        password: password,
        confirm_password: confirmPassword,
      }),
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data.detail ||
      data.membership_number?.[0] ||
      data.otp?.[0] ||
      data.password?.[0] ||
      data.confirm_password?.[0] ||
      'Unable to reset password.'
    )
  }

  return data
}


/* ========================================
   MEMBER DASHBOARD
======================================== */

export async function getDashboard() {
  const response = await fetch(
    `${API_BASE_URL}/members/dashboard/`,
    {
      credentials: 'include',
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data.detail ||
      'Unable to load dashboard.'
    )
  }

  return data
}


/* ========================================
   MEMBER PROFILE
======================================== */

export async function getProfile() {
  const response = await fetch(
    `${API_BASE_URL}/members/profile/`,
    {
      credentials: 'include',
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data.detail ||
      'Unable to load profile.'
    )
  }

  return data
}


/* ========================================
   SAVINGS
======================================== */

export async function getSavings() {
  const response = await fetch(
    `${API_BASE_URL}/savings/`,
    {
      credentials: 'include',
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data.detail ||
      'Unable to load savings.'
    )
  }

  return data
}


/* ========================================
   LOANS
======================================== */

export async function getLoans() {
  const response = await fetch(
    `${API_BASE_URL}/loans/`,
    {
      credentials: 'include',
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data.detail ||
      'Unable to load loans.'
    )
  }

  return data
}


/* ========================================
   TRANSACTIONS
======================================== */

export async function getTransactions() {
  const response = await fetch(
    `${API_BASE_URL}/transactions/`,
    {
      credentials: 'include',
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data.detail ||
      'Unable to load transactions.'
    )
  }

  return data
}


/* ========================================
   PAYMENTS
======================================== */

export async function createPayment(
  purpose,
  amount,
  phoneNumber,
  loanId = null
) {
  const csrfToken = await getCsrfToken()

  const response = await fetch(
    `${API_BASE_URL}/payments/`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': csrfToken,
      },
      credentials: 'include',
      body: JSON.stringify({
        purpose: purpose,
        amount: amount,
        phone_number: phoneNumber,
        loan: loanId,
      }),
    }
  )

  const data = await response.json()

  if (!response.ok) {
    console.error(
      'Payment error:',
      data
    )

    const errorMessage =
      data.detail ||
      data.loan?.[0] ||
      data.amount?.[0] ||
      data.phone_number?.[0] ||
      data.purpose?.[0] ||
      data.error ||
      'Unable to initiate payment.'

    throw new Error(errorMessage)
  }

  return data
}


export async function getPayment(
  paymentId
) {
  const response = await fetch(
    `${API_BASE_URL}/payments/${paymentId}/`,
    {
      credentials: 'include',
    }
  )

  const data = await response.json()

  if (!response.ok) {
    const error = new Error(
      data.detail ||
      'Unable to load payment.'
    )

    error.status = response.status

    throw error
  }

  return data
}
/* ========================================
   CONTACT
======================================== */

export async function submitContactMessage(
  formData
) {
  const csrfToken = await getCsrfToken()

  const response = await fetch(
    `${API_BASE_URL}/contact/`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': csrfToken,
      },
      credentials: 'include',
      body: JSON.stringify(formData),
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data.error ||
      data.detail ||
      'Unable to send your message.'
    )
  }

  return data
}
 
/* ========================================
   GRACIOUS ASSISTANT
======================================== */

export async function sendAssistantMessage(
  message
) {
  const csrfToken = await getCsrfToken()

  const response = await fetch(
    `${API_BASE_URL}/assistant/`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': csrfToken,
      },
      credentials: 'include',
      body: JSON.stringify({
        message: message,
      }),
    }
  )

  const data = await response.json()

  if (!response.ok) {
    console.error(
      'Assistant API error:',
      {
        status: response.status,
        data: data,
      }
    )

    throw new Error(
      data.detail ||
      `Assistant request failed (${response.status}).`
    )
  }
  return data
}