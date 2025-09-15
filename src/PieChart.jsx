//react/src/PieChart.jsx

import React, { useEffect, useRef } from "react";
import { Chart } from "chart.js/auto";
import { getRates } from "./rates";

export default function PieChart({ costs, currency }) {
    const canvasRef = useRef(null);
    const chartInstance = useRef(null);

    useEffect(() => {
        if (!canvasRef.current) return;
        if (chartInstance.current) chartInstance.current.destroy();

        const rates = getRates();
        const categorySums = {};
        costs.forEach(c => {
            const sumConverted = (rates[c.currency] && rates[currency])
                ? (c.sum / rates[c.currency]) * rates[currency]
                : c.sum;
            categorySums[c.category] = (categorySums[c.category] || 0) + sumConverted;
        });

        chartInstance.current = new Chart(canvasRef.current.getContext("2d"), {
            type: "pie",
            data: {
                labels: Object.keys(categorySums),
                datasets: [{
                    data: Object.values(categorySums),
                    backgroundColor: ["red", "blue", "green", "orange", "purple", "yellow"]
                }]
            },
            options: { responsive: false }
        });

    }, [costs, currency]);

    return <canvas ref={canvasRef} width="300" height="300"></canvas>;
}
