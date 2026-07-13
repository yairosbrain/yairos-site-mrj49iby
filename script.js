const auth = {
    login: () => {
        const pass = document.getElementById('password').value;
        if (pass === '123123') {
            document.getElementById('login-screen').classList.add('hidden');
            document.getElementById('admin-dashboard').classList.remove('hidden');
            renderDashboard();
        } else {
            alert('סיסמה שגויה');
        }
    },
    logout: () => window.location.reload()
};

function renderDashboard() {
    const clients = [{ name: 'מסעדת הדגל', lastClean: '2023-10-01' }];
    const container = document.getElementById('client-list');
    container.innerHTML = clients.map(c => `
        <div class="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
            <span class="font-medium">${c.name}</span>
            <button aria-label="הפקת טופס 16 עבור ${c.name}" onclick="generateForm16('${c.name}')" class="text-sm bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700">טופס 16</button>
        </div>
    `).join('');
}

function generateForm16(clientName) {
    const element = document.createElement('div');
    element.innerHTML = `
        <div style="padding: 40px; font-family: sans-serif; direction: rtl; text-align: right;">
            <h1 style="font-size: 24px; font-weight: bold;">אישור תקינות מנדפים - טופס 16</h1>
            <p><strong>עסק:</strong> ${clientName}</p>
            <p><strong>תאריך:</strong> ${new Date().toLocaleDateString('he-IL')}</p>
            <p>מערכת הנידוף נבדקה ונמצאה תקינה ע"י אוראל מנדפים.</p>
            <br><br>
            <p>____________________<br>חתימת מנהל: אוראל מנדפים</p>
        </div>
    `;
    const opt = {
        margin: 1,
        filename: `טופס_16_${clientName}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
}