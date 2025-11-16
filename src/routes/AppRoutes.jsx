// routes/AppRoutes.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '../pages/auth/login/LoginPage';
import DashboardPage from '../pages/dashboard/DashboardPage';
import MainLayout from '../layout/MainLayout';
import ContentPage from '../pages/content/ContentPage';
import UsersPage from '../pages/users/UsersPage';
import StatisticsPage from '../pages/statistics/StatisticsPage';
import PagesPage from '../pages/pages/PagesPage';
import PackagesPage from '../pages/packages/PackagesPage';
import CampaignsPage from '../pages/campaigns/CampaignsPage';
import ReferralsPage from '../pages/referrals/ReferralsPage';
import InboxPage from '../pages/inbox/InboxPage';
import ProtectedRoute from '../guards/ProtectedRoute';
import NewUserPage from '../pages/users/NewUserPage';
import DetailUserPage from '../pages/users/DetailUserPage';
import NewContentPage from '../pages/content/NewContentPage';
import ContentDetailPage from '../pages/content/ContentDetailPage';
import SocialLinksPage from '../pages/settings/SocialLinksPage';
import FaqPage from '../pages/faq/FaqPage';
import ContractsPage from '../pages/contracts/ContractsPage';
import NewContractPage from '../pages/contracts/NewContractPage';
import ContractDetailPage from '../pages/contracts/ContractDetailPage';

const AppRoutes = () => {
    return (
        <Routes>
            {/* Public Route */}
            <Route path="/login" element={<LoginPage />} />

            {/* Root path redirect to dashboard */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            {/* Protected Routes with MainLayout */}
            <Route path="/dashboard" element={
                <ProtectedRoute>
                    <MainLayout>
                        <DashboardPage />
                    </MainLayout>
                </ProtectedRoute>
            } />

            <Route path="/content" element={
                <ProtectedRoute>
                    <MainLayout>
                        <ContentPage />
                    </MainLayout>
                </ProtectedRoute>
            } />
            <Route path="/content/new" element={
                <ProtectedRoute>
                    <MainLayout>
                        <NewContentPage />
                    </MainLayout>
                </ProtectedRoute>
            } />
            <Route path="/content/detail/:id" element={
                <ProtectedRoute>
                    <MainLayout>
                        <ContentDetailPage />
                    </MainLayout>
                </ProtectedRoute>
            } />

            <Route path="/users" element={
                <ProtectedRoute>
                    <MainLayout>
                        <UsersPage />
                    </MainLayout>
                </ProtectedRoute>
            } />

            <Route path="/users/new" element={
                <ProtectedRoute>
                    <MainLayout>
                        <NewUserPage />
                    </MainLayout>
                </ProtectedRoute>
            } />

            <Route path="/users/detail/:id" element={
                <ProtectedRoute>
                    <MainLayout>
                        <DetailUserPage />
                    </MainLayout>
                </ProtectedRoute>
            } />

            <Route path="/statistics" element={
                <ProtectedRoute>
                    <MainLayout>
                        <StatisticsPage />
                    </MainLayout>
                </ProtectedRoute>
            } />

            <Route path="/pages" element={
                <ProtectedRoute>
                    <MainLayout>
                        <PagesPage />
                    </MainLayout>
                </ProtectedRoute>
            } />

            <Route path="/contracts" element={
                <ProtectedRoute>
                    <MainLayout>
                        <ContractsPage />
                    </MainLayout>
                </ProtectedRoute>
            } />
            <Route path="/contracts/new" element={
                <ProtectedRoute>
                    <MainLayout>
                        <NewContractPage />
                    </MainLayout>
                </ProtectedRoute>
            } />
            <Route path="/contracts/detail/:id" element={
                <ProtectedRoute>
                    <MainLayout>
                        <ContractDetailPage />
                    </MainLayout>
                </ProtectedRoute>
            } />

            <Route path="/packages" element={
                <ProtectedRoute>
                    <MainLayout>
                        <PackagesPage />
                    </MainLayout>
                </ProtectedRoute>
            } />

            <Route path="/campaigns" element={
                <ProtectedRoute>
                    <MainLayout>
                        <CampaignsPage />
                    </MainLayout>
                </ProtectedRoute>
            } />

            <Route path="/referrals" element={
                <ProtectedRoute>
                    <MainLayout>
                        <ReferralsPage />
                    </MainLayout>
                </ProtectedRoute>
            } />

            <Route path="/inbox" element={
                <ProtectedRoute>
                    <MainLayout>
                        <InboxPage />
                    </MainLayout>
                </ProtectedRoute>
            } />
            <Route path="/faq" element={
                <ProtectedRoute>
                    <MainLayout>
                        <FaqPage />
                    </MainLayout>
                </ProtectedRoute>
            } />
            <Route path="/settings/social-links" element={
                <ProtectedRoute>
                    <MainLayout>
                        <SocialLinksPage />
                    </MainLayout>
                </ProtectedRoute>
            } />

            {/* Redirect to login for all other routes */}
            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
};

export default AppRoutes;
