const appCategories = {
    // Social Media (potentially addictive)
    'com.instagram.android': { category: 'addictive', name: 'Instagram' },
    'com.whatsapp': { category: 'social', name: 'WhatsApp' },
    'org.telegram.messenger': { category: 'social', name: 'Telegram' },
    'com.truecaller': { category: 'social', name: 'Truecaller' },
    
    // Entertainment
    'com.google.android.youtube': { category: 'entertainment', name: 'YouTube' },
    'in.startv.hotstar': { category: 'entertainment', name: 'Hotstar' },
    'org.videolan.vlc': { category: 'entertainment', name: 'VLC Player' },
    'com.miniclip.cricketleague': { category: 'entertainment', name: 'Cricket League' },
    
    // Productivity
    'com.google.android.gm': { category: 'productive', name: 'Gmail' },
    'com.canva.editor': { category: 'productive', name: 'Canva' },
    'com.google.android.apps.docs': { category: 'productive', name: 'Google Docs' },
    'com.github.android': { category: 'productive', name: 'GitHub' },
    'com.coloros.calculator': { category: 'productive', name: 'Calculator' },
    'com.example.mindgaurd': { category: 'productive', name: 'MindGaurd' },
    'com.example.mindgaurdapp': { category: 'productive', name: 'MindGaurd App' },
    
    // System
    'com.android.launcher': { category: 'system', name: 'System Launcher' },
    'com.android.settings': { category: 'system', name: 'Settings' },
    'android': { category: 'system', name: 'Android System' },
    'com.android.vending': { category: 'system', name: 'Google Play Store' },
    'com.coloros.gallery3d': { category: 'system', name: 'Photos' },
    'com.coloros.filemanager': { category: 'system', name: 'File Manager' },
    'com.oplus.wirelesssettings': { category: 'system', name: 'Wireless Settings' },
    'com.android.intentresolver': { category: 'system', name: 'Intent Resolver' },
    'com.google.android.googlequicksearchbox': { category: 'system', name: 'Google Search' },
    'com.daemon.shelper': { category: 'system', name: 'Shelper' },
    
    // Browsers (can be productive or addictive)
    'com.brave.browser': { category: 'social', name: 'Brave Browser' },
    
    // Utilities
    'com.google.android.dialer': { category: 'social', name: 'Phone' },
    'com.google.android.apps.nbu.paisa.user': { category: 'productive', name: 'Google Pay' },
    'com.google.android.apps.dynamite': { category: 'productive', name: 'Google Meet' },
    'com.application.zomato.district': { category: 'social', name: 'Zomato' }
};

// Default colors for categories
const categoryColors = {
    'productive': '#4caf50',
    'social': '#2196f3',
    'entertainment': '#ff9800',
    'system': '#9e9e9e',
    'addictive': '#f44336'
};

// State for charts
let categoryChart = null;
let topAppsChart = null;
let comparisonChart = null;
let appUsageData = null;
let goals = JSON.parse(localStorage.getItem('appUsageGoals') || '{}');

