// وظيفة الحساب الأساسية وتحديث الواجهة
function calculateBalance() {
    const currency = document.getElementById('currency-select').value;
    const salary = parseFloat(document.getElementById('total-salary').value) || 0;
    
    const inputs = document.querySelectorAll('.expense-input');
    let totalSpent = 0;

    inputs.forEach(input => {
        totalSpent += parseFloat(input.value) || 0;
    });

    const remaining = salary - totalSpent;

    // تحديث الأرقام
    document.getElementById('display-salary').innerText = `${salary.toLocaleString()} ${currency}`;
    document.getElementById('total-spent').innerText = `${totalSpent.toLocaleString()} ${currency}`;
    document.getElementById('remaining-balance').innerText = `${remaining.toLocaleString()} ${currency}`;

    // تغيير لون بطاقة المتبقي للتحذير
    const remainingCard = document.getElementById('remaining-balance').closest('.stat-card');
    remainingCard.style.background = remaining < 0 ? 'linear-gradient(135deg, #991b1b, #7f1d1d)' : 'linear-gradient(135deg, #10b981, #059669)';
}

// تفعيل زر تقارير المصاريف
function showSection(sectionId) {
    if (sectionId === 'reports') {
        generateReport();
    } else {
        // يمكن إضافة منطق للعودة للملخص هنا
        const modal = document.getElementById('report-modal');
        if(modal) modal.style.display = 'none';
    }
}

// إنشاء التقرير المنبثق
function generateReport() {
    // التحقق من وجود حاوية للتقرير أو إنشاؤها
    let modal = document.getElementById('report-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'report-modal';
        document.body.appendChild(modal);
    }

    const currency = document.getElementById('currency-select').value;
    const inputs = document.querySelectorAll('.category-card');
    let reportHTML = `
        <div class="report-content">
            <span class="close-btn" onclick="this.parentElement.parentElement.style.display='none'"><i class="fa-solid fa-circle-xmark"></i></span>
            <h2 style="text-align:center; color:#10b981;">تقرير توزيع المصاريف</h2>
            <hr style="border:0.5px solid #334155; margin:20px 0;">
            <ul style="list-style:none; padding:0;">
    `;

    inputs.forEach(card => {
        const name = card.querySelector('h4').innerText;
        const val = card.querySelector('input').value || 0;
        if(val > 0) {
            reportHTML += `
                <li style="display:flex; justify-content:space-between; padding:10px 0; border-bottom:1px solid #334155;">
                    <span>${name}</span>
                    <span style="font-weight:bold;">${val} ${currency}</span>
                </li>`;
        }
    });

    reportHTML += `
            </ul>
            <div style="margin-top:20px; text-align:center; font-size:18px;">
                إجمالي المصاريف: <span style="color:#ef4444;">${document.getElementById('total-spent').innerText}</span>
            </div>
        </div>`;

    modal.innerHTML = reportHTML;
    modal.style.display = 'flex';
}

// تحديث تلقائي عند تحميل الصفحة
window.onload = calculateBalance;