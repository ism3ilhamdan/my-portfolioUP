document.addEventListener("DOMContentLoaded", () => {
    // جلب عناصر الصفحة
    const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
    const userHeaderTitle = document.getElementById('userHeaderTitle');
    const editBtn = document.getElementById('editBtn');

    // عناصر الإشعارات الجديدة
    const notificationBell = document.getElementById('notification-bell');
    const notificationsModal = new bootstrap.Modal(document.getElementById('notificationsModal'));
    const notificationsBody = document.getElementById('notificationsBody');

    // التحقق من حالة تسجيل الدخول وعرض البيانات
    if (loggedInUser && userHeaderTitle) {
        userHeaderTitle.textContent = `مرحباً, ${loggedInUser.fullName}`;
        
        document.getElementById('fullName').textContent = loggedInUser.fullName;
        document.getElementById('idNumber').textContent = loggedInUser.idNumber;
        document.getElementById('maritalStatus').textContent = loggedInUser.maritalStatus || 'غير محدد';
        document.getElementById('familyMembers').textContent = loggedInUser.familyMembers || 'غير محدد';
        
        // التحقق من الإشعارات وعرضها عند تحميل الصفحة
        checkNewNotifications();
    } else {
        window.location.href = 'login.html';
    }

    // إضافة وظيفة لزر "تعديل البيانات"
    editBtn.addEventListener('click', () => {
        window.location.href = 'edit-profile.html';
    });
    
    // دالة للتحقق من وجود إشعارات جديدة غير مقروءة
    const checkNewNotifications = () => {
        const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
        const userNotifications = notifications.filter(n => n.beneficiaryId === loggedInUser.idNumber);
        const hasUnread = userNotifications.some(n => !n.isRead);
        if (hasUnread) {
            notificationBell.classList.add('new-notification');
        } else {
            notificationBell.classList.remove('new-notification');
        }
    };

    // دالة لعرض الإشعارات وفتح النافذة المنبثقة
    const renderNotificationsAndShowModal = () => {
        const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
        const userNotifications = notifications.filter(n => n.beneficiaryId === loggedInUser.idNumber).reverse();

        if (userNotifications.length > 0) {
            notificationsBody.innerHTML = '';
            userNotifications.forEach(n => {
                const notificationItem = document.createElement('div');
                notificationItem.classList.add('alert', 'alert-info', 'mb-2');
                notificationItem.setAttribute('role', 'alert');
                
                const messageParagraph = document.createElement('p');
                messageParagraph.textContent = n.message;
                messageParagraph.classList.add('mb-1');

                const timeSmall = document.createElement('small');
                timeSmall.classList.add('text-muted');
                timeSmall.textContent = `وقت الإشعار: ${new Date(n.timestamp).toLocaleString('ar-EG')}`;

                notificationItem.appendChild(messageParagraph);
                notificationItem.appendChild(timeSmall);

                if (!n.isRead) {
                    const newBadge = document.createElement('span');
                    newBadge.classList.add('badge', 'bg-primary', 'me-2');
                    newBadge.textContent = 'جديد';
                    messageParagraph.prepend(newBadge);
                }

                notificationsBody.appendChild(notificationItem);
                n.isRead = true;
            });

            localStorage.setItem('notifications', JSON.stringify(notifications));
            checkNewNotifications();
        } else {
            notificationsBody.innerHTML = '<div class="alert alert-secondary text-center" role="alert">لا يوجد لديك إشعارات جديدة.</div>';
        }
        
        notificationsModal.show();
    };

    // عند الضغط على الجرس، يتم عرض الإشعارات
    notificationBell.addEventListener('click', () => {
        renderNotificationsAndShowModal();
    });
});