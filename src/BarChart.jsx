//react/src/BarChart.jsx

import React, { useEffect, useRef } from "react";
import { Chart } from "chart.js/auto";
import { getRates } from "./rates";

export default function BarChart({ costs, currency, year }) {
    const canvasRef = useRef(null);
    const chartInstance = useRef(null);

    useEffect(() => {
        if (!canvasRef.current) return;
        if (chartInstance.current) chartInstance.current.destroy();

        const rates = getRates();
        const monthSums = Array(12).fill(0);
        costs.forEach(c => {
            const d = new Date(c.date);
            if (d.getFullYear() === year) {
                const sumConverted = (rates[c.currency] && rates[currency])
                    ? (c.sum / rates[c.currency]) * rates[currency]
                    : c.sum;
                monthSums[d.getMonth()] += sumConverted;
            }
        });

        chartInstance.current = new Chart(canvasRef.current.getContext("2d"), {
            type: "bar",
            data: {
                labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
                datasets: [{
                    label: `Expenses in ${currency}`,
                    data: monthSums,
                    backgroundColor: "rgba(75, 192, 192, 0.5)"
                }]
            },
            options: { responsive: false }
        });

    }, [costs, currency, year]);

    return <canvas ref={canvasRef} width="300" height="300"></canvas>;
}


