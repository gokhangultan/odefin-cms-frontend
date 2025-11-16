import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AuthService from '../../services/AuthService';
import { updateApiToken } from '../../services/apiClient';

// Token'ı localStorage'dan al ve eğer varsa isAuthenticated'ı true yap
const tokenFromStorage = localStorage.getItem('token');
console.log('AuthSlice initial state - tokenFromStorage:', tokenFromStorage);
console.log('AuthSlice initial state - isAuthenticated:', !!tokenFromStorage);

const initialState = {
    token: tokenFromStorage,
    isAuthenticated: !!tokenFromStorage, // Token varsa true, yoksa false
    loading: false,
    error: null,
    userDetails: null,
};

// Token'ı güncelleme yardımcı fonksiyonu
const updateToken = (token) => {
    if (token) {
        localStorage.setItem('token', token);
        updateApiToken(token);
    } else {
        localStorage.removeItem('token');
        updateApiToken(null);
    }
};

// 🔐 E-posta ve şifre ile giriş
export const login = createAsyncThunk(
    'auth/login',
    async ({ email, password }, thunkAPI) => {
        try {
            const response = await AuthService.login({ email, password });
            console.log('Login response:', response);

            // Response'dan token'ı al
            const token = response.token;

            // Token'ı kaydet
            updateToken(token);

            return { token };
        } catch (error) {
            console.error('Login error:', error);
            updateToken(null);
            return thunkAPI.rejectWithValue(error.message || 'Giriş başarısız');
        }
    }
);

// 🔐 OTP doğrulama
export const verifyOtp = createAsyncThunk(
    'auth/verifyOtp',
    async ({ otpCode }, thunkAPI) => {
        try {
            const response = await AuthService.verifyOtp({ otpCode });
            console.log(response);

            // Response'dan token'ı al
            const token = response.token;

            // Token'ı kaydet
            localStorage.setItem('token', token);
            updateApiToken(token);

            return token;
        } catch (error) {
            // OTP hata durumunda token'ı silme, sadece hata mesajı döndür
            // localStorage.removeItem('token');
            // updateApiToken(null);
            return thunkAPI.rejectWithValue(error.message || 'OTP doğrulama başarısız');
        }
    }
);

// 🔐 Kullanıcı detaylarını al (token doğrulama)
export const getUserDetails = createAsyncThunk(
    'auth/getUserDetails',
    async (_, thunkAPI) => {
        try {
            const response = await AuthService.getUserDetails();
            console.log('User details:', response);
            return response;
        } catch (error) {
            console.error('getUserDetails error:', error);
            // Token geçersizse temizle
            localStorage.removeItem('token');
            updateApiToken(null);
            return thunkAPI.rejectWithValue(error.message || 'Token geçersiz');
        }
    }
);



const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout: (state) => {
            localStorage.removeItem('token');
            updateApiToken(null);
            state.token = null;
            state.isAuthenticated = false;
            state.userDetails = null;
            state.error = null;
        },
        setAuthenticated: (state, action) => {
            state.isAuthenticated = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            // 📱 login
            .addCase(login.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.token = action.payload.token;
                state.isAuthenticated = true;
                state.loading = false;
            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.isAuthenticated = false;
                state.token = null;
            })
            // 📱 verifyOtp
            .addCase(verifyOtp.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(verifyOtp.fulfilled, (state, action) => {
                state.token = action.payload;
                state.isAuthenticated = true;
                state.loading = false;
            })
            .addCase(verifyOtp.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                // OTP hata durumunda token'ı silme, sadece hata mesajı göster
                // state.isAuthenticated = false;
                // state.token = null;
            })
            // 📱 getUserDetails
            .addCase(getUserDetails.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getUserDetails.fulfilled, (state, action) => {
                state.userDetails = action.payload;
                state.isAuthenticated = true;
                state.loading = false;
            })
            .addCase(getUserDetails.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.isAuthenticated = false;
                state.token = null;
                state.userDetails = null;
            })
    },
});

export const { logout, setAuthenticated } = authSlice.actions;
export default authSlice.reducer;
