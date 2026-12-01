import { Routes, Route } from 'react-router-dom'

import ProtectedRoute from './ProtectedRoute'
import MemberLayout from '../layouts/MemberLayout'

import Home from '../pages/Home'
import About from '../pages/About'
import Savings from '../pages/Savings'
import Loans from '../pages/Loans'
import Membership from '../pages/Membership'
import Downloads from '../pages/Downloads'
import Contact from '../pages/Contact'
import Login from '../pages/Login'
import ForgotPassword from '../pages/ForgotPassword'
import Register from '../pages/Register'
import VerifyOTP from '../pages/VerifyOTP'

import Dashboard from '../pages/Dashboard'
import MemberSavings from '../pages/MemberSavings'
import MemberLoans from '../pages/MemberLoans'
import MemberTransactions from '../pages/MemberTransactions'
import MemberProfile from '../pages/MemberProfile'
import MemberPayments from '../pages/MemberPayments'

function AppRoutes() {
  return (
    <Routes>

      {/* Public Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/savings" element={<Savings />} />
      <Route path="/loans" element={<Loans />} />
      <Route path="/membership" element={<Membership />} />
      <Route path="/downloads" element={<Downloads />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify-otp" element={<VerifyOTP />} />

      {/* Protected Member Pages */}
      <Route element={<ProtectedRoute />}>

        <Route element={<MemberLayout />}>

          <Route path="/member/dashboard" element={<Dashboard />} />

          <Route path="/member/savings" element={<MemberSavings />} />

          <Route path="/member/loans" element={<MemberLoans />} />

          <Route path="/member/transactions" element={<MemberTransactions />} />

          <Route path="/member/profile" element={<MemberProfile />} />

          <Route path="/member/payments" element={<MemberPayments />} />

        </Route>

      </Route>

    </Routes>
  )
}

export default AppRoutes