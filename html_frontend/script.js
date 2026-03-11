// Auth Form Validation
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        
        const em = document.getElementById('email');
        const pw = document.getElementById('password');
        
        if(!validateEmail(em.value)) {
            em.parentElement.classList.add('has-error');
            valid = false;
        } else {
            em.parentElement.classList.remove('has-error');
        }
        
        if(pw.value.length < 6) {
            pw.parentElement.classList.add('has-error');
            valid = false;
        } else {
            pw.parentElement.classList.remove('has-error');
        }
        
        if(valid) {
            localStorage.setItem('currentUser', em.value.split('@')[0]);
            window.location.href = 'dashboard.html';
        }
    });
}

if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        
        const fields = ['name', 'email', 'phone', 'building', 'floor', 'password', 'confirm_password'];
        const values = {};
        
        fields.forEach(f => {
            const el = document.getElementById(f);
            values[f] = el.value;
            if(!el.value) {
                el.parentElement.classList.add('has-error');
                valid = false;
            } else {
                el.parentElement.classList.remove('has-error');
            }
        });

        if(values.email && !validateEmail(values.email)) {
            document.getElementById('email').parentElement.classList.add('has-error');
            valid = false;
        }

        if(values.password && values.password.length < 8) {
            document.getElementById('password').parentElement.classList.add('has-error');
            document.getElementById('password').nextElementSibling.textContent = 'Password must be at least 8 chars';
            valid = false;
        }
        
        if(values.password !== values.confirm_password) {
            document.getElementById('confirm_password').parentElement.classList.add('has-error');
            valid = false;
        }
        
        if(valid) {
            localStorage.setItem('currentUser', values.name);
            window.location.href = 'login.html';
        }
    });
}

// User details display
document.addEventListener('DOMContentLoaded', () => {
    const userDisplays = document.querySelectorAll('.user-name-display');
    const storedUser = localStorage.getItem('currentUser') || 'Admin User';
    userDisplays.forEach(el => {
        el.innerHTML = `<i class="fa-regular fa-user"></i> ${storedUser}`;
    });
});

// Sensor Dynamic Form Logic
const sensorForm = document.getElementById('sensorForm');
const sensorType = document.getElementById('sensor_type');
const dynamicFields = document.getElementById('dynamicFields');

if (sensorType && dynamicFields) {
    sensorType.addEventListener('change', (e) => {
        const type = e.target.value;
        let html = '';
        
        if (type === 'Temperature') {
            html = `
                <div class="form-group">
                    <label>Min Temp Threshold (°C)</label>
                    <input type="number" class="form-control" name="min_temp" value="18">
                </div>
                <div class="form-group">
                    <label>Max Temp Threshold (°C)</label>
                    <input type="number" class="form-control" name="max_temp" value="28">
                </div>
            `;
        } else if (type === 'Energy') {
            html = `
                <div class="form-group">
                    <label>Limit (kWh)</label>
                    <input type="number" class="form-control" name="energy_limit" value="10000">
                </div>
                <div class="form-group">
                    <label>Phase Connection</label>
                    <select class="form-control">
                        <option>Single Phase</option>
                        <option>Three Phase</option>
                    </select>
                </div>
            `;
        } else if (type === 'Motion') {
            html = `
                <div class="form-group">
                    <label>Sensitivity</label>
                    <select class="form-control">
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                    </select>
                </div>
            `;
        } else if (type === 'Humidity') {
            html = `
                <div class="form-group">
                    <label>Min Humidity (%)</label>
                    <input type="number" class="form-control" name="min_hum" value="30">
                </div>
                <div class="form-group">
                    <label>Max Humidity (%)</label>
                    <input type="number" class="form-control" name="max_hum" value="60">
                </div>
            `;
        } else if (type === 'Air Quality') {
            html = `
                <div class="form-group">
                    <label>AQI Alert Level</label>
                    <input type="number" class="form-control" name="aqi_alert" value="100">
                </div>
                <div class="form-group">
                    <label>Fan Auto-trigger</label>
                    <select class="form-control">
                        <option>Enabled</option>
                        <option>Disabled</option>
                    </select>
                </div>
            `;
        } else {
            html = `
                <div class="form-group">
                    <label>Alert Threshold</label>
                    <input type="number" class="form-control" name="threshold">
                </div>
            `;
        }
        dynamicFields.innerHTML = html;
    });
}

