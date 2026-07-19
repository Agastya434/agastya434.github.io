const WORKOUT_DB = [
  {id:'w1', name:'Running', category:'cardio', difficulty:'beginner', emoji:'🏃', duration:'30 min', calories:300},
  {id:'w2', name:'Push-ups', category:'strength', difficulty:'intermediate', emoji:'💪', duration:'3x15', calories:100}
];
const MOTIVATIONAL_QUOTES = ["Keep going!", "You can do it!", "Stay hydrated!"];
const state = { workouts: [], todayWorkout: [], todayWater: 0, foodPrefs: { liked: [], disliked: [] } };

document.getElementById('themeToggle').onclick = () => document.body.classList.toggle('light-mode');

document.querySelectorAll('.nav-item').forEach(item => {
  item.onclick = (e) => {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + e.currentTarget.dataset.page).classList.add('active');
  }
});

function renderWaterTracker() {
  const container = document.getElementById('waterTracker');
  container.innerHTML = '<h3>Hydration</h3>';
  for(let i=0; i<8; i++) {
    const glass = document.createElement('span');
    glass.className = 'water-glass';
    glass.innerText = i < state.todayWater ? '💧' : '🫙';
    glass.onclick = () => { state.todayWater = i+1; renderWaterTracker(); };
    container.appendChild(glass);
  }
}
renderWaterTracker();

document.getElementById('motivQuote').innerText = MOTIVATIONAL_QUOTES[Math.floor(Math.random()*MOTIVATIONAL_QUOTES.length)];

function renderWorkouts() {
  const container = document.getElementById('exerciseGrid');
  container.innerHTML = WORKOUT_DB.map((w, index) => `
    <div class="exercise-card" style="animation-delay: ${index * 0.1}s">
      <h3>${w.emoji} ${w.name}</h3>
      <span class="badge ${w.difficulty}">${w.difficulty}</span>
      <p>${w.duration} | ${w.calories} kcal</p>
    </div>
  `).join('');
}
renderWorkouts();

function triggerConfetti() {
    for (let i = 0; i < 80; i++) {
        const conf = document.createElement('div');
        conf.className = 'confetti';
        conf.style.left = Math.random() * 100 + 'vw';
        conf.style.backgroundColor = ['#f43f5e', '#7c6af7', '#f97316', '#22d3a5', '#38bdf8', '#facc15'][Math.floor(Math.random() * 6)];
        document.body.appendChild(conf);
        setTimeout(() => conf.remove(), 3000);
    }
}
