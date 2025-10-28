// Dashboard Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize dashboard
    initializeDashboard();
    
    // Set up event listeners
    setupEventListeners();
    
    // Load user data
    loadUserData();
    
    // Initialize charts
    initializeCharts();
    
    // Load section-specific data
    loadTransferData();
    loadDepositData();
    loadWithdrawData();
    loadBillsData();
    loadGoalsData();
    loadCardsData();
    loadAnalyticsData();
    loadMoneyFlowData();
    loadStatementsData();
    loadAdminData();
});

function initializeDashboard() {
    // Check if user is logged in
    if (!readSession()) {
        window.location.href = 'index.htmt';
        return;
    }
    
    // Set up dark mode
    setupDarkMode();
    
    // Set up clock
    updateClock();
    setInterval(updateClock, 1000);
}

function setupEventListeners() {
    // Navigation
    const navLinks = document.querySelectorAll('.sidebar-menu a');
    const sections = document.querySelectorAll('.content-section');
    const quickActionBtns = document.querySelectorAll('.quick-action-btn');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Hide all sections
            sections.forEach(section => {
                section.classList.remove('active');
            });
            
            // Show target section
            const target = this.getAttribute('data-target');
            document.getElementById(target).classList.add('active');
        });
    });
    
    // Quick action buttons
    quickActionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            
            // Update active nav link
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-target') === target) {
                    link.classList.add('active');
                }
            });
            
            // Hide all sections
            sections.forEach(section => {
                section.classList.remove('active');
            });
            
            // Show target section
            document.getElementById(target).classList.add('active');
        });
    });
    
    // Profile edit
    document.getElementById('editProfileBtn').addEventListener('click', function() {
        const profileModal = new bootstrap.Modal(document.getElementById('profileModal'));
        profileModal.show();
    });
    
    // Profile image upload
    document.getElementById('profileUpload').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                document.getElementById('profilePreview').src = e.target.result;
                document.getElementById('profileImage').src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Save profile
    document.getElementById('saveProfileBtn').addEventListener('click', saveProfile);
    
    // Logout
    document.getElementById('logoutBtn').addEventListener('click', logout);
    
    // PDF Generation
    document.getElementById('generatePDF').addEventListener('click', generatePDF);
    
    // Quick transfer
    document.getElementById('quickTransferBtn').addEventListener('click', function() {
        navLinks.forEach(link => link.classList.remove('active'));
        document.querySelector('[data-target="transfer"]').classList.add('active');
        sections.forEach(section => section.classList.remove('active'));
        document.getElementById('transfer').classList.add('active');
    });
    
    // Transfer form
    document.getElementById('transferForm').addEventListener('submit', handleTransfer);
    
    // Deposit form
    document.getElementById('depositForm').addEventListener('submit', handleDeposit);
    document.getElementById('depositMethod').addEventListener('change', function() {
        const cardDetails = document.getElementById('cardDetails');
        if (this.value === 'card') {
            cardDetails.style.display = 'block';
        } else {
            cardDetails.style.display = 'none';
        }
    });
    
    // Withdraw form
    document.getElementById('withdrawForm').addEventListener('submit', handleWithdraw);
    
    // Bill form
    document.getElementById('billForm').addEventListener('submit', handleBillPayment);
    document.getElementById('addNumberBtn').addEventListener('click', addSavedNumber);
    
    // Goals
    document.getElementById('addGoalBtn').addEventListener('click', function() {
        const addGoalModal = new bootstrap.Modal(document.getElementById('addGoalModal'));
        addGoalModal.show();
    });
    document.getElementById('saveGoalBtn').addEventListener('click', saveGoal);
    document.getElementById('addToGoalForm').addEventListener('submit', addToGoal);
    
    // Cards
    document.getElementById('applyCardBtn').addEventListener('click', function() {
        const applyCardModal = new bootstrap.Modal(document.getElementById('applyCardModal'));
        applyCardModal.show();
    });
    document.getElementById('submitCardApplication').addEventListener('click', submitCardApplication);
    document.getElementById('blockCardBtn').addEventListener('click', blockCard);
    document.getElementById('payCardBtn').addEventListener('click', payCardBill);
    document.getElementById('increaseLimitBtn').addEventListener('click', increaseCreditLimit);
    document.getElementById('reportLostBtn').addEventListener('click', reportLostCard);
    
    // Statements
    document.getElementById('statementForm').addEventListener('submit', generateStatement);
    document.getElementById('statementPeriod').addEventListener('change', function() {
        const customRange = document.getElementById('customRange');
        if (this.value === 'custom') {
            customRange.style.display = 'block';
        } else {
            customRange.style.display = 'none';
        }
    });
    
    // Profile settings
    document.getElementById('profileSettingsForm').addEventListener('submit', saveProfileSettings);
    document.getElementById('profilePictureUpload').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                document.getElementById('profilePicture').src = e.target.result;
                document.getElementById('profileImage').src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });
}

function setupDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    const currentTheme = localStorage.getItem('theme') || (prefersDarkScheme.matches ? 'dark' : 'light');
    
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            localStorage.setItem('theme', 'light');
            darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });
}

function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: true 
    });
    const dateString = now.toLocaleDateString('en-US', { 
        weekday: 'short', 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
    
    document.getElementById('current-time').textContent = `${dateString} | ${timeString}`;
}

function loadUserData() {
    const session = readSession();
    if (!session) return;
    
    const user = getUserBy(u => u.id === session.uid);
    if (!user) return;
    
    // Update user info
    document.getElementById('userName').textContent = user.name;
    document.getElementById('currentBalance').textContent = `৳${user.balance.toLocaleString()}`;
    
    // Calculate monthly income and expense
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const monthlyTransactions = user.transactions.filter(t => {
        const txDate = new Date(t.date);
        return txDate.getMonth() === currentMonth && txDate.getFullYear() === currentYear;
    });
    
    const monthlyIncome = monthlyTransactions
        .filter(t => t.type === 'deposit' || t.type === 'transfer-in')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const monthlyExpense = monthlyTransactions
        .filter(t => t.type === 'withdraw' || t.type === 'transfer-out')
        .reduce((sum, t) => sum + t.amount, 0);
    
    document.getElementById('monthlyIncome').textContent = `৳${monthlyIncome.toLocaleString()}`;
    document.getElementById('monthlyExpense').textContent = `৳${monthlyExpense.toLocaleString()}`;
    
    // Load recent transactions
    loadRecentTransactions(user);
    
    // Load goals
    loadGoals(user);
}

function loadRecentTransactions(user) {
    const container = document.getElementById('recentTransactions');
    container.innerHTML = '';
    
    const recentTx = user.transactions
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);
    
    recentTx.forEach(tx => {
        const item = document.createElement('div');
        item.className = 'transaction-item';
        
        const iconClass = tx.type.includes('deposit') || tx.type.includes('in') ? 'income' : 
                         tx.type.includes('transfer') ? 'transfer' : 'expense';
        
        const amountClass = tx.type.includes('deposit') || tx.type.includes('in') ? 'positive' : 'negative';
        const amountPrefix = tx.type.includes('deposit') || tx.type.includes('in') ? '+' : '-';
        
        item.innerHTML = `
            <div class="transaction-icon ${iconClass}">
                <i class="fas fa-${getTransactionIcon(tx.type)}"></i>
            </div>
            <div class="transaction-details">
                <h6>${tx.note || tx.type}</h6>
                <small>${new Date(tx.date).toLocaleDateString()} • ${tx.counterparty || 'NeoVault Bank'}</small>
            </div>
            <div class="transaction-amount ${amountClass}">
                ${amountPrefix}৳${tx.amount.toLocaleString()}
            </div>
        `;
        
        container.appendChild(item);
    });
}