// Fetch data from API
async function fetchData() {
    try {

        const apiId = document.getElementById('api-id').value || 4;
        // For development, use the sample data
        // In production, uncomment the fetch line below
        
        const response = await fetch(`http://192.168.0.7:5172/api/LogData/${apiId}`);
        const data = await response.json();
        
        
        // Using the sample data provided for now
        // const data = {
        //     "id": 6,
        //     "data": "{\"collectionDate\":\"2025-03-09 16:16:09\",\"deviceModel\":\"CPH2359\",\"androidVersion\":\"14\",\"apps\":[{\"packageName\":\"com.instagram.android\",\"appName\":\"com.instagram.android\",\"totalTimeInForeground\":13039362,\"timeFormatted\":\"217m 19s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"com.example.mindgaurd\",\"appName\":\"com.example.mindgaurd\",\"totalTimeInForeground\":6418426,\"timeFormatted\":\"106m 58s\",\"firstTimeUsed\":\"2025-03-08 20:31:18\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"org.videolan.vlc\",\"appName\":\"org.videolan.vlc\",\"totalTimeInForeground\":4047006,\"timeFormatted\":\"67m 27s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"com.google.android.youtube\",\"appName\":\"com.google.android.youtube\",\"totalTimeInForeground\":3541280,\"timeFormatted\":\"59m 1s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"com.example.mindgaurdapp\",\"appName\":\"MindGaurd App\",\"totalTimeInForeground\":3169580,\"timeFormatted\":\"52m 49s\",\"firstTimeUsed\":\"2025-03-08 20:31:18\",\"lastTimeUsed\":\"2025-03-09 16:16:05\"},{\"packageName\":\"com.android.launcher\",\"appName\":\"System Launcher\",\"totalTimeInForeground\":2878873,\"timeFormatted\":\"47m 58s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:16:05\"},{\"packageName\":\"com.miniclip.cricketleague\",\"appName\":\"com.miniclip.cricketleague\",\"totalTimeInForeground\":2769562,\"timeFormatted\":\"46m 9s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"com.whatsapp\",\"appName\":\"com.whatsapp\",\"totalTimeInForeground\":1994690,\"timeFormatted\":\"33m 14s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:15:54\"},{\"packageName\":\"com.android.settings\",\"appName\":\"Settings\",\"totalTimeInForeground\":839178,\"timeFormatted\":\"13m 59s\",\"firstTimeUsed\":\"2025-03-08 20:31:18\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"org.telegram.messenger\",\"appName\":\"org.telegram.messenger\",\"totalTimeInForeground\":828037,\"timeFormatted\":\"13m 48s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"com.google.android.dialer\",\"appName\":\"com.google.android.dialer\",\"totalTimeInForeground\":509116,\"timeFormatted\":\"8m 29s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"in.startv.hotstar\",\"appName\":\"in.startv.hotstar\",\"totalTimeInForeground\":365468,\"timeFormatted\":\"6m 5s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"com.google.android.apps.nbu.paisa.user\",\"appName\":\"com.google.android.apps.nbu.paisa.user\",\"totalTimeInForeground\":279919,\"timeFormatted\":\"4m 39s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"com.truecaller\",\"appName\":\"com.truecaller\",\"totalTimeInForeground\":259406,\"timeFormatted\":\"4m 19s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"com.brave.browser\",\"appName\":\"com.brave.browser\",\"totalTimeInForeground\":114835,\"timeFormatted\":\"1m 54s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"com.google.android.apps.dynamite\",\"appName\":\"com.google.android.apps.dynamite\",\"totalTimeInForeground\":76880,\"timeFormatted\":\"1m 16s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"com.google.android.gm\",\"appName\":\"com.google.android.gm\",\"totalTimeInForeground\":74645,\"timeFormatted\":\"1m 14s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"com.canva.editor\",\"appName\":\"com.canva.editor\",\"totalTimeInForeground\":55485,\"timeFormatted\":\"0m 55s\",\"firstTimeUsed\":\"2025-03-08 20:31:18\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"com.coloros.calculator\",\"appName\":\"com.coloros.calculator\",\"totalTimeInForeground\":49539,\"timeFormatted\":\"0m 49s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-08 20:30:46\"},{\"packageName\":\"com.oplus.wirelesssettings\",\"appName\":\"Wireless Settings\",\"totalTimeInForeground\":33782,\"timeFormatted\":\"0m 33s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"com.coloros.filemanager\",\"appName\":\"com.coloros.filemanager\",\"totalTimeInForeground\":26320,\"timeFormatted\":\"0m 26s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-08 20:30:46\"},{\"packageName\":\"com.google.android.googlequicksearchbox\",\"appName\":\"com.google.android.googlequicksearchbox\",\"totalTimeInForeground\":19788,\"timeFormatted\":\"0m 19s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:09:56\"},{\"packageName\":\"com.coloros.gallery3d\",\"appName\":\"Photos\",\"totalTimeInForeground\":17365,\"timeFormatted\":\"0m 17s\",\"firstTimeUsed\":\"2025-03-08 20:31:18\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"com.google.android.apps.docs\",\"appName\":\"com.google.android.apps.docs\",\"totalTimeInForeground\":16586,\"timeFormatted\":\"0m 16s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"com.github.android\",\"appName\":\"com.github.android\",\"totalTimeInForeground\":7982,\"timeFormatted\":\"0m 7s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"android\",\"appName\":\"Android System\",\"totalTimeInForeground\":6305,\"timeFormatted\":\"0m 6s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:15:34\"},{\"packageName\":\"com.android.vending\",\"appName\":\"Google Play Store\",\"totalTimeInForeground\":5402,\"timeFormatted\":\"0m 5s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:14:06\"},{\"packageName\":\"com.android.intentresolver\",\"appName\":\"IntentResolver\",\"totalTimeInForeground\":2005,\"timeFormatted\":\"0m 2s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-08 20:30:46\"},{\"packageName\":\"com.application.zomato.district\",\"appName\":\"com.application.zomato.district\",\"totalTimeInForeground\":2001,\"timeFormatted\":\"0m 2s\",\"firstTimeUsed\":\"2025-03-08 20:31:18\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"},{\"packageName\":\"com.daemon.shelper\",\"appName\":\"Shelper\",\"totalTimeInForeground\":268,\"timeFormatted\":\"0m 0s\",\"firstTimeUsed\":\"2025-03-07 20:30:46\",\"lastTimeUsed\":\"2025-03-09 16:03:49\"}]}"
        // };
        
        // Parse the nested JSON data
        const parsedData = JSON.parse(data.data);
        appUsageData = parsedData;
        
        document.getElementById('loading').style.display = 'none';
        document.getElementById('dashboard-content').style.display = 'block';
        
        // Format and display the data
        processData(appUsageData);
        
    } catch (error) {
        console.error('Error fetching data:', error);
        document.getElementById('loading').innerHTML = `
            <p style="text-align: center; color: #f44336;">
                <strong>Error loading data.</strong><br>
                Please check your API connection and try again.
            </p>
            <button onclick="fetchData()" style="display: block; margin: 15px auto;">Retry</button>
        `;
    }
}

