// Chart.js defaults
Chart.defaults.font.family = "'Nunito', sans-serif";
Chart.defaults.color = '#7a7a9a';
Chart.defaults.borderColor = '#e8ddd0';

const OCEAN  = '#0077b6';
const OCEAN2 = '#00b4d8';
const SUNSET = '#f4845f';
const GOLD   = '#f7b731';
const PALM   = '#2d6a4f';
const PALM2  = '#52b788';
const CORAL  = '#ef233c';
const MANGO  = '#ff9f1c';

const PALETTE = [OCEAN, SUNSET, PALM2, GOLD, CORAL, MANGO, '#a29bfe', '#fd79a8'];

let charts = {};

function fmt(n) {
  if (n >= 1e7) return (n/1e7).toFixed(1) + 'Cr';
  if (n >= 1e6) return (n/1e6).toFixed(2) + 'M';
  if (n >= 1e5) return (n/1e5).toFixed(1) + 'L';
  if (n >= 1e3) return (n/1e3).toFixed(1) + 'K';
  return n.toString();
}

function animKPI(id, target, prefix='', suffix='', isFloat=false) {
  const el = document.getElementById(id);
  if (!el) return;
  let start = null;
  const dur = 1600;
  function step(ts) {
    if (!start) start = ts;
    const p = Math.min((ts - start) / dur, 1);
    const e = 1 - Math.pow(1 - p, 3);
    const v = e * target;
    el.textContent = prefix + (isFloat ? v.toFixed(1) : fmt(Math.floor(v))) + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// ── OVERVIEW ──
function initOverview() {
  const s = goaData.summary;
  animKPI('kpi-total', s.totalTourists2023);
  animKPI('kpi-dom',   s.domesticTourists);
  animKPI('kpi-for',   s.foreignTourists);
  animKPI('kpi-rev',   s.revenueINRCr, '₹', ' Cr');
  animKPI('kpi-stay',  s.avgStayDays, '', ' days', true);
  animKPI('kpi-occ',   s.hotelOccupancy, '', '%', true);

  // Yearly trend
  const yCtx = document.getElementById('yearly-chart').getContext('2d');
  if (charts.yearly) charts.yearly.destroy();
  charts.yearly = new Chart(yCtx, {
    type: 'bar',
    data: {
      labels: goaData.yearlyTrend.map(d => d.year),
      datasets: [
        {
          label: 'Domestic',
          data: goaData.yearlyTrend.map(d => d.domestic),
          backgroundColor: 'rgba(0,119,182,0.75)',
          borderRadius: 6, borderSkipped: false
        },
        {
          label: 'Foreign',
          data: goaData.yearlyTrend.map(d => d.foreign),
          backgroundColor: 'rgba(244,132,95,0.85)',
          borderRadius: 6, borderSkipped: false
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'top', labels: { usePointStyle: true } },
        tooltip: { callbacks: { label: ctx => ` ${ctx.dataset.label}: ${fmt(ctx.raw)}` } }
      },
      scales: {
        x: { stacked: false, grid: { display: false } },
        y: { grid: { color: '#f0e8dc' }, ticks: { callback: v => fmt(v) } }
      }
    }
  });

  // Revenue line
  const rCtx = document.getElementById('revenue-chart').getContext('2d');
  if (charts.revenue) charts.revenue.destroy();
  charts.revenue = new Chart(rCtx, {
    type: 'line',
    data: {
      labels: goaData.yearlyTrend.map(d => d.year),
      datasets: [{
        label: 'Revenue (₹ Cr)',
        data: goaData.yearlyTrend.map(d => d.revenue),
        borderColor: PALM2,
        backgroundColor: 'rgba(82,183,136,0.12)',
        tension: 0.4, fill: true,
        pointBackgroundColor: PALM2,
        pointRadius: 5, borderWidth: 3
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: '#f0e8dc' }, ticks: { callback: v => '₹' + v } }
      }
    }
  });
}

// ── MONTHLY ──
function initMonthly() {
  // Footfall
  const mCtx = document.getElementById('monthly-chart').getContext('2d');
  if (charts.monthly) charts.monthly.destroy();
  charts.monthly = new Chart(mCtx, {
    type: 'bar',
    data: {
      labels: goaData.monthlyFootfall.map(d => d.month),
      datasets: [
        {
          label: 'Total Tourists',
          data: goaData.monthlyFootfall.map(d => d.tourists),
          backgroundColor: goaData.monthlyFootfall.map(d =>
            d.tourists >= 1000000 ? OCEAN :
            d.tourists >= 700000  ? OCEAN2 :
            d.tourists >= 400000  ? MANGO : SUNSET
          ),
          borderRadius: 8, borderSkipped: false
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false },
        tooltip: { callbacks: { label: ctx => ` Tourists: ${fmt(ctx.raw)}` } }
      },
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: '#f0e8dc' }, ticks: { callback: v => fmt(v) } }
      }
    }
  });

  // Occupancy line
  const oCtx = document.getElementById('occupancy-chart').getContext('2d');
  if (charts.occ) charts.occ.destroy();
  charts.occ = new Chart(oCtx, {
    type: 'line',
    data: {
      labels: goaData.monthlyFootfall.map(d => d.month),
      datasets: [
        {
          label: 'Hotel Occupancy %',
          data: goaData.monthlyFootfall.map(d => d.occupancy),
          borderColor: CORAL,
          backgroundColor: 'rgba(239,35,60,0.08)',
          tension: 0.4, fill: true, pointRadius: 4, borderWidth: 2,
          pointBackgroundColor: CORAL
        },
        {
          label: 'Foreign Tourists',
          data: goaData.monthlyFootfall.map(d => d.foreign),
          borderColor: GOLD,
          backgroundColor: 'rgba(247,183,49,0.08)',
          tension: 0.4, fill: true, pointRadius: 4, borderWidth: 2,
          pointBackgroundColor: GOLD,
          yAxisID: 'y2'
        }
      ]
    },
    options: {
      responsive: true,
      interaction: { mode: 'index', intersect: false },
      plugins: { legend: { position: 'top', labels: { usePointStyle: true } } },
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: '#f0e8dc' }, ticks: { callback: v => v + '%' }, max: 100 },
        y2: { position: 'right', grid: { display: false }, ticks: { callback: v => fmt(v) } }
      }
    }
  });
}

