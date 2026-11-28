import { Suspense, lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute, RequireAuth } from '../components/access/PermissionGuard'
import { LoadingState } from '../components/feedback/states'
import { AppLayout } from '../components/layout/AppLayout'
import { HOME_PAGE } from '../config/permissions'
import { pagePath } from '../config/navigation'
import { useRole } from '../contexts/RoleContext'
import { SystemPage } from '../pages/system/SystemPage'

const LoginPage = lazy(() => import('../pages/auth/LoginPage').then((m) => ({ default: m.LoginPage })))
const ExecutiveOverviewPage = lazy(() =>
  import('../pages/executive/ExecutiveOverviewPage').then((m) => ({ default: m.ExecutiveOverviewPage })),
)
const SalesPerformancePage = lazy(() =>
  import('../pages/sales/SalesPerformancePage').then((m) => ({ default: m.SalesPerformancePage })),
)
const CustomersPage = lazy(() => import('../pages/customers/CustomersPage').then((m) => ({ default: m.CustomersPage })))
const Customer360Page = lazy(() =>
  import('../pages/customers/Customer360Page').then((m) => ({ default: m.Customer360Page })),
)
const OpportunitiesPage = lazy(() =>
  import('../pages/opportunities/OpportunitiesPage').then((m) => ({ default: m.OpportunitiesPage })),
)
const ProductsPage = lazy(() => import('../pages/products/ProductsPage').then((m) => ({ default: m.ProductsPage })))
const ModelsPage = lazy(() => import('../pages/models/ModelsPage').then((m) => ({ default: m.ModelsPage })))
const AdminPage = lazy(() => import('../pages/admin/AdminPage').then((m) => ({ default: m.AdminPage })))

function HomeRedirect() {
  const { role } = useRole()
  return <Navigate to={role ? pagePath(HOME_PAGE[role]) : '/login'} replace />
}

export function AppRouter() {
  return (
    <Suspense fallback={<LoadingState />}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/session-expired" element={<SystemPage kind="expired" />} />
        <Route
          element={
            <RequireAuth>
              <AppLayout />
            </RequireAuth>
          }
        >
          <Route index element={<HomeRedirect />} />
          <Route
            path="executive"
            element={
              <ProtectedRoute page="executive">
                <ExecutiveOverviewPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="sales"
            element={
              <ProtectedRoute page="sales">
                <SalesPerformancePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="customers"
            element={
              <ProtectedRoute page="customers">
                <CustomersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="customers/preview"
            element={
              <ProtectedRoute page="customer360">
                <Customer360Page />
              </ProtectedRoute>
            }
          />
          <Route
            path="customers/:customerId"
            element={
              <ProtectedRoute page="customer360">
                <Customer360Page />
              </ProtectedRoute>
            }
          />
          <Route
            path="opportunities"
            element={
              <ProtectedRoute page="opportunities">
                <OpportunitiesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="products"
            element={
              <ProtectedRoute page="products">
                <ProductsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="models"
            element={
              <ProtectedRoute page="models">
                <ModelsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin"
            element={
              <ProtectedRoute page="admin">
                <AdminPage />
              </ProtectedRoute>
            }
          />
          <Route path="403" element={<SystemPage kind="forbidden" />} />
          <Route path="*" element={<SystemPage kind="notFound" />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
