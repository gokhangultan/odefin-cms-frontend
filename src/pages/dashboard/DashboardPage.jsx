import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import statisticsService from '../../services/statisticsService';

// Icons (SVG Data URLs from Cloudflare)
const DocumentIcon = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M16.5%204H8C6.93913%204%205.92172%204.42143%205.17157%205.17157C4.42143%205.92172%204%206.93913%204%208V16.5C4%2017.5609%204.42143%2018.5783%205.17157%2019.3284C5.92172%2020.0786%206.93913%2020.5%208%2020.5H14.843C15.3684%2020.5%2015.8887%2020.3965%2016.3741%2020.1954C16.8595%2019.9943%2017.3005%2019.6996%2017.672%2019.328L19.328%2017.672C19.6996%2017.3005%2019.9943%2016.8595%2020.1954%2016.3741C20.3965%2015.8887%2020.5%2015.3684%2020.5%2014.843V8C20.5%206.93913%2020.0786%205.92172%2019.3284%205.17157C18.5783%204.42143%2017.5609%204%2016.5%204Z'%20stroke='%231A1A1A'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M20.5%2014H17C16.2044%2014%2015.4413%2014.3161%2014.8787%2014.8787C14.3161%2015.4413%2014%2016.2044%2014%2017V20.5M8%208H15.5M8%2012H13'%20stroke='%231A1A1A'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e";

const UserIcon = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M19%2020.75C19.2652%2020.75%2019.5196%2020.6446%2019.7071%2020.4571C19.8946%2020.2696%2020%2020.0152%2020%2019.75V18.504C20.004%2015.698%2016.026%2013.5%2012%2013.5C7.974%2013.5%204%2015.698%204%2018.504V19.75C4%2020.0152%204.10536%2020.2696%204.29289%2020.4571C4.48043%2020.6446%204.73478%2020.75%205%2020.75H19ZM15.604%206.854C15.604%207.32728%2015.5108%207.79593%2015.3297%208.23319C15.1485%208.67045%2014.8831%209.06775%2014.5484%209.40241C14.2138%209.73707%2013.8164%2010.0025%2013.3792%2010.1837C12.9419%2010.3648%2012.4733%2010.458%2012%2010.458C11.5267%2010.458%2011.0581%2010.3648%2010.6208%2010.1837C10.1836%2010.0025%209.78625%209.73707%209.45159%209.40241C9.11692%209.06775%208.85146%208.67045%208.67034%208.23319C8.48922%207.79593%208.396%207.32728%208.396%206.854C8.396%205.89816%208.77571%204.98147%209.45159%204.30559C10.1275%203.62971%2011.0442%203.25%2012%203.25C12.9558%203.25%2013.8725%203.62971%2014.5484%204.30559C15.2243%204.98147%2015.604%205.89816%2015.604%206.854Z'%20stroke='%231A1A1A'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e";

const CalendarIcon = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M8%204V8M16%204V8M4%2012H20M6%206H18C19.1046%206%2020%206.89543%2020%208V18C20%2019.1046%2019.1046%2020%2018%2020H6C4.89543%2020%204%2019.1046%204%2018V8C4%206.89543%204.89543%206%206%206Z'%20stroke='%231A1A1A'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e";

const MailIcon = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M18.25%204.25H5.75C4.09315%204.25%202.75%205.59315%202.75%207.25V16.75C2.75%2018.4069%204.09315%2019.75%205.75%2019.75H18.25C19.9069%2019.75%2021.25%2018.4069%2021.25%2016.75V7.25C21.25%205.59315%2019.9069%204.25%2018.25%204.25Z'%20stroke='%231A1A1A'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M2.75%208L11.165%2011.866C11.4269%2011.9863%2011.7118%2012.0486%2012%2012.0486C12.2882%2012.0486%2012.5731%2011.9863%2012.835%2011.866L21.25%208'%20stroke='%231A1A1A'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e";

