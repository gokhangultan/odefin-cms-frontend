import { useEffect, useRef, useState } from "react";
import { Divider } from "@mui/material";
import $ from "jquery";
import "datatables.net";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import MobileCardView from "./MobileCardView";

import { registerLocale } from "react-datepicker";
import tr from 'date-fns/locale/tr';
import { format } from 'date-fns';
import CustomDropdown from "./CustomDropdown";
import CalendarIcon from "../../assets/icons/calendar.svg";
import CloseIcon from "../../assets/icons/close.svg";
registerLocale('tr', tr);

// DatePicker için özel stil
const datePickerWrapperStyles = `
  .react-datepicker-wrapper {
    width: 100%;
  }
  .react-datepicker-popper {
    z-index: 9999 !important;
  }
  .react-datepicker {
    font-family: inherit;
    border: 1px solid #DBDFE9;
    border-radius: 16px;
    background-color: #fff;
    min-width: 600px;
    display: flex;
    flex-direction: row;
    justify-content: center;
    box-shadow: 0 8px 32px 0 rgba(31, 41, 55, 0.18), 0 1.5px 4px 0 rgba(31, 41, 55, 0.08);
    padding: 18px 18px 12px 18px;
    margin-top: 8px;
    border-top: 4px solid #1B84FF;
  }
  .react-datepicker__month-container {
    min-width: 280px;
    display: inline-block;
    vertical-align: top;
    margin: 0 8px;
  }
  .react-datepicker__header {
    background-color: #F5F8FA;
    border-bottom: 1px solid #E4E6EF;
    padding: 16px 0 8px 0;
    border-top-left-radius: 16px;
    border-top-right-radius: 16px;
  }
  .react-datepicker__current-month {
    font-size: 15px;
    font-weight: 600;
    color: #1B1C22;
    letter-spacing: 0.01em;
  }
  .react-datepicker__day-name {
    color: #7B849B;
    margin: 4px;
    font-size: 13px;
    font-weight: 500;
  }
  .react-datepicker__day {
    width: 36px;
    height: 36px;
    line-height: 36px;
    margin: 2px;
    border-radius: 8px;
    color: #1B1C22;
    font-size: 14px;
    font-weight: 500;
    transition: background 0.15s, color 0.15s;
  }
  .react-datepicker__day:hover {
    background-color: #F1F5FF;
    color: #1B84FF;
  }
  .react-datepicker__day--selected,
  .react-datepicker__day--in-selecting-range,
  .react-datepicker__day--in-range {
    background-color: #1B84FF !important;
    color: #fff !important;
    border-radius: 8px;
  }
  .react-datepicker__day--keyboard-selected {
    background-color: #E4E6EF;
    color: #1B84FF;
  }
  .react-datepicker__day--outside-month {
    color: #B5B7C8;
    opacity: 0.6;
  }
  .react-datepicker__navigation {
    top: 18px;
  }
  .react-datepicker__navigation--previous,
  .react-datepicker__navigation--next {
    border-radius: 50%;
    width: 32px;
    height: 32px;
    background: #F5F8FA;
    border: none;
    transition: background 0.15s;
  }
  .react-datepicker__navigation--previous:hover,
  .react-datepicker__navigation--next:hover {
    background: #E4E6EF;
  }
  .react-datepicker__close-icon {
    right: 18px;
    top: 18px;
    background: #F5F8FA;
    border-radius: 50%;
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .react-datepicker__close-icon::after {
    background-size: 16px 16px;
    width: 16px;
    height: 16px;
  }
  .dark .react-datepicker {
    background-color: #23272F;
    border-color: #2D2D3D;
    box-shadow: 0 8px 32px 0 rgba(31, 41, 55, 0.28), 0 1.5px 4px 0 rgba(31, 41, 55, 0.18);
  }
  .dark .react-datepicker__header {
    background-color: #23272F;
    border-color: #2D2D3D;
  }
  .dark .react-datepicker__current-month {
    color: #F3F4F6;
  }
  .dark .react-datepicker__day-name {
    color: #A1A7B3;
  }
  .dark .react-datepicker__day {
    color: #F3F4F6;
  }
  .dark .react-datepicker__day:hover {
    background-color: #1B84FF33;
    color: #1B84FF;
  }
  .dark .react-datepicker__day--selected,
  .dark .react-datepicker__day--in-selecting-range,
  .dark .react-datepicker__day--in-range {
    background-color: #1B84FF !important;
    color: #fff !important;
  }
  .dark .react-datepicker__day--keyboard-selected {
    background-color: #2D2D3D;
    color: #1B84FF;
  }
  .dark .react-datepicker__day--outside-month {
    color: #5B5F6B;
    opacity: 0.6;
  }
`;

const PrevMonthIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const NextMonthIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const DoubleLeftIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 12L5 8L9 4M13 12L9 8L13 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const LeftIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const RightIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const DoubleRightIcon = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 12L11 8L7 4M3 12L7 8L3 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

// Pagination için yardımcı fonksiyon
const getPaginationRange = (currentPage, totalPages) => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (
        let i = Math.max(2, currentPage - delta);
        i <= Math.min(totalPages - 1, currentPage + delta);
        i++
    ) {
        range.push(i);
    }

    if (currentPage - delta > 2) {
        rangeWithDots.push(1, '...');
    } else {
        rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
        rangeWithDots.push('...', totalPages);
    } else if (totalPages > 1) {
        rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
};

export default function DataTableComponent({
    title,
    data,
    columns,
    totalRecords,
    currentPage,
    pageLength,
    onPageChange,
    onPageLengthChange,
    filtersEnabled = false,
    showStatusFilter = true,
    showDateFilter = true,
    showSearchFilter = true,
    customFilters = [],
    onFilterChange,
    actionButton,
    compact = false,
    currentFilters = {},
    preserveOrder = false,
    onActionClick
}) {
    const tableRef = useRef(null);
    const [filters, setFilters] = useState({
        searchText: "",
        status: "",
        startDate: null,
        endDate: null,
        statusDropdownOpen: false,
        ...Object.fromEntries(customFilters.map(filter => [filter.name, ''])),
        ...currentFilters
    });
    const [showFilters, setShowFilters] = useState(false);
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    // currentFilters prop'u değiştiğinde local state'i güncelle
    useEffect(() => {
        setFilters(prevFilters => {
            const merged = { ...prevFilters, ...currentFilters };
            if (JSON.stringify(merged) === JSON.stringify(prevFilters)) {
                return prevFilters;
            }
            return merged;
        });
    }, [currentFilters.searchText, currentFilters.status]);

    // Mobil kontrolü
    useEffect(() => {
        const checkScreenSize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);

        return () => window.removeEventListener('resize', checkScreenSize);
    }, []);

    const CustomFilterItem = ({ filter }) => {
        const { type, name, label, options, component, placeholder, className } = filter;

        // Eğer hazır bir component varsa onu doğrudan render et
        if (component) {
            return component;
        }

        switch (type) {
            case 'select':
                return (
                    <div className={className || ""}>
                        <CustomDropdown
                            options={options.map(opt => ({ value: opt.value, label: opt.label }))}
                            value={filters[name] || ''}
                            onChange={(selectedValue) => {
                                handleFilterChange(name, selectedValue);
                            }}
                            className="w-full text-text-light"
                            height="h-10"
                        />
                    </div>
                );
            case 'text':
                return (
                    <div className="">
                        <input
                            type="text"
                            placeholder={placeholder || label}
                            value={filters[name] || ''}
                            onChange={(e) => {
                                const newValue = e.target.value;
                                setFilters(prev => ({ ...prev, [name]: newValue }));
                                handleFilterChange(name, newValue);
                            }}
                            className="w-full px-3 py-2 border border-lightBorder rounded-lg text-sm text-text-main placeholder-text-light focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                    </div>
                );
            default:
                return null;
        }
    };

    const handleFilterChange = (key, value) => {
        // Yeni filtreleri oluştur
        const newFilters = { ...filters, [key]: value };

        // Local state'i güncelle
        setFilters(newFilters);

        // Üst komponente filtreleri bildir
        if (onFilterChange) {
            // Custom filtreleri ekle
            const customFilterValues = {};
            customFilters.forEach(filter => {
                customFilterValues[filter.name] = newFilters[filter.name] || '';
            });

            // Tüm filtreleri birleştir
            const filterData = {
                searchText: newFilters.searchText || "",
                status: newFilters.status || "",
                startDate: newFilters.startDate,
                endDate: newFilters.endDate,
                ...customFilterValues
            };

            onFilterChange(filterData);
        }
    };

    useEffect(() => {
        // Debug için data kontrolü
        console.log('DataTable - data prop:', data);
        console.log('DataTable - columns prop:', columns);

        // Önce mevcut DataTable instance'ı temizle
        if ($.fn.DataTable.isDataTable(tableRef.current)) {
            $(tableRef.current).DataTable().destroy();
        }

        // DataTable'ı initialize et
        $(tableRef.current).DataTable({
            data: data || [], // Data yoksa boş array kullan
            paging: false,
            ordering: !preserveOrder,
            searching: false,
            info: false,
            autoWidth: !compact,
            language: {
                emptyTable: `
                    <div class="flex flex-col items-center justify-center py-8 md:py-16 px-4">
                        <div class="bg-gray-50 dark:bg-gray-800/50 rounded-full p-3 md:p-4 mb-3 md:mb-4">
                            <svg 
                                class="w-8 h-8 md:w-12 md:h-12 text-gray-400 dark:text-gray-500" 
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24"
                            >
                                <path 
                                    stroke-linecap="round" 
                                    stroke-linejoin="round" 
                                    stroke-width="1.5" 
                                    d="M4 6h16M4 10h16M4 14h16M4 18h16"
                                />
                            </svg>
                        </div>
                        <div class="text-center max-w-sm">
                            <h3 class="text-base md:text-lg font-medium text-gray-900 dark:text-gray-100 mb-1 md:mb-2">
                                Veri Bulunamadı
                            </h3>
                            <p class="text-xs md:text-sm  text-text-light">
                                Aradığınız kriterlere uygun kayıt bulunamamıştır. 
                            </p>
                             <span class="hidden md:inline text-text-light text-xs md:text-sm">Lütfen filtrelerinizi kontrol edip tekrar deneyiniz.</span>
                        </div>
                    </div>
                `
            },
            columns: columns.map((col, index) => ({
                title: col.title,
                data: col.data,
                render: col.render,
                className: [
                    col.className, // custom tailwind class
                    col.align === "center" ? "text-center" :
                        col.align === "right" ? "text-right" : "text-left",
                    compact ? "whitespace-nowrap overflow-hidden text-ellipsis text-xs py-2 px-3 border-b border-lightBorder" : "whitespace-nowrap overflow-hidden text-ellipsis py-3 px-4 border-b border-lightBorder",
                    // Son sütun hariç sağ border ekle
                    index < columns.length - 1 ? "border-r border-lightBorder" : ""
                ].filter(Boolean).join(" "),
                width: compact ? (col.compactWidth || col.width || undefined) : (col.width || undefined)
            })),
            columnDefs: columns.map((col, index) => ({
                targets: index,
                width: compact
                    ? (index === columns.length - 1 ? '24px' : (col.compactWidth || col.width || "auto"))
                    : (index === columns.length - 1 ? '24px' : (col.width || "auto")),
            })),
            createdRow: function (row, data, dataIndex) {
                // Her satıra border ekle, son satır hariç
                if (dataIndex < data.length - 1) {
                    $(row).addClass('border-b border-lightBorder');
                }
            }
        });

        // Görüntüle sütununun inline style'ını zorla
        setTimeout(() => {
            if (tableRef.current) {
                const ths = tableRef.current.querySelectorAll('th.dt-view-col');
                ths.forEach(th => {
                    th.style.width = '24px';
                    th.style.minWidth = '24px';
                    th.style.maxWidth = '24px';
                });
                const tds = tableRef.current.querySelectorAll('td.dt-view-col');
                tds.forEach(td => {
                    td.style.width = '24px';
                    td.style.minWidth = '24px';
                    td.style.maxWidth = '24px';
                });
            }
        }, 100);

        // Cleanup function
        return () => {
            if ($.fn.DataTable.isDataTable(tableRef.current)) {
                $(tableRef.current).DataTable().destroy();
            }
        };
    }, [data, columns, compact, preserveOrder]);

    const getActiveFilters = () => {
        const activeFilters = [];

        // Arama filtresi
        if (filters.searchText?.trim()) {
            activeFilters.push({
                key: 'searchText',
                label: 'Arama',
                value: filters.searchText
            });
        }

        // Tarih aralığı filtresi
        if (filters.startDate && filters.endDate) {
            activeFilters.push({
                key: 'dateRange',
                label: 'Tarih Aralığı',
                value: `${format(filters.startDate, 'dd.MM.yyyy')} - ${format(filters.endDate, 'dd.MM.yyyy')}`
            });
        }

        // Custom filtreler ve gelen filtreler
        Object.entries(filters).forEach(([key, value]) => {
            if (!['searchText', 'startDate', 'endDate', 'statusDropdownOpen'].includes(key) && value) {
                const customFilter = customFilters.find(f => f.name === key);
                if (customFilter) {
                    const option = customFilter.options?.find(opt => opt.value === value);
                    activeFilters.push({
                        key,
                        label: customFilter.label || key,
                        value: option?.label || value
                    });
                } else {
                    activeFilters.push({
                        key,
                        label: key,
                        value
                    });
                }
            }
        });

        return activeFilters;
    };

    const clearFilter = (filterKey) => {
        const newFilters = { ...filters };

        switch (filterKey) {
            case 'dateRange':
                newFilters.startDate = null;
                newFilters.endDate = null;
                break;
            case 'status':
                newFilters.status = "";
                break;
            case 'searchText':
                newFilters.searchText = "";
                break;
            default:
                // Custom filtreler için
                if (customFilters.find(f => f.name === filterKey)) {
                    newFilters[filterKey] = '';
                }
        }

        setFilters(newFilters);

        // Üst komponente filtreleri bildir (handleFilterChange gibi)
        if (onFilterChange) {
            // Custom filtreleri ekle
            const customFilterValues = {};
            customFilters.forEach(filter => {
                customFilterValues[filter.name] = newFilters[filter.name] || '';
            });

            // Tüm filtreleri birleştir
            const filterData = {
                searchText: newFilters.searchText || "",
                status: newFilters.status || "",
                startDate: newFilters.startDate,
                endDate: newFilters.endDate,
                ...customFilterValues
            };

            onFilterChange(filterData);
        }
    };

    const clearAllFilters = () => {
        const newFilters = {
            searchText: "",
            status: "",
            startDate: null,
            endDate: null,
            statusDropdownOpen: false,
            ...Object.fromEntries(customFilters.map(filter => [filter.name, '']))
        };
        setFilters(newFilters);

        // Üst komponente filtreleri bildir (handleFilterChange gibi)
        if (onFilterChange) {
            // Custom filtreleri ekle
            const customFilterValues = {};
            customFilters.forEach(filter => {
                customFilterValues[filter.name] = newFilters[filter.name] || '';
            });

            // Tüm filtreleri birleştir
            const filterData = {
                searchText: newFilters.searchText || "",
                status: newFilters.status || "",
                startDate: newFilters.startDate,
                endDate: newFilters.endDate,
                ...customFilterValues
            };

            onFilterChange(filterData);
        }
    };

    const toggleDropdown = (dropdownName) => {
        setFilters(prev => ({
            ...prev,
            [dropdownName]: !prev[dropdownName]
        }));
    };

    useEffect(() => {
        const style = document.createElement('style');
        style.textContent = datePickerWrapperStyles;
        document.head.appendChild(style);
        return () => document.head.removeChild(style);
    }, []);

    const renderDatePicker = () => {
        const hasValue = !!(filters.startDate && filters.endDate);
        return (
            <div className="relative flex flex-row items-center gap-2 w-full sm:w-[260px]">
                <div className="relative w-full">
                    <DatePicker
                        selectsRange
                        selected={filters.startDate}
                        startDate={filters.startDate}
                        endDate={filters.endDate}
                        onChange={(dates) => {
                            const [start, end] = dates;
                            if (start) start.setHours(0, 0, 0, 0);
                            if (end) end.setHours(23, 59, 59, 999);
                            setFilters(prev => ({
                                ...prev,
                                startDate: start,
                                endDate: end
                            }));
                            onFilterChange?.({
                                ...filters,
                                startDate: start,
                                endDate: end
                            });
                        }}
                        monthsShown={window.innerWidth > 768 ? 2 : 1}
                        isClearable={false}
                        showPopperArrow={false}
                        dateFormat="dd.MM.yyyy"
                        placeholderText="Tarih Aralığı Seçin"
                        className="h-10 px-3 pr-10 text-xs border rounded-md border-[#DBDFE9] dark:border-darkBorder bg-white dark:bg-darkCardColor w-full"
                        calendarClassName="dark:bg-darkCardColor dark:text-white"
                        locale={tr}
                        popperModifiers={[
                            {
                                name: 'offset',
                                options: {
                                    offset: [0, 10]
                                }
                            }
                        ]}
                        popperPlacement="bottom"
                        withPortal
                        renderCustomHeader={({
                            date,
                            decreaseMonth,
                            increaseMonth,
                            prevMonthButtonDisabled,
                            nextMonthButtonDisabled,
                        }) => (
                            <div className="flex items-center justify-between px-2 py-2">
                                <button
                                    onClick={decreaseMonth}
                                    disabled={prevMonthButtonDisabled}
                                    type="button"
                                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-600 dark:text-gray-400 disabled:opacity-50"
                                >
                                    <PrevMonthIcon />
                                </button>
                                <div className="text-sm font-medium">
                                    {date.toLocaleString('tr-TR', { month: 'long', year: 'numeric' })}
                                </div>
                                <button
                                    onClick={increaseMonth}
                                    disabled={nextMonthButtonDisabled}
                                    type="button"
                                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-600 dark:text-gray-400 disabled:opacity-50"
                                >
                                    <NextMonthIcon />
                                </button>
                            </div>
                        )}
                    />
                    {hasValue ? (
                        <button
                            type="button"
                            onClick={() => {
                                setFilters(prev => ({ ...prev, startDate: null, endDate: null }));
                                onFilterChange?.({ ...filters, startDate: null, endDate: null });
                            }}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 flex items-center justify-center text-gray-400 hover:text-gray-600"
                            tabIndex={-1}
                        >
                            <img src={CloseIcon} alt="Temizle" className="w-4 h-4" />
                        </button>
                    ) : (
                        <img
                            src={CalendarIcon}
                            alt="Calendar"
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 pointer-events-none"
                        />
                    )}
                </div>
            </div>
        );
    };

    return (
        <div className="bg-white dark:bg-darkCardColor rounded-lg shadow-sm border border-light-border">
            <div className={`cardBase h-full w-full ${compact ? '' : 'overflow-x-auto'}`}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4">
                    {/* Başlık ve Mobil Filtre Butonu Aynı Satırda */}
                    <div className="flex items-center w-full sm:w-auto justify-between">
                        <h3 className="text-base font-bold text-text-main my-0">
                            {title}
                        </h3>
                        {filtersEnabled && (
                            <button
                                onClick={() => setShowMobileFilters(!showMobileFilters)}
                                className="sm:hidden p-2 border rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 w-auto inline-flex"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L13 10.414V17a1 1 0 01-1.447.894l-4-2A1 1 0 017 15V10.414L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
                                </svg>
                            </button>
                        )}
                    </div>
                    {/* Filtreler */}
                    {filtersEnabled && (
                        <div className={`w-full sm:w-auto flex-col sm:flex-row flex items-center gap-4 ${showMobileFilters ? 'flex' : 'hidden'} sm:flex`}>
                            {/* Custom filtreler */}
                            {customFilters.map((filter, index) => (
                                <div key={index} className={filter.containerClassName || "w-full sm:w-auto"}>
                                    <CustomFilterItem filter={filter} />
                                </div>
                            ))}
                            {/* Tarih filtresi */}
                            {showDateFilter && (
                                <div className="w-full sm:w-auto">
                                    {renderDatePicker()}
                                </div>
                            )}
                            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                                {showSearchFilter && (
                                    <div className="w-full sm:w-[200px]">
                                        <input
                                            type="text"
                                            placeholder="Ara..."
                                            value={filters.searchText}
                                            onChange={(e) => handleFilterChange('searchText', e.target.value)}
                                            className="w-full h-[34px] px-3 text-sm border rounded-md border-[#DBDFE9] dark:border-darkBorder bg-light-background dark:bg-darkCardColor"
                                            maxLength={30}
                                        />
                                    </div>
                                )}
                                {actionButton && (
                                    <div className="w-full sm:w-auto">{actionButton}</div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Aktif Filtreler */}
                {getActiveFilters().length > 0 && (
                    <div className="border-t border-[#DBDFE9] ">
                        <div className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between">
                            <div className="flex items-center gap-2 mb-4 sm:mb-0">
                                <h3 className="text-sm font-medium text-text-main">
                                    Kullanılmış Filtreler
                                </h3>
                                <span className="text-xs text-text-main">
                                    ({getActiveFilters().length} Filtre Uygulanmış)
                                </span>
                            </div>

                            <div className="flex flex-wrap gap-3 w-full sm:w-auto ">
                                {getActiveFilters().map((filter) => (
                                    <div
                                        key={filter.key}
                                        className="flex items-center gap-2 px-3 py-1.5 bg-light-background border border-[#DBDFE9] dark:border-darkBorder rounded-md"
                                    >
                                        <div className="flex flex-col mr-2">
                                            <span className="text-sm text-text-light font-medium">
                                                {filter.label}
                                            </span>
                                            <span className="text-sm text-text-light">
                                                {filter.value}
                                            </span>
                                        </div>
                                        <button
                                            onClick={() => clearFilter(filter.key)}
                                            className="text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
                                        >
                                            <img src={CloseIcon} alt="Remove filter" className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                                <button
                                    onClick={clearAllFilters}
                                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 font-medium"
                                >
                                    Filtreleri Temizle
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Tablo Bölümü */}
                {isMobile ? (
                    <MobileCardView
                        data={data}
                        columns={columns}
                        onActionClick={onActionClick}
                    />
                ) : (
                    <div className="overflow-x-auto">
                        <table
                            ref={tableRef}
                            className={compact ? "w-full min-w-0 table-auto text-xs border-collapse" : "w-full whitespace-nowrap table-auto border-collapse"}
                        >
                            <thead>
                                <tr>
                                    {columns.map((column, index) => (
                                        <th
                                            className={`bg-bg-surface-secondary border border-lightBorder px-2 md:px-4 py-2 md:py-3 text-text-table text-xs md:text-sm font-medium ${column.className || ""} whitespace-nowrap overflow-hidden text-ellipsis`}
                                            key={index}
                                            style={{ width: column.width || 'auto', maxWidth: column.width || 'auto' }}
                                        >
                                            {column.title}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {/* DataTables will populate this */}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Pagination */}
                <div className="custom-pagination flex flex-col sm:flex-row justify-between items-center gap-4 px-4 md:px-6 py-4 border-t border-[#DBDFE9] dark:border-darkBorder">
                    <div className="flex flex-wrap items-center gap-2 text-center sm:text-left">
                        <span className="text-gray-600 dark:text-gray-400 text-xs md:text-sm">
                            Göster
                        </span>
                        <select
                            value={pageLength}
                            onChange={(e) => onPageLengthChange(parseInt(e.target.value, 10))}
                            className="h-8 md:h-9 px-2 md:px-4 text-sm border rounded-md border-[#DBDFE9] dark:border-darkBorder bg-white dark:bg-darkCardColor min-w-[65px]"
                        >
                            {[10, 25, 50, 100].map(value => (
                                <option key={value} value={value}>{value}</option>
                            ))}
                        </select>
                        <span className="text-gray-600 dark:text-gray-400 text-xs md:text-sm">
                            Sayfa Başı | Toplam {totalRecords} kayıttan {currentPage * pageLength + 1} - {Math.min((currentPage + 1) * pageLength, totalRecords)} arası
                        </span>
                    </div>

                    {/* Sayfa Numaraları */}
                    <div className="flex items-center gap-1 flex-wrap justify-center sm:justify-end">
                        <button
                            onClick={() => onPageChange(0)}
                            disabled={currentPage === 0}
                            className="h-8 px-2 text-sm border rounded-md border-[#DBDFE9] dark:border-darkBorder bg-white dark:bg-darkCardColor disabled:opacity-50 disabled:cursor-not-allowed text-gray-600 dark:text-gray-400"
                        >
                            <DoubleLeftIcon />
                        </button>
                        <button
                            onClick={() => onPageChange(currentPage - 1)}
                            disabled={currentPage === 0}
                            className="h-8 px-2 text-sm border rounded-md border-[#DBDFE9] dark:border-darkBorder bg-white dark:bg-darkCardColor disabled:opacity-50 disabled:cursor-not-allowed text-gray-600 dark:text-gray-400"
                        >
                            <LeftIcon />
                        </button>

                        {getPaginationRange(currentPage, Math.ceil(totalRecords / pageLength)).map((page, index) => (
                            <button
                                key={index}
                                onClick={() => typeof page === 'number' && onPageChange(page - 1)}
                                disabled={page === '...'}
                                className={`
                                h-8 min-w-[32px] px-2 text-sm border rounded-md
                                ${currentPage === (typeof page === 'number' ? page - 1 : -1)
                                        ? 'bg-[#F5F8FA] border-[#E4E6EF] text-[#5E6278] font-medium'
                                        : 'border-[#DBDFE9] dark:border-darkBorder bg-white dark:bg-darkCardColor text-gray-700 dark:text-gray-300'
                                    }
                                ${page === '...'
                                        ? 'cursor-default border-transparent hover:bg-transparent text-gray-500'
                                        : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                                    }
                                transition-colors duration-200
                                disabled:cursor-default
                            `}
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            onClick={() => onPageChange(currentPage + 1)}
                            disabled={currentPage >= Math.ceil(totalRecords / pageLength) - 1}
                            className="h-8 px-2 text-sm border rounded-md border-[#DBDFE9] dark:border-darkBorder bg-white dark:bg-darkCardColor disabled:opacity-50 disabled:cursor-not-allowed text-gray-600 dark:text-gray-400"
                        >
                            <RightIcon />
                        </button>
                        <button
                            onClick={() => onPageChange(Math.ceil(totalRecords / pageLength) - 1)}
                            disabled={currentPage >= Math.ceil(totalRecords / pageLength) - 1}
                            className="h-8 px-2 text-sm border rounded-md border-[#DBDFE9] dark:border-darkBorder bg-white dark:bg-darkCardColor disabled:opacity-50 disabled:cursor-not-allowed text-gray-600 dark:text-gray-400"
                        >
                            <DoubleRightIcon />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}