function getTransactionIcon(type) {
    const icons = {
        'deposit': 'arrow-down',
        'withdraw': 'arrow-up',
        'transfer-in': 'sign-in-alt',
        'transfer-out': 'sign-out-alt',
        'goal-in': 'piggy-bank',
        'goal-out': 'wallet',
        'bill': 'mobile-alt',
        'card': 'credit-card'
    };
    
    return icons[type] || 'exchange-alt';
}

function loadGoals(user) {
    const container = document.getElementById('goalsProgress');
    container.innerHTML = '';
    
    if (user.goals.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">No goals set yet</p>';
        return;
    }
    
    user.goals.forEach(goal => {
        const progress = (goal.saved / goal.target) * 100;
        const item = document.createElement('div');
        item.className = 'goal-item';
        
        item.innerHTML = `
            <div class="goal-header">
                <span class="goal-name">${goal.name}</span>
                <span class="goal-amount">৳${goal.saved.toLocaleString()}</span>
            </div>
            <div class="goal-progress">
                <div class="goal-progress-bar" style="width: ${Math.min(progress, 100)}%"></div>
            </div>
            <div class="goal-percentage">
                ${progress.toFixed(1)}% of ৳${goal.target.toLocaleString()}
            </div>
        `;
        
        container.appendChild(item);
    });
}

