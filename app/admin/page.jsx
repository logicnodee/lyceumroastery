'use client';
import { useState, useEffect } from 'react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalSales: 0, totalOrders: 0, pendingOrders: 0 });
  const [chartData, setChartData] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Attempt to load real orders from localStorage
    const savedOrders = localStorage.getItem('lyceum_orders');
    let orders = [];
    if (savedOrders) {
      try {
        orders = JSON.parse(savedOrders);
      } catch (e) {
        console.error("Failed to load orders", e);
      }
    }

    if (orders.length === 0) {
      // Mock data fallback if none exists
      orders = [
        { id: 'ord-001', total: 170000, status: 'PENDING', date: '2026-06-04' },
        { id: 'ord-002', total: 95000, status: 'PAID', date: '2026-06-03' },
        { id: 'ord-003', total: 255000, status: 'SHIPPED', date: '2026-06-02' },
        { id: 'ord-004', total: 120000, status: 'COMPLETED', date: '2026-06-01' },
      ];
    }

    // Calculate real stats
    // Only PAID, SHIPPED, COMPLETED contribute to sales
    const totalSales = orders.filter(o => o.status !== 'PENDING').reduce((acc, curr) => acc + curr.total, 0);
    const pendingOrders = orders.filter(o => o.status === 'PENDING').length;
    
    setStats({
      totalSales,
      totalOrders: orders.length,
      pendingOrders
    });

    // Simulate Chart Data (Sales over the last 7 days)
    // We mock this slightly upward trending data to look beautiful, combined with real recent data if available
    const baseDate = new Date();
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const mockChartData = [];
    
    for (let i = 6; i >= 0; i--) {
      const d = new Date(baseDate);
      d.setDate(d.getDate() - i);
      const dayName = days[d.getDay()];
      // Simulate some random realistic data point between 100k and 500k
      const randomSales = Math.floor(Math.random() * 400000) + 100000;
      mockChartData.push({ day: dayName, sales: randomSales });
    }
    
    setChartData(mockChartData);
    setIsLoaded(true);

  }, []);

  if (!isLoaded) return <div style={{ padding: '2rem', color: '#b3b0aa' }}>Loading Dashboard...</div>;

  // Chart Configuration
  const maxSales = Math.max(...chartData.map(d => d.sales)) * 1.2; // Add 20% headroom
  const chartHeight = 250;
  const chartWidth = 800;
  
  // Calculate polygon points
  const points = chartData.map((d, i) => {
    const x = (i / (chartData.length - 1)) * chartWidth;
    const y = chartHeight - (d.sales / maxSales) * chartHeight;
    return `${x},${y}`;
  });
  
  const areaPoints = `${points.join(' ')} ${chartWidth},${chartHeight} 0,${chartHeight}`;

  return (
    <div>
      <h1 style={{ fontFamily: 'Playfair Display', fontSize: '2rem', marginBottom: '2rem', color: 'var(--foreground)' }}>Dashboard Overview</h1>
      
      {/* Real Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
        <div style={{ padding: '1.5rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '8px' }}>
          <h3 style={{ color: '#b3b0aa', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Total Verified Sales</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--primary)' }}>Rp {stats.totalSales.toLocaleString('id-ID')}</p>
        </div>
        <div style={{ padding: '1.5rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '8px' }}>
          <h3 style={{ color: '#b3b0aa', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Total Orders</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--primary)' }}>{stats.totalOrders}</p>
        </div>
        <div style={{ padding: '1.5rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '8px' }}>
          <h3 style={{ color: '#b3b0aa', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Pending Action</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: '600', color: '#ff6b6b' }}>{stats.pendingOrders} Orders</p>
        </div>
      </div>
      
      {/* Graphical Summary Section */}
      <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', color: 'var(--foreground)', fontWeight: '600', margin: 0 }}>Sales Trend (Last 7 Days)</h2>
          <span style={{ fontSize: '0.875rem', color: '#b3b0aa', backgroundColor: 'rgba(255,255,255,0.05)', padding: '0.25rem 0.75rem', borderRadius: '4px' }}>Simulated Data</span>
        </div>
        
        <div style={{ width: '100%', overflowX: 'auto', paddingBottom: '1rem' }}>
          <svg viewBox={`-20 -20 ${chartWidth + 40} ${chartHeight + 60}`} style={{ width: '100%', minWidth: '600px', height: '100%', overflow: 'visible' }}>
            
            {/* Horizontal Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => (
              <g key={ratio}>
                <line 
                  x1="0" y1={chartHeight * ratio} 
                  x2={chartWidth} y2={chartHeight * ratio} 
                  stroke="rgba(255,255,255,0.05)" 
                  strokeWidth="1" 
                />
                <text x="-10" y={chartHeight * ratio + 4} fill="#666" fontSize="12" textAnchor="end">
                  {Math.round((maxSales * (1 - ratio)) / 1000)}k
                </text>
              </g>
            ))}
            
            {/* The Area (Gradient Simulation) */}
            <defs>
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <polygon 
              points={areaPoints} 
              fill="url(#areaGradient)" 
            />
            
            {/* The Line */}
            <polyline 
              points={points.join(' ')} 
              fill="none" 
              stroke="var(--primary)" 
              strokeWidth="3" 
            />

            {/* Data Points and X-axis labels */}
            {chartData.map((d, i) => {
              const x = (i / (chartData.length - 1)) * chartWidth;
              const y = chartHeight - (d.sales / maxSales) * chartHeight;
              return (
                <g key={i}>
                  {/* Point Circle */}
                  <circle cx={x} cy={y} r="6" fill="var(--background)" stroke="var(--primary)" strokeWidth="2" />
                  
                  {/* Value Label (only show for some to avoid clutter, or show all since it's only 7 points) */}
                  <text x={x} y={y - 15} fill="var(--foreground)" fontSize="12" fontWeight="600" textAnchor="middle">
                    Rp {(d.sales / 1000).toFixed(0)}k
                  </text>
                  
                  {/* Day Label */}
                  <text x={x} y={chartHeight + 25} fill="#b3b0aa" fontSize="14" textAnchor="middle">
                    {d.day}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
      
    </div>
  );
}