// Process the app usage data
function processData(data) {
    // Update last updated time
    const lastUpdated = new Date(data.collectionDate);
    document.getElementById('last-updated').textContent = `Last updated: ${lastUpdated.toLocaleString()}`;
    
    // Enhance app data with category information and clean names
    data.apps = data.apps.map(app => {
        const categoryInfo = appCategories[app.packageName] || {
            category: 'system',
            name: getAppDisplayName(app.appName, app.packageName)
        };
        
        return {
            ...app,
            displayName: categoryInfo.name,
            category: categoryInfo.category
        };
    });
    
    // Update overall stats
    updateStats(data);
    
    // Update charts
    updateCharts(data);
    
    // Update table
    updateTable(data.apps);
    
    // Update recommendations
    updateRecommendations(data);
    
    // Populate app dropdown in goals tab
    populateAppDropdown(data.apps);
    
    // Display saved goals
    displayGoals();
}

// Get display name for app
function getAppDisplayName(appName, packageName) {
    // If appName is the same as packageName, try to extract a nicer name
    if (appName === packageName) {
        const nameParts = packageName.split('.');
        return nameParts[nameParts.length - 1].charAt(0).toUpperCase() + 
               nameParts[nameParts.length - 1].slice(1);
    }
    return appName;
}

// Format milliseconds into human-readable time
function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    
    if (hours > 0) {
        return `${hours}h ${minutes}m`;
    } else {
        return `${minutes}m`;
    }
}

// Format milliseconds into hours and minutes for detailed display
function formatDetailedTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    let result = '';
    if (hours > 0) result += `${hours}h `;
    if (minutes > 0 || hours > 0) result += `${minutes}m `;
    result += `${seconds}s`;
    
    return result;
}

// Update overall stats
function updateStats(data) {
const totalApps = data.apps.length;
let totalTime = 0;
let addictiveTime = 0;
let productiveTime = 0;

data.apps.forEach(app => {
totalTime += app.totalTimeInForeground;

if (app.category === 'addictive') {
    addictiveTime += app.totalTimeInForeground;
}

if (app.category === 'productive') {
    productiveTime += app.totalTimeInForeground;
}
});

// Calculate productivity score
const productivityScore = Math.round((productiveTime / (productiveTime + addictiveTime)) * 100) || 0;

document.getElementById('total-apps').textContent = totalApps;
document.getElementById('total-time').textContent = formatTime(totalTime);
document.getElementById('addictive-time').textContent = formatTime(addictiveTime);
document.getElementById('productivity-score').textContent = `${productivityScore}%`;
}

// Update all charts
function updateCharts(data) {
updateCategoryChart(data.apps);
updateTopAppsChart(data.apps);
updateComparisonChart(data.apps);
}

