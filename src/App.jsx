//react/src/App.jsx
// App.jsx
import React, { useState, useEffect } from "react";
import { openCostsDB, addCost, getReport } from "./idb.js";
import { updateRates, getRates } from "./rates.js";
import ReportDialog from "./ReportDialog";
import './App.css';

export default function App() {
    const [dbApi, setDbApi] = useState(null);
    const [report, setReport] = useState({ costs: [] });
    const [rates, setRates] = useState({}); // no hardcoded rates

    const [form, setForm] = useState({
        sum: "",
        currency: "USD",
        category: "FOOD",
        description: ""
    });

    const [month, setMonth] = useState(9);
    const [year, setYear] = useState(2025);
    const [selectedCurrency, setSelectedCurrency] = useState("USD");
    const [ratesURL, setRatesURL] = useState("https://gist.githubusercontent.com/TalAlayoff/a5a5fd454576379a95a1daa8ecd057f4/raw/25dee1a9dad4daa06b0cf307d131c3fb157db6b2/gistfile1.txt");
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const currencies = ["USD", "GBP", "EURO", "ILS"];
    const categories = ["FOOD", "CAR", "EDUCATION", "ENTERTAINMENT", "OTHER"];

    useEffect(() => {
        async function initDB() {
            const api = await openCostsDB("costsdb",1);
            setDbApi(api);
        }
        initDB();
    }, []);

    useEffect(() => {
        async function fetchInitialRates() {
            try {
                const loadedRates = await updateRates(ratesURL);
                setRates(loadedRates);
            } catch (err) {
                console.error("Failed to fetch initial rates", err);
            }
        }
        fetchInitialRates();
    }, [ratesURL]);

    const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

    const handleAddCost = async () => {
        if (!dbApi) return;
        await addCost({...form, sum: parseFloat(form.sum)});
        alert("Cost added!");
    };

    const handleShowReport = async () => {
        if (!dbApi) return;
        const r = await getReport(year, month, selectedCurrency);
        setReport(r);
        setIsDialogOpen(true);
    };

    const handleUpdateRates = async () => {
        try {
            await updateRates(ratesURL);
            alert("Rates updated!");
        } catch (err) {
            alert("Failed to update rates");
        }
    };

    return (
        <div className="container">
            <h1>Cost Manager App</h1>

            {/* Add Cost */}
            <div className="form-section">
                <h2>Add New Cost</h2>
                <input name="sum" type="number" placeholder="Sum" value={form.sum} onChange={handleChange} />
                <input name="description" type="text" placeholder="Description" value={form.description} onChange={handleChange} />
                <select name="currency" value={form.currency} onChange={handleChange}>
                    {currencies.map(cur => <option key={cur} value={cur}>{cur}</option>)}
                </select>
                <select name="category" value={form.category} onChange={handleChange}>
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
                <button onClick={handleAddCost}>Add Cost</button>
            </div>

            {/* Show Report */}
            <div className="form-section">
                <h2>Show Report</h2>
                <input type="number" value={month} onChange={e => setMonth(parseInt(e.target.value))} placeholder="Month"/>
                <input type="number" value={year} onChange={e => setYear(parseInt(e.target.value))} placeholder="Year"/>
                <select value={selectedCurrency} onChange={e => setSelectedCurrency(e.target.value)}>
                    {currencies.map(cur => <option key={cur} value={cur}>{cur}</option>)}
                </select>
                <button onClick={handleShowReport}>Show Report</button>
            </div>

            {/* Settings for rates URL */}
            <div className="form-section">
                <h2>Settings - Exchange Rates URL</h2>
                <input
                    type="text"
                    value={ratesURL}
                    onChange={e => setRatesURL(e.target.value)}
                    placeholder="Enter rates JSON URL"
                    style={{ width: '70%' }}
                />
                <button onClick={handleUpdateRates}>Update Rates</button>
            </div>

            {/* Report Dialog */}

            <ReportDialog
                open={isDialogOpen}
                onClose={() => setIsDialogOpen(false)}
                report={report}
                currency={selectedCurrency}
            />
        </div>
    );
}

