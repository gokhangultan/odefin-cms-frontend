import React, { useState, useEffect } from 'react';
import DataTableComponent from '../../components/common/Datatable';
import AuthService from '../../services/AuthService';
import { useNavigate } from 'react-router-dom';
import { getStatusBadgeHTML } from '../../components/common/StatusBadge';

const UsersPage = () => {
    const navigate = useNavigate();
    // State'ler
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [totalRecords, setTotalRecords] = useState(0);
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
        hasNext: false,
        hasPrev: false
    });

    // DataTable için sütun tanımları
    const columns = [
        {
            title: "Ad Soyad",
            data: "name",
            render: (data, type, row) => {
                const fullName = `${row.name || ''} ${row.surname || ''}`.trim();
                const initials = fullName
                    ? fullName.split(' ').filter(Boolean).map(n => n[0]).join('').toUpperCase()
                    : 'K';
                let avatarUrl = '';
                if (row.avatar) {
                    const clean = String(row.avatar).replace(/^https?:\/\/cdn\.odefin\.com\//, '').replace(/^\/+/, '');
                    avatarUrl = `https://cdn.odefin.com/${clean}`;
                }
                return `
                    <div class="flex items-center gap-3">
                        <div class="w-8 h-8 rounded-full overflow-hidden border border-gray-200 flex items-center justify-center bg-gray-100 flex-shrink-0">
                            ${
                                avatarUrl
                                    ? `<img src="${avatarUrl}" alt="${fullName}" class="w-full h-full object-cover" />`
                                    : `<span class="text-[11px] font-semibold text-gray-600">${initials}</span>`
                            }
                        </div>
                        <div class="flex flex-col">
                            <div class="font-medium text-gray-900 text-sm">${fullName || '-'}</div>
                            <div class="text-xs text-gray-500">${row.role || ''}</div>
                        </div>
                    </div>
                `;
            },
            className: "min-w-[220px]"
        },
        {
            title: "E-posta",
            data: "mail",
            render: (data) => {
                return `
                    <div class="text-gray-600 text-sm">
                        ${data || 'E-posta belirtilmemiş'}
                    </div>
                `;
            },
            className: "min-w-[200px]"
        },
        {
            title: "Rol",
            data: "role",
            render: (data) => {
                return `
                    <div class="text-gray-900 text-sm">
                        ${data}
                    </div>
                `;
            },
            className: "min-w-[100px]"
        },
        {
            title: "Durum",
            data: "deletedAt",
            align: "center",
            render: (data, type, row) => {
                const isActive = !data || data === null;
                const statusCode = isActive ? 1 : 2;
                return getStatusBadgeHTML(statusCode, 'user');
            },
            className: "min-w-[100px]"
        },
        {
            title: "İşlemler",
            data: "actions",
            render: (data, type, row) => {
                return `
                    <div class="flex items-center justify-center">
                        <button 
                            onclick="window.handleViewUser(${row.userId})"
                            class="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Görüntüle"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </button>
                    </div>
                `;
            },
            className: "min-w-[80px] text-center",
            align: "center"
        }
    ];

    // Filtre state'i
    const [filters, setFilters] = useState({
        searchText: "",
        status: "",
        startDate: null,
        endDate: null
    });

    // API'den kullanıcı listesini çek
    const fetchUsers = async (page = 1, limit = 10, search = "") => {
        setLoading(true);
        setError('');

        try {
            const response = await AuthService.getUserList({
                page,
                limit,
                search,
                sortBy: "createdAt",
                sortOrder: "DESC"
            });

            console.log('Kullanıcı listesi response:', response);

            if (response.data) {
                setUsers(response.data);
                setTotalRecords(response.pagination.total);
                setPagination(response.pagination);
            } else {
                setError('Kullanıcı listesi alınamadı');
            }
        } catch (err) {
            console.error('Kullanıcı listesi hatası:', err);
            setError(err.message || 'Kullanıcı listesi yüklenirken hata oluştu');
        } finally {
            setLoading(false);
        }
    };

    // Component mount olduğunda veri çek
    useEffect(() => {
        fetchUsers();
    }, []);

    // Event handlers
    const handleViewUser = (userId) => {
        console.log('Kullanıcı görüntüle:', userId);
        navigate(`/users/detail/${userId}`);
    };

    // Global fonksiyonları window objesine ekle (DataTable onclick için)
    useEffect(() => {
        window.handleViewUser = handleViewUser;

        return () => {
            delete window.handleViewUser;
        };
    }, []);

    const handleAddUser = () => {
        console.log('Yeni kullanıcı ekle');
        navigate('/users/new');
    };

    const handlePageChange = (page) => {
        fetchUsers(page + 1, pagination.limit, filters.searchText);
    };

    const handlePageLengthChange = (length) => {
        fetchUsers(1, length, filters.searchText);
    };

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
        fetchUsers(1, pagination.limit, newFilters.searchText);
    };

    // Kullanıcı ekle butonu
    const addUserButton = (
        <button
            onClick={handleAddUser}
            className="bg-brand text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand/90 transition-colors flex items-center gap-2"
        >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Kullanıcı Ekle
        </button>
    );

    return (
        <div className="w-full">
            {/* Page Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-text">Kullanıcı Yönetimi</h1>
                <p className="text-text-secondary mt-1">
                    Kullanıcıları yönetin ve hesaplarını kontrol edin
                </p>
            </div>

            {/* Error Message */}
            {error && (
                <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-red-600">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                        </svg>
                        <p className="text-red-600 text-sm font-medium">{error}</p>
                    </div>
                </div>
            )}

            {/* DataTable */}
            <DataTableComponent
                title="Kullanıcılar"
                data={users}
                columns={columns}
                totalRecords={totalRecords}
                currentPage={pagination.page - 1}
                pageLength={pagination.limit}
                onPageChange={handlePageChange}
                onPageLengthChange={handlePageLengthChange}
                filtersEnabled={true}
                showStatusFilter={false}
                showDateFilter={false}
                showSearchFilter={true}
                actionButton={addUserButton}
                onFilterChange={handleFilterChange}
                currentFilters={filters}
                loading={loading}
            />
        </div>
    );
};

export default UsersPage;
