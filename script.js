// Tab functionality for cards
const tabCards = document.querySelectorAll('.project-cards .tab-card');
const tabImages = document.querySelectorAll('.tab-img');

tabCards.forEach(card => {
  card.addEventListener('click', (e) => {
    e.preventDefault(); // prevent page jump

    const targetId = card.getAttribute('data-target');

    // Remove active from all cards
    tabCards.forEach(c => c.classList.remove('active'));

    // Add active to clicked card
    card.classList.add('active');

    // Hide all images
    tabImages.forEach(img => img.classList.remove('active'));

    // Show target image
    document.getElementById(targetId).classList.add('active');
  });
});






// Fleet Chart with gradients & subtle 3D look
const ctxFleet = document.getElementById('fleetChart').getContext('2d');

// Create gradients for each dataset
const fleetGradRickshaw = ctxFleet.createLinearGradient(0,0,0,400);
fleetGradRickshaw.addColorStop(0,'#00703C'); // Punjab green top
fleetGradRickshaw.addColorStop(1,'#00A859'); // lighter green bottom

const fleetGradCompactor = ctxFleet.createLinearGradient(0,0,0,400);
fleetGradCompactor.addColorStop(0,'#FFCC00'); // gold top
fleetGradCompactor.addColorStop(1,'#FFD633'); // lighter gold bottom

const fleetGradMotorbike = ctxFleet.createLinearGradient(0,0,0,400);
fleetGradMotorbike.addColorStop(0,'#0073FF'); // blue top
fleetGradMotorbike.addColorStop(1,'#33AAFF'); // light blue bottom

const fleetChart = new Chart(ctxFleet, {
    type: 'bar',
    data: {
        labels: ['LHR','BW','Mul','SK','FSD','Kasoor'],
        datasets: [
            { 
                label: 'Rickshaws', 
                data: [10,15,8,4,7,9], 
                backgroundColor: fleetGradRickshaw,
                borderRadius: 8, // rounded bars
                borderColor: '#004d26',
                borderWidth: 1,
            },
            { 
                label: 'Compactors', 
                data: [2,4,3,5,10,15], 
                backgroundColor: fleetGradCompactor,
                borderRadius: 8,
                borderColor: '#9952ff',
                borderWidth: 1,
            },
            { 
                label: 'Motorbikes', 
                data: [50,17,14,17,16,20], 
                backgroundColor: fleetGradMotorbike,
                borderRadius: 8,
                borderColor: '#0055cc',
                borderWidth: 1,
            },
        ]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { labels: { color: '#003300', font: { weight: '600' } } },
            tooltip: { 
                enabled: true, 
                backgroundColor: '#00703C',
                titleColor: '#fff',
                bodyColor: '#fff'
            }
        },
        scales: {
            x: { ticks: { color: '#003300', font: { weight: '600' } }, grid: { display: false } },
            y: { 
                ticks: { color: '#003300', font: { weight: '600' } },
                grid: { color: 'rgba(0,0,0,0.05)', borderDash: [5,5] }
            }
        }
    }
});

// Waste Chart with gradient
const ctxWaste = document.getElementById('wasteChart').getContext('2d');
const wasteGrad = ctxWaste.createLinearGradient(0,0,0,400);
wasteGrad.addColorStop(0,'#00703C'); // dark green top
wasteGrad.addColorStop(1,'#00A859'); // lighter green bottom

const wasteChart = new Chart(ctxWaste, {
    type: 'bar',
    data: {
        labels: ['LHR','BW','Mul','SK','FSD','Kasoor'],
        datasets: [
            { 
                label: 'Waste Collected (tons)', 
                data:[5000,3000,2500,1500,1000,800], 
                backgroundColor: wasteGrad,
                borderRadius: 8,
                borderColor: '#004d26',
                borderWidth: 1
            }
        ]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { labels: { color: '#003300', font: { weight: '600' } } },
            tooltip: { 
                enabled: true, 
                backgroundColor: '#00703C',
                titleColor: '#fff',
                bodyColor: '#fff'
            }
        },
        scales: {
            x: { ticks: { color: '#003300', font: { weight: '600' } }, grid: { display: false } },
            y: { 
                ticks: { color: '#003300', font: { weight: '600' } },
                grid: { color: 'rgba(0,0,0,0.05)', borderDash: [5,5] }
            }
        }
    }
});