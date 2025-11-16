import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const ProtectedRoute = ({ children }) => {
    const { token, isAuthenticated, loading, fetchUserDetails, userDetails } = useAuth();

    console.log('ProtectedRoute - token:', token);
    console.log('ProtectedRoute - isAuthenticated:', isAuthenticated);
    console.log('ProtectedRoute - loading:', loading);
    console.log('ProtectedRoute - userDetails:', userDetails);

    useEffect(() => {
        // Eğer token varsa ama kullanıcı detayları yoksa ve loading değilse, token'ı doğrula
        if (token && isAuthenticated && !userDetails && !loading) {
            console.log('ProtectedRoute - fetchUserDetails çağrılıyor');
            fetchUserDetails();
        }
    }, [token, isAuthenticated, userDetails, loading, fetchUserDetails]);

    // Loading durumunda loading göster
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-bg-surface">
                <div className="flex flex-col items-center gap-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand"></div>
                    <p className="text-text-secondary">Yükleniyor...</p>
                </div>
            </div>
        );
    }

    // Token yoksa veya authentication başarısızsa login'e yönlendir
    if (!token || !isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Her şey tamam, children'ı render et
    return children;
};

export default ProtectedRoute;