// ── DEMOGRAPHICS ──
let destFilter = 'all';

function initDemographics() {
  // Source states doughnut
  const sCtx = document.getElementById('states-chart').getContext('2d');
  if (charts.states) charts.states.destroy();
  charts.states = new Chart(sCtx, {
    type: 'doughnut',
    data: {
      labels: goaData.topSourceStates.map(d => d.state),
      datasets: [{
        data: goaData.topSourceStates.map(d => d.tourists),
        backgroundColor: PALETTE,
        borderColor: '#fff', borderWidth: 3, hoverOffset: 10
      }]
    },
    options: {
      responsive: true, cutout: '65%',
      plugins: {
        legend: { position: 'right', labels: { usePointStyle: true, padding: 10, font: { size: 12 } } },
        tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${fmt(ctx.raw)} (${goaData.topSourceStates[ctx.dataIndex]?.share}%)` } }
      }
    }
  });

  // Foreign nationalities bar
  const fCtx = document.getElementById('foreign-chart').getContext('2d');
  if (charts.foreign) charts.foreign.destroy();
  charts.foreign = new Chart(fCtx, {
    type: 'bar',
    data: {
      labels: goaData.foreignNationalities.map(d => d.country),
      datasets: [{
        label: 'Tourists',
        data: goaData.foreignNationalities.map(d => d.tourists),
        backgroundColor: PALETTE,
        borderRadius: 8, borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false },
        tooltip: { callbacks: { label: ctx => ` ${fmt(ctx.raw)} tourists (${goaData.foreignNationalities[ctx.dataIndex]?.share}%)` } }
      },
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: '#f0e8dc' }, ticks: { callback: v => fmt(v) } }
      }
    }
  });

  // Tourist profile doughnut
  const pCtx = document.getElementById('profile-chart').getContext('2d');
  if (charts.profile) charts.profile.destroy();
  charts.profile = new Chart(pCtx, {
    type: 'pie',
    data: {
      labels: goaData.touristProfile.map(d => d.category),
      datasets: [{ data: goaData.touristProfile.map(d => d.share), backgroundColor: PALETTE, borderColor: '#fff', borderWidth: 3 }]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 10, font: { size: 12 } } } }
    }
  });

  // Purpose bar
  const pvCtx = document.getElementById('purpose-chart').getContext('2d');
  if (charts.purpose) charts.purpose.destroy();
  charts.purpose = new Chart(pvCtx, {
    type: 'bar',
    data: {
      labels: goaData.purposeOfVisit.map(d => d.purpose),
      datasets: [{
        label: 'Share %',
        data: goaData.purposeOfVisit.map(d => d.share),
        backgroundColor: [OCEAN, GOLD, SUNSET, PALM2, CORAL, MANGO],
        borderRadius: 8, borderSkipped: false
      }]
    },
    options: {
      responsive: true, indexAxis: 'y',
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: '#f0e8dc' }, ticks: { callback: v => v + '%' } },
        y: { grid: { display: false } }
      }
    }
  });
}

// ── DESTINATIONS ──
function renderDestCards(filter) {
  const container = document.getElementById('dest-cards');
  const maxV = Math.max(...goaData.destinations.map(d => d.visitors));
  const data = filter === 'all' ? goaData.destinations : goaData.destinations.filter(d => d.type === filter);
  const colors = { Beach: OCEAN, Heritage: '#b8860b', Nature: PALM, Entertainment: CORAL };
  const badgeClass = { Beach: 'badge-beach', Heritage: 'badge-heritage', Nature: 'badge-nature', Entertainment: 'badge-entertainment' };
  container.innerHTML = data.map(d => `
    <div class="dest-card">
      <span class="dest-type-badge ${badgeClass[d.type] || 'badge-beach'}">${d.type}</span>
      <div class="dest-name">${d.name}</div>
      <div class="dest-stats">
        <span class="dest-visitors">${fmt(d.visitors)} visits</span>
        <span class="dest-rating">★ ${d.rating}</span>
      </div>
      <div class="dest-region">📍 ${d.region} Goa</div>
      <div class="dest-bar">
        <div class="dest-bar-fill" style="width:${(d.visitors/maxV*100).toFixed(1)}%;background:${colors[d.type]||OCEAN}"></div>
      </div>
    </div>
  `).join('');
}

function initDestinations() {
  renderDestCards('all');
  document.querySelectorAll('.filter-btn[data-type]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn[data-type]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderDestCards(btn.dataset.type);
    });
  });

  // Revenue by segment
  const rCtx = document.getElementById('segment-chart').getContext('2d');
  if (charts.segment) charts.segment.destroy();
  charts.segment = new Chart(rCtx, {
    type: 'doughnut',
    data: {
      labels: goaData.revenueBySegment.map(d => d.segment),
      datasets: [{
        data: goaData.revenueBySegment.map(d => d.revenue),
        backgroundColor: PALETTE,
        borderColor: '#fff', borderWidth: 3, hoverOffset: 8
      }]
    },
    options: {
      responsive: true, cutout: '60%',
      plugins: {
        legend: { position: 'right', labels: { usePointStyle: true, padding: 10, font: { size: 12 } } },
        tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ₹${ctx.raw} Cr (${goaData.revenueBySegment[ctx.dataIndex]?.share}%)` } }
      }
    }
  });

  // Hotel table
  const tbody = document.getElementById('hotel-tbody');
  tbody.innerHTML = goaData.hotelCategories.map(h => `
    <tr>
      <td style="font-weight:700;color:var(--text)">${h.type}</td>
      <td>${h.count}</td>
      <td>${h.rooms.toLocaleString()}</td>
      <td style="color:var(--ocean);font-weight:600">₹${h.avgRate.toLocaleString()}</td>
      <td>
        <div class="bar-cell">
          <span style="min-width:38px;font-size:12px;font-weight:600;color:var(--palm)">${h.occupancy}%</span>
          <div class="mini-bar"><div class="mini-bar-fill" style="width:${h.occupancy}%;background:${h.occupancy>=80?PALM2:h.occupancy>=70?OCEAN:MANGO}"></div></div>
        </div>
      </td>
    </tr>
  `).join('');

  // State progress
  setTimeout(() => {
    document.querySelectorAll('.progress-fill').forEach(el => {
      el.style.width = el.dataset.width + '%';
    });
  }, 150);
}

// ── TAB SWITCH ──
let initialized = {};
function switchTab(tab) {
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
  document.getElementById(`panel-${tab}`).classList.add('active');
  if (!initialized[tab]) {
    initialized[tab] = true;
    if (tab === 'overview')      initOverview();
    if (tab === 'monthly')       initMonthly();
    if (tab === 'demographics')  initDemographics();
    if (tab === 'destinations')  initDestinations();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });
  switchTab('overview');
});
