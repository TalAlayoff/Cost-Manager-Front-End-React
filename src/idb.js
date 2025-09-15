//react/src/idb.js

import { getRate } from './rates.js';

let db;

export async function openCostsDB(databaseName, databaseVersion) {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(databaseName, databaseVersion);

        request.onerror = (event) => reject("Error opening DB: " + event.target.error);

        request.onsuccess = (event) => {
            db = event.target.result;
            resolve(api());
        };

        request.onupgradeneeded = (event) => {
            db = event.target.result;
            if (!db.objectStoreNames.contains("costs")) {
                const store = db.createObjectStore("costs", { keyPath: "id", autoIncrement: true });
                store.createIndex("date", "date", { unique: false });
                store.createIndex("category", "category", { unique: false });
            }
        };
    });
}

function api() {
    return { addCost, getReport };
}

export function addCost(cost) {
    return new Promise((resolve, reject) => {
        if (!db) return reject("DB not opened");
        const transaction = db.transaction(["costs"], "readwrite");
        const store = transaction.objectStore("costs");
        const costWithDate = { ...cost, date: new Date() };
        const request = store.add(costWithDate);
        request.onsuccess = () => resolve(costWithDate);
        request.onerror = (event) => reject("Error adding cost: " + event.target.error);
    });
}

export function getReport(year, month, currency) {
    return new Promise((resolve, reject) => {
        if (!db) return reject("DB not opened");
        const transaction = db.transaction(["costs"], "readonly");
        const store = transaction.objectStore("costs");
        const request = store.getAll();

        request.onsuccess = (event) => {
            const allCosts = event.target.result;
            const filtered = allCosts.filter(c => {
                const d = new Date(c.date);
                return d.getFullYear() === year && (d.getMonth() + 1) === month;
            });

            const totalSum = filtered.reduce((sum, c) => {
                return sum + c.sum * getRate(c.currency, currency);
            }, 0);
            resolve({ year, month, costs: filtered, total: { currency, total: totalSum } });
        };

        request.onerror = (event) => reject("Error getting report: " + event.target.error);
    });
}

