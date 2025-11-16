// hooks/useAuth.js
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { login, logout, verifyOtp, getUserDetails } from '../store/slices/authSlice';

const useAuth = () => {
    const dispatch = useAppDispatch();
    const { token, isAuthenticated, loading, error, userDetails } = useAppSelector((state) => state.auth);

    const loginUser = (email, password) => {
        return dispatch(login({ email, password }));
    };

    const verifyOtpCode = (otpCode) => {
        return dispatch(verifyOtp({ otpCode }));
    };

    const fetchUserDetails = () => {
        return dispatch(getUserDetails());
    };

    return {
        token,
        isAuthenticated,
        loading,
        error,
        userDetails,
        login: loginUser,
        verifyOtp: verifyOtpCode,
        fetchUserDetails,
        logout: () => dispatch(logout()),
    };
};

export default useAuth;
