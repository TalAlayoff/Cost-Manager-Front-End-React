//react/src/ReportTable.jsx
import React from 'react';

export default function ReportTable({ costs }) {
    return (
        <div style={{ flex: 2, minWidth: 300, maxHeight: 300, overflowY: 'auto' }}>

            <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontFamily: 'Arial, sans-serif',
                fontSize: '14px',
                textAlign: 'center'
            }}>
                <thead>
                <tr style={{ backgroundColor: '#1976d2', color: 'white' }}>
                    <th style={{ padding: '8px', border: '1px solid #ccc' }}>Date</th>
                    <th style={{ padding: '8px', border: '1px solid #ccc' }}>Category</th>
                    <th style={{ padding: '8px', border: '1px solid #ccc' }}>Description</th>
                    <th style={{ padding: '8px', border: '1px solid #ccc' }}>Amount</th>
                    <th style={{ padding: '8px', border: '1px solid #ccc' }}>Currency</th>
                </tr>
                </thead>
                <tbody>
                {costs.map((c, index) => (
                    <tr key={index} style={{ backgroundColor: index % 2 === 0 ? '#f5f5f5' : '#ffffff' }}>
                        <td style={{ padding: '6px', border: '1px solid #ccc' }}>{new Date(c.date).toLocaleDateString()}</td>
                        <td style={{ padding: '6px', border: '1px solid #ccc' }}>{c.category}</td>
                        <td style={{ padding: '6px', border: '1px solid #ccc' }}>{c.description}</td>
                        <td style={{ padding: '6px', border: '1px solid #ccc' }}>{c.sum.toFixed(2)}</td>
                        <td style={{ padding: '6px', border: '1px solid #ccc' }}>{c.currency}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