// Charts & Dashboard Data Simulation
if (document.getElementById('tempChart')) {
    const ctxTemp = document.getElementById('tempChart').getContext('2d');
    const ctxEnergy = document.getElementById('energyChart').getContext('2d');
    const ctxStatus = document.getElementById('statusChart').getContext('2d');

    // Chart Options
    Chart.defaults.color = '#94A3B8';
    Chart.defaults.font.family = "'Inter', sans-serif";

    // Temperature Line Chart
    let lineChart = new Chart(ctxTemp, {
        type: 'line',
        data: {
            labels: ['10:00', '10:05', '10:10', '10:15', '10:20', '10:25', '10:30'],
            datasets: [{
                label: 'Avg Temperature (°C)',
                data: [22.5, 22.6, 22.8, 23.1, 23.0, 22.7, 22.9],
                borderColor: '#4F46E5',
                backgroundColor: 'rgba(79, 70, 229, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });

    // Energy Bar Chart
    let barChart = new Chart(ctxEnergy, {
        type: 'bar',
        data: {
            labels: ['Bldg A', 'Bldg B', 'Bldg C'],
            datasets: [{
                label: 'Usage (kWh)',
                data: [4200, 3800, 5100],
                backgroundColor: ['#10B981', '#4F46E5', '#3B82F6'],
                borderRadius: 4
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });

    // Asset Doughnut
    let doughnutChart = new Chart(ctxStatus, {
        type: 'doughnut',
        data: {
            labels: ['Active', 'Inactive', 'Maintenance'],
            datasets: [{
                data: [45, 12, 3],
                backgroundColor: ['#10B981', '#EF4444', '#F59E0B'],
                borderWidth: 0
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });

    // Real-Time Simulation update via setInterval every 3 seconds
    setInterval(() => {
        // Update line chart
        const newTemp = 22 + Math.random() * 2;
        lineChart.data.datasets[0].data.shift();
        lineChart.data.datasets[0].data.push(newTemp);
        
        const now = new Date();
        const timeStr = now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0') + ':' + String(now.getSeconds()).padStart(2, '0');
        lineChart.data.labels.shift();
        lineChart.data.labels.push(timeStr);
        lineChart.update();

        // Update temp card
        const tempVal = document.getElementById('val-temp');
        if(tempVal) {
            tempVal.innerText = newTemp.toFixed(1) + ' °C';
            if(newTemp > 23.5) {
                tempVal.closest('.sensor-card').classList.add('alert');
            } else {
                tempVal.closest('.sensor-card').classList.remove('alert');
            }
        }
        
        // Update energy card
        const energyVal = document.getElementById('val-energy');
        if(energyVal) {
            const energyRange = 12000 + Math.random() * 1000;
            energyVal.innerText = Math.floor(energyRange).toLocaleString() + ' kWh';
            if(energyRange > 12500) {
                document.getElementById('card-energy').classList.add('alert');
                document.getElementById('meta-energy').innerText = '● Threshold Alert';
                document.getElementById('meta-energy').style.color = '#EF4444';
            } else {
                document.getElementById('card-energy').classList.remove('alert');
                document.getElementById('meta-energy').innerText = '● Online';
                document.getElementById('meta-energy').style.color = '#10B981';
            }
        }

        // Update aqi card
        const aqiVal = document.getElementById('val-aqi');
        if(aqiVal) {
            const aqiRange = 85 + Math.random() * 20;
            aqiVal.innerText = Math.floor(aqiRange) + ' AQI';
            if(aqiRange > 100) {
                document.getElementById('card-aqi').classList.add('alert');
                document.getElementById('meta-aqi').innerText = '● Air Quality Alert';
                document.getElementById('meta-aqi').style.color = '#EF4444';
            } else {
                document.getElementById('card-aqi').classList.remove('alert');
                document.getElementById('meta-aqi').innerText = '● Online';
                document.getElementById('meta-aqi').style.color = '#10B981';
            }
        }
    }, 3000);
}
