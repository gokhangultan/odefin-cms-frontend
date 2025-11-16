import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../../store/hooks';
import { login } from '../../../store/slices/authSlice';
import LoginForm from '../../../components/auth/LoginForm';
import LoginVisual from '../../../components/auth/LoginVisual';
import '../../../i18n';

const LoginPage = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError('');

        try {
            // Redux login action'ını kullan
            const result = await dispatch(login({ email, password }));
            console.log('Login result:', result);

            // Login başarılıysa dashboard'a yönlendir
            if (result.type === 'auth/login/fulfilled') {
                console.log('Login başarılı, dashboard\'a yönlendiriliyor...');
                navigate('/dashboard');
            } else {
                setError('Giriş başarısız. Lütfen bilgilerinizi kontrol edin.');
            }
        } catch (err) {
            console.error('Login hatası:', err);
            setError(err.message || 'Giriş başarısız. Lütfen bilgilerinizi kontrol edin.');
        } finally {
            setLoading(false);
        }
    };



    return (
        <div className="h-screen p-4 flex flex-col lg:flex-row bg-bg-surface relative overflow-hidden">
            <div className="flex items-center justify-center w-full h-full">
                <LoginForm
                    email={email}
                    setEmail={setEmail}
                    password={password}
                    setPassword={setPassword}
                    handleSubmit={handleSubmit}
                    loading={loading}
                    error={error}
                />
            </div>
            <LoginVisual />
        </div>
    );
};

export default LoginPage;