// Update category distribution chart
function updateCategoryChart(apps) {
// Calculate total time per category
const categoryTimes = {};

apps.forEach(app => {
const category = app.category;
if (!categoryTimes[category]) {
    categoryTimes[category] = 0;
}
categoryTimes[category] += app.totalTimeInForeground;
});

// Prepare data for chart
const categories = Object.keys(categoryTimes);
const data = categories.map(cat => categoryTimes[cat] / (1000 * 60)); // Convert to minutes
const colors = categories.map(cat => categoryColors[cat]);

// Create or update chart
const ctx = document.getElementById('category-chart').getContext('2d');

if (categoryChart) {
categoryChart.destroy();
}

categoryChart = new Chart(ctx, {
type: 'pie',
data: {
    labels: categories.map(cat => cat.charAt(0).toUpperCase() + cat.slice(1)),
    datasets: [{
        data: data,
        backgroundColor: colors,
        borderWidth: 1
    }]
},
options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: 'right'
        },
        tooltip: {
            callbacks: {
                label: function(context) {
                    const value = context.raw;
                    const hours = Math.floor(value / 60);
                    const minutes = Math.round(value % 60);
                    return `${context.label}: ${hours}h ${minutes}m`;
                }
            }
        }
    }
}
});
}

// Update top apps chart
function updateTopAppsChart(apps) {
// Sort apps by usage time and get top 5
const topApps = [...apps].sort((a, b) => b.totalTimeInForeground - a.totalTimeInForeground).slice(0, 5);

// Prepare data for chart
const labels = topApps.map(app => app.displayName);
const data = topApps.map(app => app.totalTimeInForeground / (1000 * 60)); // Convert to minutes
const colors = topApps.map(app => categoryColors[app.category]);

// Create or update chart
const ctx = document.getElementById('top-apps-chart').getContext('2d');

if (topAppsChart) {
topAppsChart.destroy();
}

topAppsChart = new Chart(ctx, {
type: 'bar',
data: {
    labels: labels,
    datasets: [{
        label: 'Usage Time (minutes)',
        data: data,
        backgroundColor: colors,
        borderWidth: 1
    }]
},
options: {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y',
    plugins: {
        legend: {
            display: false
        },
        tooltip: {
            callbacks: {
                label: function(context) {
                    const value = context.raw;
                    const hours = Math.floor(value / 60);
                    const minutes = Math.round(value % 60);
                    return `${hours}h ${minutes}m`;
                }
            }
        }
    },
    scales: {
        x: {
            title: {
                display: true,
                text: 'Minutes'
            }
        }
    }
}
});
}

// Update comparison chart
function updateComparisonChart(apps) {
// Get data for past 7 days
const days = ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'];

// For demo purposes, generate random data
// In production, this would come from historical data
const productiveData = days.map(() => Math.floor(Math.random() * 180) + 30);
const addictiveData = days.map(() => Math.floor(Math.random() * 180) + 60);

// Create or update chart
const ctx = document.getElementById('comparison-chart').getContext('2d');

if (comparisonChart) {
comparisonChart.destroy();
}

comparisonChart = new Chart(ctx, {
type: 'line',
data: {
    labels: days,
    datasets: [
        {
            label: 'Productive Apps',
            data: productiveData,
            borderColor: categoryColors.productive,
            backgroundColor: 'rgba(76, 175, 80, 0.1)',
            fill: true,
            tension: 0.4
        },
        {
            label: 'Potentially Addictive Apps',
            data: addictiveData,
            borderColor: categoryColors.addictive,
            backgroundColor: 'rgba(244, 67, 54, 0.1)',
            fill: true,
            tension: 0.4
        }
    ]
},
options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        tooltip: {
            callbacks: {
                label: function(context) {
                    const value = context.raw;
                    const hours = Math.floor(value / 60);
                    const minutes = Math.round(value % 60);
                    return `${context.dataset.label}: ${hours}h ${minutes}m`;
                }
            }
        }
    },
    scales: {
        y: {
            title: {
                display: true,
                text: 'Minutes'
            }
        }
    }
}
});
}

