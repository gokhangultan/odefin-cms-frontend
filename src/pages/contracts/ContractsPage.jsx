import React, { useEffect, useState } from 'react';
import DataTableComponent from '../../components/common/Datatable';
import AuthService from '../../services/AuthService';
import { useNavigate } from 'react-router-dom';

const ContractsPage = () => {
    const navigate = useNavigate();
    const [contracts, setContracts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [totalRecords, setTotalRecords] = useState(0);
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
    });
    const [filters, setFilters] = useState({
        searchText: '',
    });

    const columns = [
        {
            title: 'Sözleşme Başlığı',
            data: 'title',
            render: (data) => {
                return `
                    <div class="font-medium text-gray-900">
                        ${data}
                    </div>
                `;
            },
            className: 'min-w-[220px]',
        },
        {
            title: 'Slug',
            data: 'slug',
            render: (data) => {
                return `
                    <div class="text-gray-500 text-xs">
                        ${data}
                    </div>
                `;
            },
            className: 'min-w-[200px]',
        },
        {
            title: 'Durum',
            data: 'isActive',
            render: (data) => {
                const active = data === 1 || data === '1';
                return `
                    <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${active ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'}">
                        ${active ? 'Aktif' : 'Pasif'}
                    </span>
                `;
            },
            className: 'min-w-[100px]',
        },
        {
            title: 'Oluşturulma',
            data: 'createdAt',
            render: (data) => {
                if (!data) return '';
                const d = new Date(data);
                return `
                    <div class="text-gray-600 text-xs">
                        ${d.toLocaleDateString('tr-TR')}
                    </div>
                `;
            },
            className: 'min-w-[120px]',
        },
        {
            title: 'İşlemler',
            data: 'actions',
            render: (data, type, row) => {
                return `
                    <div class="flex items-center justify-center gap-2">
                        <button 
                            onclick="window.handleEditContract(${row.contractId})"
                            class="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Düzenle"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
                                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 7.125L16.875 4.5" />
                            </svg>
                        </button>
                    </div>
                `;
            },
            className: 'min-w-[80px] text-center',
            align: 'center',
        },
    ];

    const fetchContracts = async (page = 1, limit = 10, search = '') => {
        setLoading(true);
        setError('');
        try {
            const response = await AuthService.getContractList({
                page,
                limit,
                search,
                showOnlyActive: false,
            });

            if (response.data) {
                setContracts(response.data);
                setTotalRecords(response.pagination.total);
                setPagination(response.pagination);
            } else if (response.data?.data) {
                setContracts(response.data.data);
                setTotalRecords(response.data.pagination?.total || 0);
                setPagination(response.data.pagination || pagination);
            } else {
                setError('Sözleşme listesi alınamadı');
            }
        } catch (err) {
            console.error('Sözleşme listesi hatası:', err);
            setError(err.message || 'Sözleşme listesi yüklenirken hata oluştu');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchContracts();
    }, []);

    const handleEditContract = (contractId) => {
        navigate(`/contracts/detail/${contractId}`);
    };

    useEffect(() => {
        window.handleEditContract = handleEditContract;
        return () => {
            delete window.handleEditContract;
        };
    }, []);

    const handleAddContract = () => {
        navigate('/contracts/new');
    };

    const handlePageChange = (page) => {
        fetchContracts(page + 1, pagination.limit, filters.searchText);
    };

    const handlePageLengthChange = (length) => {
        fetchContracts(1, length, filters.searchText);
    };

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
        fetchContracts(1, pagination.limit, newFilters.searchText);
    };

    const addContractButton = (
        <button
            onClick={handleAddContract}
            className="bg-brand text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand/90 transition-colors flex items-center gap-2"
        >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Sözleşme Ekle
        </button>
    );

    return (
        <div className="w-full">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-text">Sözleşmeler</h1>
                <p className="text-text-secondary mt-1">
                    Platformda kullanılan sözleşmeleri yönetin
                </p>
            </div>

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

            <DataTableComponent
                title="Sözleşmeler"
                data={contracts}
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
                actionButton={addContractButton}
                onFilterChange={handleFilterChange}
                currentFilters={filters}
                loading={loading}
            />
        </div>
    );
};

export default ContractsPage;


