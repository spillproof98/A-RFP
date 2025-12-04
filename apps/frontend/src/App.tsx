import React from 'react'
import Topbar from './components/layout/Topbar'
import Sidebar from './components/layout/Sidebar'
import { Routes, Route } from 'react-router-dom'

import DashboardPage from './pages/DashboardPage'
import CreateRfpPage from './pages/rfp/CreateRfpPage'
import RfpDetailsPage from './pages/rfp/RfpDetailsPage'
import ComparePage from './pages/rfp/ComparePage'
import ContentLibraryPage from './pages/library/ContentLibraryPage'

import VendorsListPage from './pages/vendors/VendorsListPage'
import VendorCreatePage from './pages/vendors/VendorCreatePage'
import VendorDetailsPage from './pages/vendors/VendorDetailsPage'
import VendorEditPage from './pages/vendors/VendorEditPage'

export default function App() {
  return (
    <div className="app-shell">
      <Topbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 min-h-screen">
          <Routes>
            <Route path="/" element={<DashboardPage />} />

            <Route path="/rfp/create" element={<CreateRfpPage />} />
            <Route path="/rfp/:id" element={<RfpDetailsPage />} />
            <Route path="/rfp/:id/compare" element={<ComparePage />} />

            <Route path="/library" element={<ContentLibraryPage />} />

            {/* Vendor Routes */}
            <Route path="/vendors" element={<VendorsListPage />} />
            <Route path="/vendors/create" element={<VendorCreatePage />} />
            <Route path="/vendors/:id" element={<VendorDetailsPage />} />
            <Route path="/vendors/:id/edit" element={<VendorEditPage />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
