document.addEventListener("DOMContentLoaded", () => {
  const notificationForm = document.getElementById("notificationForm");
  notificationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const messageText = document.getElementById("messageText").value;
    const beneficiaryId = document.getElementById("beneficiaryId").value.trim();

    const newNotification = {
      id: Date.now(),
      message: messageText,
      beneficiaryId: beneficiaryId === "" ? "all" : beneficiaryId,
      timestamp: new Date().toISOString(),
      isRead: false,
    };

    let notifications = JSON.parse(localStorage.getItem("notifications")) || [];
    notifications.push(newNotification);

    localStorage.setItem("notifications", JSON.stringify(notifications));

    alert("تم إرسال الإشعار بنجاح!");
    notificationForm.reset();
  });
});