const PlusIcon = "data:image/svg+xml,%3csvg%20width='14'%20height='14'%20viewBox='0%200%2014%2014'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_5301_707)'%3e%3cpath%20opacity='0.1'%20d='M9.29479%200.758789H4.764C3.71716%200.758789%202.7132%201.17464%201.97297%201.91487C1.23275%202.65509%200.816895%203.65906%200.816895%204.70589V9.23668C0.816895%2010.2835%201.23275%2011.2875%201.97297%2012.0277C2.7132%2012.7679%203.71716%2013.1838%204.764%2013.1838H9.29479C10.3416%2013.1838%2011.3456%2012.7679%2012.0858%2012.0277C12.826%2011.2875%2013.2419%2010.2835%2013.2419%209.23668V4.70589C13.2419%203.65906%2012.826%202.65509%2012.0858%201.91487C11.3456%201.17464%2010.3416%200.758789%209.29479%200.758789Z'%20fill='%2399A1B7'/%3e%3c/g%3e%3c/svg%3e";

const ChartIcon = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M3%203v18h18'%20stroke='%231A1A1A'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M18%207l-5%205-3-3-4%204'%20stroke='%231A1A1A'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e";

const LightBulbIcon = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M8.78393%2019.283L7.53293%2020.033C6.90093%2020.411%206.58493%2020.601%206.26093%2020.67C5.82093%2020.764%205.36393%2020.707%204.96093%2020.51C4.66293%2020.363%204.40293%2020.102%203.88093%2019.58C3.36093%2019.06%203.09993%2018.799%202.95393%2018.501C2.75619%2018.098%202.69983%2017.6401%202.79393%2017.201C2.86193%2016.876%203.05193%2016.559%203.42993%2015.927L7.78593%208.64505C8.50393%207.44505%208.86293%206.84505%209.35593%206.58405C9.78893%206.35405%2010.2909%206.29305%2010.7659%206.40905C11.3099%206.54205%2011.8039%207.03705%2012.7919%208.02605L15.4279%2010.664C16.4159%2011.653%2016.9099%2012.147%2017.0439%2012.69C17.1599%2013.166%2017.0979%2013.669%2016.8689%2014.102C16.6079%2014.596%2016.0089%2014.955%2014.8089%2015.674L13.5389%2016.435M8.78393%2019.283C8.97807%2019.6809%209.26449%2020.0266%209.61931%2020.2913C9.97412%2020.556%2010.3871%2020.7321%2010.8237%2020.8049C11.2604%2020.8777%2011.7081%2020.8451%2012.1297%2020.7098C12.5512%2020.5745%2012.9342%2020.3404%2013.2469%2020.027C13.7134%2019.56%2013.9987%2018.9424%2014.052%2018.2845C14.1053%2017.6266%2013.9241%2016.9711%2013.5389%2016.435M8.78393%2019.283L13.5389%2016.435'%20stroke='%231A1A1A'%20stroke-width='1.5'/%3e%3cpath%20d='M20.0069%204.40402L17.5419%206.87002M21.2509%209.87702H18.7609M14.5369%203.15802V5.65002'%20stroke='%231A1A1A'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e";

// Stat Card Component
const StatCard = ({ iconSrc, title, value, subtitle }) => (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
        <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <img src={iconSrc} alt={title} className="w-6 h-6" />
            </div>
        </div>
        <div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
            <p className="text-sm font-medium text-gray-700 mb-1">{title}</p>
            <p className="text-xs text-gray-500">{subtitle}</p>
        </div>
    </div>
);