function initializeCharts() {
    // Financial Overview Chart
    const financeCtx = document.getElementById('financeChart').getContext('2d');
    const financeChart = new Chart(financeCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Income',
                data: [12000, 19000, 15000, 18000, 22000, 25000, 28000, 26000, 30000, 32000, 35000, 38000],
                borderColor: '#28a745',
                backgroundColor: 'rgba(40, 167, 69, 0.1)',
                tension: 0.4,
                fill: true
            }, {
                label: 'Expenses',
                data: [8000, 12000, 10000, 11000, 14000, 16000, 18000, 17000, 19000, 20000, 22000, 24000],
                borderColor: '#dc3545',
                backgroundColor: 'rgba(220, 53, 69, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Monthly Income vs Expenses'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '৳' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
    
    // Update chart when period changes
    document.getElementById('chartPeriod').addEventListener('change', function() {
        // In a real app, this would fetch new data based on the selected period
        financeChart.update();
    });
}

function saveProfile() {
    const name = document.getElementById('profileName').value;
    const email = document.getElementById('profileEmail').value;
    const phone = document.getElementById('profilePhone').value;
    
    // Update user data
    const session = readSession();
    if (session) {
        const user = getUserBy(u => u.id === session.uid);
        if (user) {
            user.name = name;
            user.email = email;
            user.phone = phone;
            updateUser(user);
            
            // Update UI
            document.getElementById('userName').textContent = name;
            
            // Show success message
            showNotification('Profile updated successfully!', 'success');
            
            // Close modal
            const profileModal = bootstrap.Modal.getInstance(document.getElementById('profileModal'));
            profileModal.hide();
        }
    }
}

function generatePDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('p', 'mm', 'a4');
    
    // Add title
    doc.setFontSize(20);
    doc.setTextColor(26, 79, 140);
    doc.text('NeoVault Bank Statement', 105, 20, { align: 'center' });
    
    // Add date
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 105, 30, { align: 'center' });
    
    // Add user info
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text(`Account Holder: ${document.getElementById('userName').textContent}`, 20, 50);
    doc.text(`Current Balance: ${document.getElementById('currentBalance').textContent}`, 20, 60);
    doc.text(`Monthly Income: ${document.getElementById('monthlyIncome').textContent}`, 20, 70);
    doc.text(`Monthly Expense: ${document.getElementById('monthlyExpense').textContent}`, 20, 80);
    
    // Add recent transactions header
    doc.setFontSize(16);
    doc.setTextColor(26, 79, 140);
    doc.text('Recent Transactions', 20, 100);
    
    // Add transactions
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    
    const session = readSession();
    if (session) {
        const user = getUserBy(u => u.id === session.uid);
        if (user) {
            const recentTx = user.transactions
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .slice(0, 10);
            
            let yPos = 110;
            recentTx.forEach((tx, index) => {
                if (yPos > 270) {
                    doc.addPage();
                    yPos = 20;
                }
                
                const amount = tx.type.includes('deposit') || tx.type.includes('in') ? 
                    `+৳${tx.amount.toLocaleString()}` : `-৳${tx.amount.toLocaleString()}`;
                
                doc.text(`${new Date(tx.date).toLocaleDateString()}`, 20, yPos);
                doc.text(tx.note || tx.type, 50, yPos);
                doc.text(amount, 150, yPos, { align: 'right' });
                
                yPos += 7;
            });
        }
    }
    
    // Add footer
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    doc.text('Thank you for banking with NeoVault Bank', 105, 280, { align: 'center' });
    doc.text('Customer Service: 1-800-NEOVAULT', 105, 285, { align: 'center' });
    
    // Save the PDF
    doc.save('neovault-statement.pdf');
    showNotification('PDF statement generated successfully!', 'success');
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show`;
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.zIndex = '9999';
    notification.style.minWidth = '300px';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 5000);
}

// Transfer Money Functions
function loadTransferData() {
    const session = readSession();
    if (!session) return;
    
    const user = getUserBy(u => u.id === session.uid);
    if (!user) return;
    
    // Load transfer history
    const container = document.getElementById('transferHistory');
    container.innerHTML = '';
    
    const transferHistory = user.transactions
        .filter(t => t.type === 'transfer-out')
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);
    
    if (transferHistory.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">No transfer history</p>';
        return;
    }
    
    transferHistory.forEach(transfer => {
        const item = document.createElement('div');
        item.className = 'transfer-history-item';
        item.innerHTML = `
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <h6 class="mb-1">${transfer.counterparty || 'Unknown Recipient'}</h6>
                    <small class="text-muted">${new Date(transfer.date).toLocaleDateString()}</small>
                </div>
                <div class="text-end">
                    <div class="fw-bold text-danger">-৳${transfer.amount.toLocaleString()}</div>
                    <small class="text-muted">${transfer.note || 'Transfer'}</small>
                </div>
            </div>
        `;
        container.appendChild(item);
    });
}

function handleTransfer(e) {
    e.preventDefault();
    
    const fromAccount = document.getElementById('fromAccount').value;
    const toAccount = document.getElementById('toAccount').value;
    const recipientName = document.getElementById('recipientName').value;
    const amount = parseFloat(document.getElementById('transferAmount').value);
    const note = document.getElementById('transferNote').value;
    const method = document.getElementById('transferMethod').value;
    
    // Validate amount
    if (amount <= 0) {
        showNotification('Please enter a valid amount', 'danger');
        return;
    }
    
    // Check balance
    const session = readSession();
    if (!session) return;
    
    const user = getUserBy(u => u.id === session.uid);
    if (!user) return;
    
    if (amount > user.balance) {
        showNotification('Insufficient balance for this transfer', 'danger');
        return;
    }
    
    // Create transaction
    const transaction = {
        id: Date.now().toString(),
        type: 'transfer-out',
        amount: amount,
        date: new Date().toISOString(),
        note: note,
        counterparty: recipientName,
        account: toAccount
    };
    
    // Update user balance and transactions
    user.balance -= amount;
    user.transactions.push(transaction);
    updateUser(user);
    
    // Update UI
    document.getElementById('currentBalance').textContent = `৳${user.balance.toLocaleString()}`;
    loadRecentTransactions(user);
    loadTransferData();
    
    // Show success message
    showNotification(`Successfully transferred ৳${amount.toLocaleString()} to ${recipientName}`, 'success');
    
    // Reset form
    document.getElementById('transferForm').reset();
}

// Deposit Functions
function loadDepositData() {
    const session = readSession();
    if (!session) return;
    
    const user = getUserBy(u => u.id === session.uid);
    if (!user) return;
    
    // Load deposit history
    const container = document.getElementById('depositHistory');
    container.innerHTML = '';
    
    const depositHistory = user.transactions
        .filter(t => t.type === 'deposit')
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);
    
    if (depositHistory.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">No deposit history</p>';
        return;
    }
    
    depositHistory.forEach(deposit => {
        const item = document.createElement('div');
        item.className = 'deposit-history-item';
        item.innerHTML = `
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <h6 class="mb-1">${deposit.note || 'Deposit'}</h6>
                    <small class="text-muted">${new Date(deposit.date).toLocaleDateString()}</small>
                </div>
                <div class="text-end">
                    <div class="fw-bold text-success">+৳${deposit.amount.toLocaleString()}</div>
                    <small class="text-muted">${deposit.method || 'Deposit'}</small>
                </div>
            </div>
        `;
        container.appendChild(item);
    });
}

function handleDeposit(e) {
    e.preventDefault();
    
    const toAccount = document.getElementById('depositAccount').value;
    const amount = parseFloat(document.getElementById('depositAmount').value);
    const method = document.getElementById('depositMethod').value;
    const note = document.getElementById('depositNote').value;
    
    // Validate amount
    if (amount <= 0) {
        showNotification('Please enter a valid amount', 'danger');
        return;
    }
    
    // Create transaction
    const session = readSession();
    if (!session) return;
    
    const user = getUserBy(u => u.id === session.uid);
    if (!user) return;
    
    const transaction = {
        id: Date.now().toString(),
        type: 'deposit',
        amount: amount,
        date: new Date().toISOString(),
        note: note,
        method: method,
        account: toAccount
    };
    
    // Update user balance and transactions
    user.balance += amount;
    user.transactions.push(transaction);
    updateUser(user);
    
    // Update UI
    document.getElementById('currentBalance').textContent = `৳${user.balance.toLocaleString()}`;
    loadRecentTransactions(user);
    loadDepositData();
    
    // Show success message
    showNotification(`Successfully deposited ৳${amount.toLocaleString()} to your account`, 'success');
    
    // Reset form
    document.getElementById('depositForm').reset();
}

// Withdraw Functions
function loadWithdrawData() {
    const session = readSession();
    if (!session) return;
    
    const user = getUserBy(u => u.id === session.uid);
    if (!user) return;
    
    // Load withdraw history
    const container = document.getElementById('withdrawHistory');
    container.innerHTML = '';
    
    const withdrawHistory = user.transactions
        .filter(t => t.type === 'withdraw')
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);
    
    if (withdrawHistory.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">No withdrawal history</p>';
        return;
    }
    
    withdrawHistory.forEach(withdraw => {
        const item = document.createElement('div');
        item.className = 'withdraw-history-item';
        item.innerHTML = `
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <h6 class="mb-1">${withdraw.note || 'Withdrawal'}</h6>
                    <small class="text-muted">${new Date(withdraw.date).toLocaleDateString()}</small>
                </div>
                <div class="text-end">
                    <div class="fw-bold text-danger">-৳${withdraw.amount.toLocaleString()}</div>
                    <small class="text-muted">${withdraw.method || 'Withdrawal'}</small>
                </div>
            </div>
        `;
        container.appendChild(item);
    });
}

function handleWithdraw(e) {
    e.preventDefault();
    
    const fromAccount = document.getElementById('withdrawAccount').value;
    const amount = parseFloat(document.getElementById('withdrawAmount').value);
    const method = document.getElementById('withdrawMethod').value;
    const note = document.getElementById('withdrawNote').value;
    
    // Validate amount
    if (amount <= 0) {
        showNotification('Please enter a valid amount', 'danger');
        return;
    }
    
    // Check balance
    const session = readSession();
    if (!session) return;
    
    const user = getUserBy(u => u.id === session.uid);
    if (!user) return;
    
    if (amount > user.balance) {
        showNotification('Insufficient balance for this withdrawal', 'danger');
        return;
    }
    
    // Create transaction
    const transaction = {
        id: Date.now().toString(),
        type: 'withdraw',
        amount: amount,
        date: new Date().toISOString(),
        note: note,
        method: method,
        account: fromAccount
    };
    
    // Update user balance and transactions
    user.balance -= amount;
    user.transactions.push(transaction);
    updateUser(user);
    
    // Update UI
    document.getElementById('currentBalance').textContent = `৳${user.balance.toLocaleString()}`;
    loadRecentTransactions(user);
    loadWithdrawData();
    
    // Generate receipt
    generateWithdrawReceipt(transaction);
    
    // Show success message
    showNotification(`Successfully withdrew ৳${amount.toLocaleString()} from your account`, 'success');
    
    // Reset form
    document.getElementById('withdrawForm').reset();
}

function generateWithdrawReceipt(transaction) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('p', 'mm', 'a4');
    
    // Add title
    doc.setFontSize(20);
    doc.setTextColor(26, 79, 140);
    doc.text('NeoVault Bank - Withdrawal Receipt', 105, 20, { align: 'center' });
    
    // Add receipt details
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    
    doc.text(`Receipt No: ${transaction.id}`, 20, 50);
    doc.text(`Date: ${new Date(transaction.date).toLocaleDateString()}`, 20, 60);
    doc.text(`Time: ${new Date(transaction.date).toLocaleTimeString()}`, 20, 70);
    doc.text(`Account: ${transaction.account === 'primary' ? 'Primary Account (****1234)' : 'Savings Account (****5678)'}`, 20, 80);
    doc.text(`Method: ${transaction.method}`, 20, 90);
    doc.text(`Amount: ৳${transaction.amount.toLocaleString()}`, 20, 100);
    
    if (transaction.note) {
        doc.text(`Note: ${transaction.note}`, 20, 110);
    }
    
    // Add footer
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text('Thank you for banking with NeoVault Bank', 105, 150, { align: 'center' });
    doc.text('This is an electronic receipt. No signature required.', 105, 160, { align: 'center' });
    
    // Save the PDF
    doc.save(`withdrawal-receipt-${transaction.id}.pdf`);
}

// Mobile Bills Functions
function loadBillsData() {
    const session = readSession();
    if (!session) return;
    
    const user = getUserBy(u => u.id === session.uid);
    if (!user) return;
    
    // Load bill history
    const container = document.getElementById('billHistory');
    container.innerHTML = '';
    
    const billHistory = user.transactions
        .filter(t => t.type === 'bill')
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);
    
    if (billHistory.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">No bill payment history</p>';
        return;
    }
    
    billHistory.forEach(bill => {
        const item = document.createElement('div');
        item.className = 'bill-history-item';
        item.innerHTML = `
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <h6 class="mb-1">${bill.operator || 'Mobile Bill'}</h6>
                    <small class="text-muted">${bill.number || ''} • ${new Date(bill.date).toLocaleDateString()}</small>
                </div>
                <div class="text-end">
                    <div class="fw-bold text-danger">-৳${bill.amount.toLocaleString()}</div>
                    <small class="text-muted">${bill.billType || 'Bill'}</small>
                </div>
            </div>
        `;
        container.appendChild(item);
    });
    
    // Load saved numbers
    loadSavedNumbers(user);
}

function loadSavedNumbers(user) {
    const container = document.getElementById('savedNumbers');
    container.innerHTML = '';
    
    if (!user.savedNumbers || user.savedNumbers.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">No saved numbers</p>';
        return;
    }
    
    user.savedNumbers.forEach(number => {
        const item = document.createElement('div');
        item.className = 'saved-number-item';
        item.innerHTML = `
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <h6 class="mb-1">${number.name}</h6>
                    <small class="text-muted">${number.number} • ${number.operator}</small>
                </div>
                <button class="btn btn-sm btn-outline-primary use-number-btn" data-number="${number.number}" data-operator="${number.operator}">
                    Use
                </button>
            </div>
        `;
        container.appendChild(item);
    });
    
    // Add event listeners to use buttons
    document.querySelectorAll('.use-number-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.getElementById('mobileNumber').value = this.getAttribute('data-number');
            document.getElementById('mobileOperator').value = this.getAttribute('data-operator');
        });
    });
}

function handleBillPayment(e) {
    e.preventDefault();
    
    const operator = document.getElementById('mobileOperator').value;
    const number = document.getElementById('mobileNumber').value;
    const amount = parseFloat(document.getElementById('billAmount').value);
    const billType = document.getElementById('billType').value;
    const account = document.getElementById('billAccount').value;
    
    // Validate amount
    if (amount <= 0) {
        showNotification('Please enter a valid amount', 'danger');
        return;
    }
    
    // Check balance
    const session = readSession();
    if (!session) return;
    
    const user = getUserBy(u => u.id === session.uid);
    if (!user) return;
    
    if (amount > user.balance) {
        showNotification('Insufficient balance for this payment', 'danger');
        return;
    }
    
    // Create transaction
    const transaction = {
        id: Date.now().toString(),
        type: 'bill',
        amount: amount,
        date: new Date().toISOString(),
        operator: operator,
        number: number,
        billType: billType,
        account: account
    };
    
    // Update user balance and transactions
    user.balance -= amount;
    user.transactions.push(transaction);
    
    // Add to saved numbers if not already saved
    if (!user.savedNumbers) user.savedNumbers = [];
    
    const isNumberSaved = user.savedNumbers.some(n => n.number === number);
    if (!isNumberSaved) {
        const operatorName = {
            'gp': 'Grameenphone',
            'robi': 'Robi',
            'banglalink': 'Banglalink',
            'airtel': 'Airtel',
            'teletalk': 'Teletalk'
        }[operator];
        
        user.savedNumbers.push({
            name: 'My Number',
            number: number,
            operator: operator
        });
    }
    
    updateUser(user);
    
    // Update UI
    document.getElementById('currentBalance').textContent = `৳${user.balance.toLocaleString()}`;
    loadRecentTransactions(user);
    loadBillsData();
    
    // Show success message
    showNotification(`Successfully paid ৳${amount.toLocaleString()} for ${number}`, 'success');
    
    // Reset form
    document.getElementById('billForm').reset();
}

function addSavedNumber() {
    const number = prompt('Enter mobile number:');
    if (!number) return;
    
    const name = prompt('Enter name for this number:');
    if (!name) return;
    
    const operator = prompt('Select operator (gp, robi, banglalink, airtel, teletalk):');
    if (!operator) return;
    
    const session = readSession();
    if (!session) return;
    
    const user = getUserBy(u => u.id === session.uid);
    if (!user) return;
    
    if (!user.savedNumbers) user.savedNumbers = [];
    
    user.savedNumbers.push({
        name: name,
        number: number,
        operator: operator
    });
    
    updateUser(user);
    loadSavedNumbers(user);
    showNotification('Number saved successfully', 'success');
}

// Savings Goals Functions
function loadGoalsData() {
    const session = readSession();
    if (!session) return;
    
    const user = getUserBy(u => u.id === session.uid);
    if (!user) return;
    
    // Load goals
    const container = document.getElementById('goalsContainer');
    container.innerHTML = '';
    
    if (user.goals.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">No goals set yet. Create your first savings goal!</p>';
        return;
    }
    
    user.goals.forEach(goal => {
        const progress = (goal.saved / goal.target) * 100;
        const daysLeft = Math.ceil((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24));
        
        const item = document.createElement('div');
        item.className = 'goal-card';
        item.innerHTML = `
            <div class="goal-card-header">
                <h5>${goal.name}</h5>
                <div class="goal-actions">
                    <button class="btn btn-sm btn-outline-primary edit-goal-btn" data-id="${goal.id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger delete-goal-btn" data-id="${goal.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="goal-card-body">
                <div class="goal-progress">
                    <div class="goal-progress-bar" style="width: ${Math.min(progress, 100)}%"></div>
                </div>
                <div class="goal-info">
                    <div class="goal-amounts">
                        <span class="saved">৳${goal.saved.toLocaleString()}</span>
                        <span class="target">/ ৳${goal.target.toLocaleString()}</span>
                    </div>
                    <div class="goal-percentage">${progress.toFixed(1)}%</div>
                </div>
                <div class="goal-details">
                    <div class="goal-deadline">
                        <i class="far fa-calendar"></i>
                        ${new Date(goal.deadline).toLocaleDateString()} (${daysLeft > 0 ? `${daysLeft} days left` : 'Overdue'})
                    </div>
                    ${goal.description ? `<div class="goal-description">${goal.description}</div>` : ''}
                </div>
            </div>
        `;
        container.appendChild(item);
    });
    
    // Update summary
    updateGoalsSummary(user);
    
    // Populate select goal dropdown
    const selectGoal = document.getElementById('selectGoal');
    selectGoal.innerHTML = '';
    
    user.goals.forEach(goal => {
        const option = document.createElement('option');
        option.value = goal.id;
        option.textContent = goal.name;
        selectGoal.appendChild(option);
    });
    
    // Add event listeners to goal buttons
    document.querySelectorAll('.edit-goal-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const goalId = this.getAttribute('data-id');
            editGoal(goalId);
        });
    });
    
    document.querySelectorAll('.delete-goal-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const goalId = this.getAttribute('data-id');
            deleteGoal(goalId);
        });
    });
}

function updateGoalsSummary(user) {
    const totalGoals = user.goals.length;
    const totalSaved = user.goals.reduce((sum, goal) => sum + goal.saved, 0);
    const totalTarget = user.goals.reduce((sum, goal) => sum + goal.target, 0);
    const totalRemaining = totalTarget - totalSaved;
    
    document.getElementById('totalGoals').textContent = totalGoals;
    document.getElementById('totalSaved').textContent = `৳${totalSaved.toLocaleString()}`;
    document.getElementById('totalRemaining').textContent = `৳${totalRemaining.toLocaleString()}`;
}

function saveGoal() {
    const name = document.getElementById('goalName').value;
    const target = parseFloat(document.getElementById('goalTarget').value);
    const deadline = document.getElementById('goalDeadline').value;
    const description = document.getElementById('goalDescription').value;
    
    // Validate inputs
    if (!name || target <= 0 || !deadline) {
        showNotification('Please fill all required fields with valid values', 'danger');
        return;
    }
    
    // Create goal
    const session = readSession();
    if (!session) return;
    
    const user = getUserBy(u => u.id === session.uid);
    if (!user) return;
    
    const goal = {
        id: Date.now().toString(),
        name: name,
        target: target,
        saved: 0,
        deadline: deadline,
        description: description,
        created: new Date().toISOString()
    };
    
    if (!user.goals) user.goals = [];
    user.goals.push(goal);
    updateUser(user);
    
    // Update UI
    loadGoalsData();
    loadGoals(user);
    
    // Show success message
    showNotification('Goal created successfully!', 'success');
    
    // Close modal
    const addGoalModal = bootstrap.Modal.getInstance(document.getElementById('addGoalModal'));
    addGoalModal.hide();
    
    // Reset form
    document.getElementById('addGoalForm').reset();
}

function addToGoal(e) {
    e.preventDefault();
    
    const goalId = document.getElementById('selectGoal').value;
    const amount = parseFloat(document.getElementById('goalAmount').value);
    const account = document.getElementById('goalAccount').value;
    
    // Validate amount
    if (amount <= 0) {
        showNotification('Please enter a valid amount', 'danger');
        return;
    }
    
    // Check balance
    const session = readSession();
    if (!session) return;
    
    const user = getUserBy(u => u.id === session.uid);
    if (!user) return;
    
    if (amount > user.balance) {
        showNotification('Insufficient balance for this transfer', 'danger');
        return;
    }
    
    // Find goal
    const goal = user.goals.find(g => g.id === goalId);
    if (!goal) {
        showNotification('Goal not found', 'danger');
        return;
    }
    
    // Update goal
    goal.saved += amount;
    
    // Create transaction
    const transaction = {
        id: Date.now().toString(),
        type: 'goal-in',
        amount: amount,
        date: new Date().toISOString(),
        note: `Added to goal: ${goal.name}`,
        account: account,
        goalId: goalId
    };
    
    // Update user balance and transactions
    user.balance -= amount;
    user.transactions.push(transaction);
    updateUser(user);
    
    // Update UI
    document.getElementById('currentBalance').textContent = `৳${user.balance.toLocaleString()}`;
    loadRecentTransactions(user);
    loadGoalsData();
    loadGoals(user);
    
    // Show success message
    showNotification(`Successfully added ৳${amount.toLocaleString()} to ${goal.name}`, 'success');
    
    // Reset form
    document.getElementById('addToGoalForm').reset();
}

function editGoal(goalId) {
    // Implementation for editing a goal
    showNotification('Edit goal functionality coming soon', 'info');
}

function deleteGoal(goalId) {
    if (confirm('Are you sure you want to delete this goal?')) {
        const session = readSession();
        if (!session) return;
        
        const user = getUserBy(u => u.id === session.uid);
        if (!user) return;
        
        user.goals = user.goals.filter(g => g.id !== goalId);
        updateUser(user);
        
        // Update UI
        loadGoalsData();
        loadGoals(user);
        
        showNotification('Goal deleted successfully', 'success');
    }
}

// Credit Cards Functions
function loadCardsData() {
    const session = readSession();
    if (!session) return;
    
    const user = getUserBy(u => u.id === session.uid);
    if (!user) return;
    
    // Load cards
    const container = document.getElementById('cardsContainer');
    container.innerHTML = '';
    
    if (!user.cards || user.cards.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">No credit cards. Apply for your first card!</p>';
        return;
    }
    
    user.cards.forEach(card => {
        const item = document.createElement('div');
        item.className = 'card-item';
        item.innerHTML = `
            <div class="bank-card ${card.type}">
                <div class="card-chip"></div>
                <div class="card-logo">
                    <i class="fab fa-cc-${card.network.toLowerCase()}"></i>
                </div>
                <div class="card-number">**** **** **** ${card.lastFour}</div>
                <div class="card-details">
                    <div class="card-holder">
                        <small>Card Holder</small>
                        <div>${user.name.toUpperCase()}</div>
                    </div>
                    <div class="card-expiry">
                        <small>Expires</small>
                        <div>${card.expiry}</div>
                    </div>
                </div>
                <div class="card-type">${card.tier}</div>
            </div>
            <div class="card-info">
                <div class="card-balance">
                    <span>Current Balance:</span>
                    <span class="fw-bold">৳${card.balance.toLocaleString()}</span>
                </div>
                <div class="card-credit">
                    <span>Available Credit:</span>
                    <span class="fw-bold text-success">৳${(card.limit - card.balance).toLocaleString()}</span>
                </div>
                <div class="card-actions">
                    <button class="btn btn-sm btn-outline-primary view-card-btn" data-id="${card.id}">
                        View Details
                    </button>
                    <button class="btn btn-sm btn-outline-danger block-card-btn" data-id="${card.id}">
                        Block Card
                    </button>
                </div>
            </div>
        `;
        container.appendChild(item);
    });
    
    // Load card transactions
    loadCardTransactions(user);
    
    // Update card summary
    updateCardSummary(user);
    
    // Add event listeners to card buttons
    document.querySelectorAll('.view-card-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const cardId = this.getAttribute('data-id');
            viewCardDetails(cardId);
        });
    });
    
    document.querySelectorAll('.block-card-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const cardId = this.getAttribute('data-id');
            blockCard(cardId);
        });
    });
}

function loadCardTransactions(user) {
    const container = document.getElementById('cardTransactions');
    container.innerHTML = '';
    
    const cardTransactions = user.transactions
        .filter(t => t.type === 'card')
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);
    
    if (cardTransactions.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">No card transactions</p>';
        return;
    }
    
    cardTransactions.forEach(transaction => {
        const item = document.createElement('div');
        item.className = 'card-transaction-item';
        item.innerHTML = `
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <h6 class="mb-1">${transaction.merchant || 'Card Transaction'}</h6>
                    <small class="text-muted">${new Date(transaction.date).toLocaleDateString()} • ${transaction.cardLastFour ? `****${transaction.cardLastFour}` : ''}</small>
                </div>
                <div class="text-end">
                    <div class="fw-bold text-danger">-৳${transaction.amount.toLocaleString()}</div>
                    <small class="text-muted">${transaction.category || 'Purchase'}</small>
                </div>
            </div>
        `;
        container.appendChild(item);
    });
}

function updateCardSummary(user) {
    if (!user.cards || user.cards.length === 0) {
        document.getElementById('totalCreditLimit').textContent = '৳0';
        document.getElementById('availableCredit').textContent = '৳0';
        document.getElementById('cardBalance').textContent = '৳0';
        document.getElementById('dueDate').textContent = '--/--/----';
        return;
    }
    
    const totalLimit = user.cards.reduce((sum, card) => sum + card.limit, 0);
    const totalBalance = user.cards.reduce((sum, card) => sum + card.balance, 0);
    const availableCredit = totalLimit - totalBalance;
    
    // Find next due date
    const nextDueDate = user.cards.reduce((earliest, card) => {
        const dueDate = new Date(card.nextDueDate);
        return (!earliest || dueDate < earliest) ? dueDate : earliest;
    }, null);
    
    document.getElementById('totalCreditLimit').textContent = `৳${totalLimit.toLocaleString()}`;
    document.getElementById('availableCredit').textContent = `৳${availableCredit.toLocaleString()}`;
    document.getElementById('cardBalance').textContent = `৳${totalBalance.toLocaleString()}`;
    document.getElementById('dueDate').textContent = nextDueDate ? nextDueDate.toLocaleDateString() : '--/--/----';
}

function submitCardApplication() {
    const cardType = document.getElementById('cardType').value;
    const requestedLimit = parseFloat(document.getElementById('requestedLimit').value);
    const employmentStatus = document.getElementById('employmentStatus').value;
    const monthlyIncome = parseFloat(document.getElementById('monthlyIncome').value);
    const purpose = document.getElementById('purpose').value;
    
    // Validate inputs
    if (!cardType || requestedLimit <= 0 || !employmentStatus || monthlyIncome < 0) {
        showNotification('Please fill all required fields with valid values', 'danger');
        return;
    }
    
    // In a real app, this would submit to a backend
    // For demo, we'll simulate approval
    
    const session = readSession();
    if (!session) return;
    
    const user = getUserBy(u => u.id === session.uid);
    if (!user) return;
    
    // Generate mock card data
    const card = {
        id: Date.now().toString(),
        network: cardType.includes('visa') ? 'Visa' : 'Mastercard',
        tier: cardType.includes('platinum') ? 'Platinum' : cardType.includes('gold') ? 'Gold' : 'Standard',
        type: 'credit',
        lastFour: Math.floor(1000 + Math.random() * 9000).toString(),
        expiry: '12/28',
        limit: requestedLimit,
        balance: 0,
        nextDueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        applicationDate: new Date().toISOString(),
        status: 'active'
    };
    
    if (!user.cards) user.cards = [];
    user.cards.push(card);
    updateUser(user);
    
    // Update UI
    loadCardsData();
    
    // Show success message
    showNotification('Card application submitted successfully! You will receive your card within 7-10 business days.', 'success');
    
    // Close modal
    const applyCardModal = bootstrap.Modal.getInstance(document.getElementById('applyCardModal'));
    applyCardModal.hide();
    
    // Reset form
    document.getElementById('applyCardForm').reset();
}

function viewCardDetails(cardId) {
    const session = readSession();
    if (!session) return;
    
    const user = getUserBy(u => u.id === session.uid);
    if (!user) return;
    
    const card = user.cards.find(c => c.id === cardId);
    if (!card) return;
    
    // Show card details in a modal or alert
    alert(`Card Details:\n\nNetwork: ${card.network}\nTier: ${card.tier}\nCard Number: **** **** **** ${card.lastFour}\nExpiry: ${card.expiry}\nCredit Limit: ৳${card.limit.toLocaleString()}\nCurrent Balance: ৳${card.balance.toLocaleString()}\nAvailable Credit: ৳${(card.limit - card.balance).toLocaleString()}\nNext Due Date: ${new Date(card.nextDueDate).toLocaleDateString()}`);
}

function blockCard(cardId) {
    if (confirm('Are you sure you want to block this card? This action cannot be undone.')) {
        const session = readSession();
        if (!session) return;
        
        const user = getUserBy(u => u.id === session.uid);
        if (!user) return;
        
        const card = user.cards.find(c => c.id === cardId);
        if (!card) return;
        
        card.status = 'blocked';
        updateUser(user);
        
        // Update UI
        loadCardsData();
        
        showNotification('Card blocked successfully', 'success');
    }
}

function payCardBill() {
    showNotification('Pay card bill functionality coming soon', 'info');
}

function increaseCreditLimit() {
    showNotification('Increase credit limit functionality coming soon', 'info');
}

function reportLostCard() {
    showNotification('Report lost card functionality coming soon', 'info');
}

// Analytics Functions
function loadAnalyticsData() {
    // Initialize spending chart
    const spendingCtx = document.getElementById('spendingChart').getContext('2d');
    const spendingChart = new Chart(spendingCtx, {
        type: 'doughnut',
        data: {
            labels: ['Food & Dining', 'Shopping', 'Bills & Utilities', 'Entertainment', 'Transportation', 'Healthcare'],
            datasets: [{
                data: [25, 20, 15, 12, 18, 10],
                backgroundColor: [
                    '#FF6384',
                    '#36A2EB',
                    '#FFCE56',
                    '#4BC0C0',
                    '#9966FF',
                    '#FF9F40'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right'
                }
            }
        }
    });
    
    // Initialize income vs expense chart
    const incomeExpenseCtx = document.getElementById('incomeExpenseChart').getContext('2d');
    const incomeExpenseChart = new Chart(incomeExpenseCtx, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Income',
                data: [25000, 28000, 30000, 32000, 35000, 38000, 40000, 42000, 45000, 48000, 50000, 52000],
                backgroundColor: '#28a745'
            }, {
                label: 'Expenses',
                data: [18000, 19000, 21000, 22000, 24000, 26000, 28000, 30000, 32000, 34000, 36000, 38000],
                backgroundColor: '#dc3545'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '৳' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
    
    // Load spending summary
    const spendingSummary = document.getElementById('spendingSummary');
    spendingSummary.innerHTML = `
        <div class="spending-summary-item">
            <div class="d-flex justify-content-between mb-2">
                <span>Total Spending</span>
                <span class="fw-bold">৳258,000</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
                <span>Average Monthly</span>
                <span class="fw-bold">৳21,500</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
                <span>Largest Category</span>
                <span class="fw-bold">Food & Dining (25%)</span>
            </div>
            <div class="d-flex justify-content-between">
                <span>Savings Rate</span>
                <span class="fw-bold text-success">18%</span>
            </div>
        </div>
    `;
    
    // Load budget comparison
    const budgetComparison = document.getElementById('budgetComparison');
    budgetComparison.innerHTML = `
        <div class="budget-comparison-item">
            <div class="d-flex justify-content-between mb-2">
                <span>Food & Dining</span>
                <div>
                    <span class="fw-bold">৳12,500</span>
                    <small class="text-danger"> / ৳10,000</small>
                </div>
            </div>
            <div class="d-flex justify-content-between mb-2">
                <span>Shopping</span>
                <div>
                    <span class="fw-bold">৳8,000</span>
                    <small class="text-success"> / ৳10,000</small>
                </div>
            </div>
            <div class="d-flex justify-content-between mb-2">
                <span>Entertainment</span>
                <div>
                    <span class="fw-bold">৳4,500</span>
                    <small class="text-success"> / ৳5,000</small>
                </div>
            </div>
            <div class="d-flex justify-content-between">
                <span>Transportation</span>
                <div>
                    <span class="fw-bold">৳6,200</span>
                    <small class="text-success"> / ৳7,000</small>
                </div>
            </div>
        </div>
    `;
}

// Money Flow Functions
function loadMoneyFlowData() {
    // Initialize money flow chart
    const moneyFlowCtx = document.getElementById('moneyFlowChart').getContext('2d');
    const moneyFlowChart = new Chart(moneyFlowCtx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Income Flow',
                data: [12000, 15000, 13000, 18000],
                borderColor: '#28a745',
                backgroundColor: 'rgba(40, 167, 69, 0.1)',
                tension: 0.4,
                fill: true
            }, {
                label: 'Expense Flow',
                data: [8000, 10000, 9000, 12000],
                borderColor: '#dc3545',
                backgroundColor: 'rgba(220, 53, 69, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '৳' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
    
    // Load flow summary
    const flowSummary = document.getElementById('flowSummary');
    flowSummary.innerHTML = `
        <div class="flow-summary-item">
            <div class="d-flex justify-content-between mb-2">
                <span>Total Inflow</span>
                <span class="fw-bold text-success">৳58,000</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
                <span>Total Outflow</span>
                <span class="fw-bold text-danger">৳39,000</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
                <span>Net Flow</span>
                <span class="fw-bold text-primary">৳19,000</span>
            </div>
            <div class="d-flex justify-content-between">
                <span>Flow Trend</span>
                <span class="fw-bold text-success">+12%</span>
            </div>
        </div>
    `;
    
    // Load top transactions
    const topTransactions = document.getElementById('topTransactions');
    topTransactions.innerHTML = `
        <div class="top-transaction-item">
            <div class="d-flex justify-content-between mb-2">
                <span>Salary Deposit</span>
                <span class="fw-bold text-success">+৳45,000</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
                <span>Rent Payment</span>
                <span class="fw-bold text-danger">-৳15,000</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
                <span>Investment Return</span>
                <span class="fw-bold text-success">+৳8,500</span>
            </div>
            <div class="d-flex justify-content-between">
                <span>Online Shopping</span>
                <span class="fw-bold text-danger">-৳6,200</span>
            </div>
        </div>
    `;
}

// Statements Functions
function loadStatementsData() {
    const session = readSession();
    if (!session) return;
    
    const user = getUserBy(u => u.id === session.uid);
    if (!user) return;
    
    // Load statement history
    const container = document.getElementById('statementHistory');
    container.innerHTML = '';
    
    // Generate mock statements
    const statements = [
        { period: 'January 2023', account: 'Primary Account', generated: '2023-02-01', size: '2.4 MB' },
        { period: 'December 2022', account: 'Primary Account', generated: '2023-01-01', size: '2.1 MB' },
        { period: 'November 2022', account: 'Primary Account', generated: '2022-12-01', size: '1.9 MB' },
        { period: 'October 2022', account: 'Primary Account', generated: '2022-11-01', size: '2.2 MB' },
        { period: 'Q4 2022', account: 'All Accounts', generated: '2023-01-15', size: '5.7 MB' }
    ];
    
    statements.forEach(statement => {
        const item = document.createElement('div');
        item.className = 'statement-item';
        item.innerHTML = `
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <h6 class="mb-1">${statement.period} - ${statement.account}</h6>
                    <small class="text-muted">Generated: ${new Date(statement.generated).toLocaleDateString()} • ${statement.size}</small>
                </div>
                <div>
                    <button class="btn btn-sm btn-outline-primary download-statement-btn" data-period="${statement.period}">
                        <i class="fas fa-download"></i> Download
                    </button>
                </div>
            </div>
        `;
        container.appendChild(item);
    });
    
    // Add event listeners to download buttons
    document.querySelectorAll('.download-statement-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const period = this.getAttribute('data-period');
            downloadStatement(period);
        });
    });
}

function generateStatement(e) {
    e.preventDefault();
    
    const account = document.getElementById('statementAccount').value;
    const period = document.getElementById('statementPeriod').value;
    const format = document.getElementById('statementFormat').value;
    
    let startDate, endDate;
    
    if (period === 'custom') {
        startDate = document.getElementById('startDate').value;
        endDate = document.getElementById('endDate').value;
        
        if (!startDate || !endDate) {
            showNotification('Please select both start and end dates', 'danger');
            return;
        }
    } else {
        // Calculate dates based on period
        const now = new Date();
        switch(period) {
            case 'last-month':
                startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
                endDate = new Date(now.getFullYear(), now.getMonth(), 0);
                break;
            case 'last-quarter':
                startDate = new Date(now.getFullYear(), now.getMonth() - 3, 1);
                endDate = new Date(now.getFullYear(), now.getMonth(), 0);
                break;
            case 'last-year':
                startDate = new Date(now.getFullYear() - 1, 0, 1);
                endDate = new Date(now.getFullYear() - 1, 11, 31);
                break;
        }
    }
    
    // In a real app, this would generate the statement
    // For demo, we'll simulate generation
    
    const periodText = period === 'custom' ? 
        `${new Date(startDate).toLocaleDateString()} to ${new Date(endDate).toLocaleDateString()}` :
        period.replace('-', ' ');
    
    showNotification(`Statement for ${periodText} generated successfully in ${format.toUpperCase()} format`, 'success');
    
    // Reset form
    document.getElementById('statementForm').reset();
}

function downloadStatement(period) {
    // In a real app, this would download the actual statement
    // For demo, we'll simulate download
    
    showNotification(`Downloading statement for ${period}...`, 'info');
    
    // Simulate download delay
    setTimeout(() => {
        showNotification(`Statement for ${period} downloaded successfully`, 'success');
    }, 2000);
}

// Profile Settings Functions
function saveProfileSettings(e) {
    e.preventDefault();
    
    const name = document.getElementById('profileName').value;
    const email = document.getElementById('profileEmail').value;
    const phone = document.getElementById('profilePhone').value;
    const dob = document.getElementById('profileDob').value;
    const address = document.getElementById('profileAddress').value;
    const occupation = document.getElementById('profileOccupation').value;
    const income = document.getElementById('profileIncome').value;
    
    // Update user data
    const session = readSession();
    if (!session) return;
    
    const user = getUserBy(u => u.id === session.uid);
    if (!user) return;
    
    user.name = name;
    user.email = email;
    user.phone = phone;
    user.dob = dob;
    user.address = address;
    user.occupation = occupation;
    user.income = income;
    
    updateUser(user);
    
    // Update UI
    document.getElementById('userName').textContent = name;
    
    // Show success message
    showNotification('Profile settings updated successfully!', 'success');
}

// Admin Panel Functions
function loadAdminData() {
    // Load system activities
    const container = document.getElementById('systemActivities');
    container.innerHTML = '';
    
    const activities = [
        { action: 'New user registration', user: 'user123', time: '2 minutes ago', type: 'success' },
        { action: 'Failed login attempt', user: 'user456', time: '15 minutes ago', type: 'danger' },
        { action: 'Large withdrawal processed', user: 'user789', time: '1 hour ago', type: 'warning' },
        { action: 'System backup completed', user: 'system', time: '3 hours ago', type: 'info' },
        { action: 'New card application approved', user: 'user321', time: '5 hours ago', type: 'success' }
    ];
    
    activities.forEach(activity => {
        const item = document.createElement('div');
        item.className = 'system-activity-item';
        item.innerHTML = `
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <h6 class="mb-1">${activity.action}</h6>
                    <small class="text-muted">User: ${activity.user} • ${activity.time}</small>
                </div>
                <span class="badge bg-${activity.type}">${activity.type}</span>
            </div>
        `;
        container.appendChild(item);
    });
}

// Storage functions (from original script.js)
function readSession(){ 
    try{ 
        return JSON.parse(localStorage.getItem('neovault_session')); 
    } catch(e) { 
        return null; 
    }
}

function getUserBy(predicate){
    const users = JSON.parse(localStorage.getItem('neovault_users')) || [];
    return users.find(predicate);
}

function updateUser(user){
    const users = JSON.parse(localStorage.getItem('neovault_users')) || [];
    const idx = users.findIndex(u => u.id === user.id);
    if(idx >= 0){ 
        users[idx] = user; 
        localStorage.setItem('neovault_users', JSON.stringify(users)); 
    }
}

function logout() {
    localStorage.removeItem('neovault_session');
    window.location.href = 'index.htmt';
}