// Update apps table
function updateTable(apps) {
const tableBody = document.querySelector('#apps-table tbody');
tableBody.innerHTML = '';

const categoryFilter = document.getElementById('category-filter').value;
const searchQuery = document.getElementById('app-search').value.toLowerCase();
const sortBy = document.getElementById('sort-by').value;

// Calculate total time for percentage
const totalTime = apps.reduce((sum, app) => sum + app.totalTimeInForeground, 0);

// Filter and sort apps
let filteredApps = [...apps];

// Apply category filter
if (categoryFilter !== 'all') {
filteredApps = filteredApps.filter(app => app.category === categoryFilter);
}

// Apply search filter
if (searchQuery) {
filteredApps = filteredApps.filter(app => 
    app.displayName.toLowerCase().includes(searchQuery) || 
    app.packageName.toLowerCase().includes(searchQuery)
);
}

// Apply sorting
switch (sortBy) {
case 'time-desc':
    filteredApps.sort((a, b) => b.totalTimeInForeground - a.totalTimeInForeground);
    break;
case 'time-asc':
    filteredApps.sort((a, b) => a.totalTimeInForeground - b.totalTimeInForeground);
    break;
case 'name-asc':
    filteredApps.sort((a, b) => a.displayName.localeCompare(b.displayName));
    break;
case 'name-desc':
    filteredApps.sort((a, b) => b.displayName.localeCompare(a.displayName));
    break;
}

// Populate table
filteredApps.forEach(app => {
const row = document.createElement('tr');
const percentage = (app.totalTimeInForeground / totalTime * 100).toFixed(1);

row.innerHTML = `
    <td>${app.displayName}</td>
    <td class="category-${app.category}">${app.category.charAt(0).toUpperCase() + app.category.slice(1)}</td>
    <td>${formatDetailedTime(app.totalTimeInForeground)}</td>
    <td>${percentage}%</td>
    <td>${new Date(app.firstTimeUsed).toLocaleString()}</td>
    <td>${new Date(app.lastTimeUsed).toLocaleString()}</td>
`;

tableBody.appendChild(row);
});

if (filteredApps.length === 0) {
const row = document.createElement('tr');
row.innerHTML = `<td colspan="6" style="text-align: center; padding: 20px;">No apps match your filters</td>`;
tableBody.appendChild(row);
}
}

// Update recommendations and insights
function updateRecommendations(data) {
// Calculate stats for insights
const apps = data.apps;
let totalTime = 0;
let addictiveTime = 0;
let productiveTime = 0;
let socialTime = 0;
let entertainmentTime = 0;

apps.forEach(app => {
totalTime += app.totalTimeInForeground;

switch (app.category) {
    case 'addictive':
        addictiveTime += app.totalTimeInForeground;
        break;
    case 'productive':
        productiveTime += app.totalTimeInForeground;
        break;
    case 'social':
        socialTime += app.totalTimeInForeground;
        break;
    case 'entertainment':
        entertainmentTime += app.totalTimeInForeground;
        break;
}
});

// Most used apps
const topApps = [...apps]
.sort((a, b) => b.totalTimeInForeground - a.totalTimeInForeground)
.slice(0, 3);

// Generate insights
const insights = document.getElementById('insights');
insights.innerHTML = `
<p>Over the past days, you've spent <strong>${formatTime(totalTime)}</strong> on your device.</p>
<p>Your most used app is <strong>${topApps[0].displayName}</strong> (${formatTime(topApps[0].totalTimeInForeground)}).</p>
<p>You spent <strong>${formatTime(addictiveTime)}</strong> on potentially addictive apps, which is ${Math.round(addictiveTime / totalTime * 100)}% of your total usage.</p>
<p>Your productive app usage is <strong>${formatTime(productiveTime)}</strong>, which is ${Math.round(productiveTime / totalTime * 100)}% of your total usage.</p>
<p>Social media and communication take up <strong>${formatTime(socialTime)}</strong> of your time (${Math.round(socialTime / totalTime * 100)}%).</p>
<p>Entertainment apps account for <strong>${formatTime(entertainmentTime)}</strong> (${Math.round(entertainmentTime / totalTime * 100)}%).</p>
`;

// Generate recommendations
const recommendations = document.getElementById('recommendations-list');

// Create personalized recommendations based on usage patterns
const recommendationsList = [];

// Check if addictive apps usage is high
if (addictiveTime > totalTime * 0.3) {
recommendationsList.push(`
    <div class="card" style="margin-bottom: 15px; border-left: 4px solid ${categoryColors.addictive};">
        <h3>Reduce Time on Potentially Addictive Apps</h3>
        <p>You're spending ${Math.round(addictiveTime / totalTime * 100)}% of your screen time on potentially addictive apps. Consider setting a daily limit for ${topApps.filter(a => a.category === 'addictive')[0]?.displayName || 'these apps'}.</p>
    </div>
`);
}

// Check if productivity is low
if (productiveTime < totalTime * 0.2) {
recommendationsList.push(`
    <div class="card" style="margin-bottom: 15px; border-left: 4px solid ${categoryColors.productive};">
        <h3>Boost Productivity</h3>
        <p>Your productive app usage is only ${Math.round(productiveTime / totalTime * 100)}% of your total screen time. Try dedicating specific time blocks for productive tasks.</p>
    </div>
`);
}

// Add general recommendations
recommendationsList.push(`
<div class="card" style="margin-bottom: 15px; border-left: 4px solid ${categoryColors.system};">
    <h3>Take Regular Breaks</h3>
    <p>Schedule regular screen-free breaks to reduce digital fatigue. Try the 20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds.</p>
</div>
`);

recommendationsList.push(`
<div class="card" style="margin-bottom: 15px; border-left: 4px solid ${categoryColors.social};">
    <h3>Enable Focus Mode</h3>
    <p>Use your device's Focus or Do Not Disturb mode during work hours to minimize distractions from notifications.</p>
</div>
`);

// Display recommendations
recommendations.innerHTML = recommendationsList.join('');
}

