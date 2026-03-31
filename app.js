const USERS_KEY = 'dashboardUsers';
const notifications = [
  'N20,000,000 Withdrawal✅',
  'N5,000,000 Withdrawal✅',
  'N800,000 Withdrawal✅',
  'N12,000,000 Withdrawal✅',
  'N3,500,000 Withdrawal✅',
];
const quickMessages = {
  withdrawal: 'Complete profile payment to enable withdrawal ✅',
  profile: '09157947455 - Kelvin Mbah',
  reward: 'Complete profile to open gift box',
};

const defaultProfile = {
  regNumber: 'NR-001',
  name: 'Unknown',
  balance: '₦0',
  bonus: 'Bonus: ₦0',
  equity: '₦0',
  withdrawalAccount: 'Not set',
  tradeValue: '$0',
};

function getUsers() {
  try {
    const payload = localStorage.getItem(USERS_KEY);
    return payload ? JSON.parse(payload) : [];
  } catch (error) {
    return [];
  }
}

function showNotification() {
  const el = document.getElementById('appNotification');
  if (!el) return;
  const text = notifications[Math.floor(Math.random() * notifications.length)];
  el.textContent = text;
}

function initNotifications() {
  showNotification();
  setInterval(showNotification, 3000);
}

function showDashboard(profile) {
  document.getElementById('appProfile').textContent = `${profile.name.toUpperCase()} • online`;
  document.getElementById('appBalance').textContent = profile.balance;
  document.getElementById('appBonus').textContent = profile.bonus;
  document.getElementById('appTrade').textContent = profile.tradeValue;
  document.getElementById('appEquity').textContent = profile.equity;
  document.getElementById('appWithdrawal').textContent = profile.withdrawalAccount;
  document.getElementById('appLogin').classList.add('hidden');
  document.getElementById('appDashboard').classList.remove('hidden');
}

function showAction(action) {
  const el = document.getElementById('appActionMessage');
  if (!el) return;
  const btn = document.querySelector(`.action-grid button[data-action="${action}"]`);
  const icon = btn ? btn.dataset.icon : '';
  el.textContent = `${icon} ${quickMessages[action]}`;
}

function initActions() {
  document.querySelectorAll('.action-grid button').forEach((btn) => {
    btn.addEventListener('click', () => showAction(btn.dataset.action));
  });
}

function initLogin() {
  const form = document.getElementById('appLoginForm');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const reg = document.getElementById('appReg').value.trim();
    const pass = document.getElementById('appPass').value.trim();
    if (!reg || !pass) return alert('Enter reg number and password');
    const users = getUsers();
    const match = users.find((user) => user.regNumber === reg && user.password === pass);
    if (!match) return alert('Invalid credentials');
    showDashboard(match);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNotifications();
  initLogin();
  initActions();
});
