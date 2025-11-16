import React, { useRef, useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    LineElement,
    PointElement,
    LinearScale,
    CategoryScale,
    Tooltip,
    Filler,
} from "chart.js";
import CustomDropdown from "./CustomDropdown";
import { useTranslation } from 'react-i18next';

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Filler);

const defaultData = [
    { Month: 1, userCount: 22 },
    { Month: 2, userCount: 10 },
    { Month: 3, userCount: 40 },
    { Month: 4, userCount: 18 },
    { Month: 5, userCount: 32 },
    { Month: 6, userCount: 25 },
    { Month: 7, userCount: 30 },
    { Month: 8, userCount: 28 },
    { Month: 9, userCount: 35 },
    { Month: 10, userCount: 20 },
    { Month: 11, userCount: 15 },
    { Month: 12, userCount: 27 },
];

const getPeriodsList = (t) => [t('chart.3months'), t('chart.6months'), t('chart.12months')];

const LineChart = ({
    graphData = defaultData,
    primaryColor = "#8C5A32",
    bgColor = "#FCFCFC",
    darkMode = false,
    title,
    height = "270px",
}) => {
    const { t } = useTranslation();
    const chartRef = useRef(null);

    const currentMonth = new Date().getMonth();
    const periodsList = getPeriodsList(t);
    const [selectedPeriod, setSelectedPeriod] = useState(periodsList[1]);
    const [periods, setPeriods] = useState(null);
    const [filtered, setFiltered] = useState(null);

    const getDynamicPeriods = (currentMonth, data) => {
        const getMonthsAndData = (count) => {
            const labels = [];
            const values = [];
            for (let i = count - 1; i >= 0; i--) {
                const monthIndex = (currentMonth - i + 12) % 12;
                labels.push(t(`months.${monthIndex}`));
                const found = data.find(item => item.Month === monthIndex + 1);
                values.push(found ? found.userCount : 0);
            }
            return { labels, data: values };
        };

        return {
            [t('chart.12months')]: {
                labels: Array.from({ length: 12 }, (_, i) => t(`months.${i}`)),
                data: Array.from({ length: 12 }, (_, i) => {
                    const found = data.find(item => item.Month === i + 1);
                    return found ? found.userCount : 0;
                }),
            },
            [t('chart.6months')]: getMonthsAndData(6),
            [t('chart.3months')]: getMonthsAndData(3),
        };
    };

    useEffect(() => {
        const newPeriods = getDynamicPeriods(currentMonth, graphData);
        setPeriods(newPeriods);
    }, [t, graphData, currentMonth]);

    useEffect(() => {
        if (periods && selectedPeriod) {
            setFiltered(periods[selectedPeriod]);
        }
    }, [periods, selectedPeriod]);

    useEffect(() => {
        const newPeriodsList = getPeriodsList(t);
        setSelectedPeriod(newPeriodsList[1]);
    }, [t]);

    if (!filtered) return null;

    // Gradient fonksiyonu
    const getGradient = (ctx) => {
        const gradient = ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, primaryColor + "22"); // %13 opaklık
        gradient.addColorStop(1, "rgba(255,255,255,0)");
        return gradient;
    };

    // Chart.js data
    const data = {
        labels: filtered?.labels || [],
        datasets: [
            {
                data: filtered?.data || [],
                borderColor: primaryColor,
                backgroundColor: (context) => {
                    const ctx = context.chart.ctx;
                    return getGradient(ctx);
                },
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: "#FFFFFF",
                pointBorderColor: primaryColor,
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7,
                pointHoverBackgroundColor: primaryColor,
                pointHoverBorderColor: "#FFFFFF",
            },
        ],
    };

    // Chart.js options
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: darkMode ? "#1E1E1E" : "#FFFFFF",
                titleColor: darkMode ? "#FFFFFF" : "#78829D",
                bodyColor: darkMode ? "#FFFFFF" : "#78829D",
                padding: 12,
                borderColor: darkMode ? "#2D2D2D" : "#EAEAEA",
                borderWidth: 1,
                displayColors: false,
                callbacks: {
                    title: function (context) {
                        return context[0].label;
                    },
                    label: function (context) {
                        return `${context.parsed.y} ${t('chart.application')}`;
                    },
                },
            },
        },
        scales: {
            x: {
                grid: {
                    display: false,
                    drawBorder: false,
                    drawTicks: false,
                },
                border: { display: false },
                ticks: {
                    color: darkMode ? "#6B7280" : "#78829D",
                    padding: 12,
                },
            },
            y: {
                beginAtZero: true,
                grid: {
                    color: darkMode ? "#f1f1f4" : "#f1f1f4",
                    drawBorder: false,
                    drawTicks: false,
                },
                border: { display: false },
                ticks: {
                    color: darkMode ? "#6B7280" : "#78829D",
                    stepSize: 10,
                    padding: 12,
                },
            },
        },
    };

    return (
        <div className="bg-bg-white rounded-lg shadow-sm p-6 border border-light-border  w-full h-full ">
            <div className="flex items-center justify-between mb-2">
                <span className="text-lg font-bold text-text-main">{title || t('chart.applicationChart')}</span>
                <CustomDropdown
                    options={periodsList}
                    value={selectedPeriod}
                    onChange={setSelectedPeriod}
                />
            </div>
            <div className="w-full h-px bg-background mb-4" />
            <div style={{ height: height, minHeight: 200 }}>
                <Line data={data} options={options} ref={chartRef} />
            </div>
        </div>
    );
};

export default LineChart; 