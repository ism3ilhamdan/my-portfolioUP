document.addEventListener("DOMContentLoaded", () => {
    const editForm = document.getElementById('editForm');
    const fullNameInput = document.getElementById('fullName');
    const idNumberInput = document.getElementById('idNumber');
    const maritalStatusInput = document.getElementById('maritalStatus');
    const familyMembersInput = document.getElementById('familyMembers');

    // جلب بيانات المستخدم من sessionStorage
    const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));

    // التحقق من وجود المستخدم وملء النموذج
    if (loggedInUser) {
        fullNameInput.value = loggedInUser.fullName;
        idNumberInput.value = loggedInUser.idNumber;
        maritalStatusInput.value = loggedInUser.maritalStatus || '';
        familyMembersInput.value = loggedInUser.familyMembers || '';
    } else {
        // إذا لم يكن هناك مستخدم مسجل، أعد التوجيه
        window.location.href = 'login.html';
    }

    // معالجة حدث إرسال النموذج (حفظ البيانات)
    editForm.addEventListener('submit', (event) => {
        event.preventDefault();

        // تحديث بيانات المستخدم في الكائن
        loggedInUser.fullName = fullNameInput.value;
        loggedInUser.maritalStatus = maritalStatusInput.value;
        loggedInUser.familyMembers = familyMembersInput.value;

        // جلب جميع المستخدمين من localStorage
        let users = JSON.parse(localStorage.getItem('beneficiaries')) || [];

        // العثور على المستخدم وتحديث بياناته في القائمة
        const userIndex = users.findIndex(user => user.idNumber === loggedInUser.idNumber);
        if (userIndex !== -1) {
            users[userIndex] = loggedInUser;
            localStorage.setItem('beneficiaries', JSON.stringify(users));
            sessionStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));
            
            alert('تم حفظ التعديلات بنجاح!');
            window.location.href = 'user-del.html'; // العودة إلى صفحة البيانات
        } else {
            alert('حدث خطأ في تحديث البيانات.');
        }
    });
});