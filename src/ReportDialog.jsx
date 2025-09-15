//react/src/ReportDialog.jsx

import React from "react";
import PieChart from "./PieChart";
import BarChart from "./BarChart";
import ReportTable from "./ReportTable";

export default function ReportDialog({ open, onClose, report, currency }) {
    if (!open) return null;

    return (
        <div className="dialog-backdrop">
            <div className="dialog-content">
                <button className="close-btn" onClick={onClose}>X</button>

                <h2>Report - {report.month}/{report.year} ({currency})</h2>

                <div className="report-horizontal">
                    <div className="chart-block">
                        <h3>Pie Chart - Categories</h3>
                        <PieChart costs={report.costs} currency={currency} />
                    </div>

                    <div className="table-block">
                        <h3>Report Table</h3>
                        <ReportTable costs={report.costs} />
                        <p><strong>Total: {report.total.total.toFixed(2)} {currency}</strong></p>
                    </div>

                    <div className="chart-block">
                        <h3>Bar Chart - Months</h3>
                        <BarChart costs={report.costs} currency={currency} year={report.year} />
                    </div>
                </div>
            </div>
        </div>
    );
}