const DashboardPage = () => {
    const navigate = useNavigate();
    const { userDetails } = useAuth();
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(null);
    const [recentActivities, setRecentActivities] = useState([]);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        setLoading(true);
        try {
            const overviewData = await statisticsService.getStatisticsOverview();
            if (overviewData) {
                setStats(overviewData.overview);
            }

            const recentBlogs = await statisticsService.getRecentBlogs();
            if (recentBlogs) {
                setRecentActivities(
                    recentBlogs.map(blog => ({
                        ...blog,
                        type: 'blog',
                        description: blog.title,
                        date: new Date(blog.createdAt).toLocaleDateString('tr-TR')
                    }))
                );
            }
        } catch (error) {
            console.error('Dashboard verileri alınamadı:', error);
        } finally {
            setLoading(false);
        }
    };

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Günaydın';
        if (hour < 18) return 'İyi Günler';
        return 'İyi Akşamlar';
    };

    const getInitials = (name, surname) => {
        return `${name?.charAt(0) || ''}${surname?.charAt(0) || ''}`.toUpperCase();
    };

    const quickActions = [
        {
            title: 'Yeni Blog Yaz',
            description: 'Yeni içerik oluştur',
            icon: PlusIcon,
            color: 'bg-blue-500',
            action: () => navigate('/content/new')
        },
        {
            title: 'Blogları Görüntüle',
            description: 'Tüm içerikleri listele',
            icon: DocumentIcon,
            color: 'bg-blue-500',
            action: () => navigate('/content')
        },
        {
            title: 'İstatistikler',
            description: 'Detaylı analiz görüntüle',
            icon: ChartIcon,
            color: 'bg-purple-500',
            action: () => navigate('/statistics')
        },
        {
            title: 'Kullanıcılar',
            description: 'Kullanıcı yönetimi',
            icon: UserIcon,
            color: 'bg-green-500',
            action: () => navigate('/users')
        },
        {
            title: 'İletişim',
            description: 'Gelen mesajlar',
            icon: MailIcon,
            color: 'bg-orange-500',
            action: () => navigate('/inbox')
        },
        {
            title: 'İletişim Formu',
            description: 'Website mesajları',
            icon: LightBulbIcon,
            color: 'bg-pink-500',
            action: () => navigate('/inbox')
        }
    ];

    const currentDate = new Date().toLocaleDateString('tr-TR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
    });

    return (
        <div className="w-full">
            {/* Header with Date and User */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        {getGreeting()}, {userDetails?.name || 'Kullanıcı'}!
                    </h1>
                    <p className="text-gray-600">
                        Odefin Yönetim Paneline hoş geldiniz
                    </p>
                </div>
                
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-gray-600">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="text-sm">{currentDate}</span>
                    </div>
                    
                    {userDetails && (
                        <div className="flex items-center gap-3">
                            <div className="text-right">
                                <p className="text-sm font-medium text-gray-900">
                                    {userDetails.name} {userDetails.surname}
                                </p>
                                <p className="text-xs text-gray-500">{userDetails.role}</p>
                            </div>
                            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                                <span className="text-white font-bold text-lg">
                                    {getInitials(userDetails.name, userDetails.surname)}
                                </span>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Statistics Cards */}
            {!loading && stats && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        iconSrc={DocumentIcon}
                        title="Toplam Blog"
                        value={stats.totalBlogs?.toString() || '0'}
                        subtitle="Tüm zamanlar"
                    />
                    <StatCard
                        iconSrc={DocumentIcon}
                        title="Yayınlanan Blog"
                        value={stats.publishedBlogs?.toString() || '0'}
                        subtitle="Aktif içerikler"
                    />
                    <StatCard
                        iconSrc={UserIcon}
                        title="Toplam Kullanıcı"
                        value={stats.totalUsers?.toString() || '0'}
                        subtitle="Aktif kullanıcılar"
                    />
                    <StatCard
                        iconSrc={CalendarIcon}
                        title="Son 7 Gün"
                        value={stats.recentBlogs?.toString() || '0'}
                        subtitle="Yeni bloglar"
                    />
                </div>
            )}

            {/* Quick Actions */}
            <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Hızlı İşlemler</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {quickActions.map((action, index) => (
                        <button
                            key={index}
                            onClick={action.action}
                            className="bg-white rounded-lg border border-gray-200 p-6 hover:border-blue-500 hover:shadow-lg transition-all duration-200 text-left group"
                        >
                            <div className="flex items-start gap-4">
                                <div className={`${action.color} w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                    <img
                                        src={action.icon}
                                        alt={action.title}
                                        className="w-6 h-6 filter brightness-0 invert"
                                    />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-base font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                                        {action.title}
                                    </h3>
                                    <p className="text-sm text-gray-500">{action.description}</p>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Recent Activities */}
            {recentActivities.length > 0 && (
                <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Son Aktiviteler</h2>
                    <div className="bg-white rounded-lg border border-gray-200 p-6">
                        <div className="space-y-4">
                            {recentActivities.map((activity) => (
                                <div
                                    key={activity.blogId}
                                    className="flex items-center gap-4 pb-4 border-b border-gray-200 last:border-0 last:pb-0"
                                >
                                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                                        <img src={DocumentIcon} alt="Activity" className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-gray-900 truncate">
                                            {activity.description}
                                        </p>
                                        <p className="text-xs text-gray-500">{activity.date}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Loading State */}
            {loading && (
                <div className="flex justify-center items-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            )}
        </div>
    );
};

export default DashboardPage;