// Populate app dropdown in goals tab
function populateAppDropdown(apps) {
const dropdown = document.getElementById('goal-app');
dropdown.innerHTML = '';

// Sort apps by usage time (descending)
const sortedApps = [...apps].sort((a, b) => b.totalTimeInForeground - a.totalTimeInForeground);

sortedApps.forEach(app => {
const option = document.createElement('option');
option.value = app.packageName;
option.textContent = `${app.displayName} (${formatTime(app.totalTimeInForeground)})`;
dropdown.appendChild(option);
});
}

// Save a new goal
function saveGoal() {
const appSelect = document.getElementById('goal-app');
const timeInput = document.getElementById('goal-time');

const packageName = appSelect.value;
const appName = appSelect.options[appSelect.selectedIndex].text.split(' (')[0];
const targetMinutes = parseInt(timeInput.value, 10);

if (!packageName || !targetMinutes || isNaN(targetMinutes) || targetMinutes <= 0) {
alert('Please select an app and enter a valid time limit.');
return;
}

// Save goal to localStorage
goals[packageName] = {
appName: appName,
targetMinutes: targetMinutes
};

localStorage.setItem('appUsageGoals', JSON.stringify(goals));

// Update goals display
displayGoals();
}

// Display saved goals
function displayGoals() {
const goalsList = document.getElementById('goals-list');
const noGoals = document.getElementById('no-goals');

if (Object.keys(goals).length === 0) {
noGoals.style.display = 'block';
goalsList.innerHTML = '';
return;
}

noGoals.style.display = 'none';
goalsList.innerHTML = '';

for (const packageName in goals) {
const goal = goals[packageName];
const app = appUsageData.apps.find(a => a.packageName === packageName);

let progress = 0;
let timeUsed = 0;

if (app) {
    timeUsed = Math.floor(app.totalTimeInForeground / (1000 * 60)); // Convert to minutes
    progress = Math.min(100, Math.round((timeUsed / goal.targetMinutes) * 100));
}

const li = document.createElement('li');
li.style.marginBottom = '15px';
li.style.listStyle = 'none';

li.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px;">
        <span>${goal.appName}</span>
        <span>${timeUsed} / ${goal.targetMinutes} min</span>
    </div>
    <div class="progress-bar">
        <div class="progress-fill" style="width: ${progress}%; background-color: ${progress > 100 ? '#f44336' : '#4caf50'};"></div>
    </div>
    <button 
        onclick="deleteGoal('${packageName}')" 
        style="background-color: #f44336; font-size: 12px; padding: 4px 8px; margin-top: 5px;">
        Remove
    </button>
`;

goalsList.appendChild(li);
}
}

// Delete a goal
function deleteGoal(packageName) {
delete goals[packageName];
localStorage.setItem('appUsageGoals', JSON.stringify(goals));
displayGoals();
}

// Initialize event listeners
function initEventListeners() {
// Tab switching
document.querySelectorAll('.tab').forEach(tab => {
tab.addEventListener('click', function() {
    // Update active tab
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    
    // Update active content
    const tabId = this.getAttribute('data-tab');
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(tabId).classList.add('active');
});
});

// Filters for app table
document.getElementById('category-filter').addEventListener('change', () => updateTable(appUsageData.apps));
document.getElementById('app-search').addEventListener('input', () => updateTable(appUsageData.apps));
document.getElementById('sort-by').addEventListener('change', () => updateTable(appUsageData.apps));

// Goal setting
document.getElementById('set-goal').addEventListener('click', saveGoal);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
initEventListeners();
fetchData();
});
// Load data with new ID
document.getElementById('load-data').addEventListener('click', fetchData);
// Expose functions for global access
window.deleteGoal = deleteGoal;