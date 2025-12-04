import DashboardPage from './pages/DashboardPage'
import CreateRfpPage from './pages/rfp/CreateRfpPage'
import RfpDetailsPage from './pages/rfp/RfpDetailsPage'
import ComparePage from './pages/rfp/ComparePage'
import ContentLibraryPage from './pages/library/ContentLibraryPage'

import VendorsListPage from './pages/vendors/VendorsListPage'
import VendorDetailsPage from './pages/vendors/VendorDetailsPage'
import VendorCreatePage from './pages/vendors/VendorCreatePage'
import VendorEditPage from './pages/vendors/VendorEditPage' 

export const routes = [
  { path: '/', element: DashboardPage },
  { path: '/rfp/create', element: CreateRfpPage },
  { path: '/rfp/:id', element: RfpDetailsPage },
  { path: '/rfp/:id/compare', element: ComparePage },
  { path: '/library', element: ContentLibraryPage },

  // Vendors
  { path: '/vendors', element: VendorsListPage },
  { path: '/vendors/create', element: VendorCreatePage },
  { path: '/vendors/:id', element: VendorDetailsPage },
  { path: '/vendors/:id/edit', element: VendorEditPage }
]
