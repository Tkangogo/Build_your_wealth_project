document.addEventListener("DOMContentLoaded", function () {
    const bookBtn = document.querySelector("a.btn.btn-primary");

    bookBtn.addEventListener("click", function (e) {
        e.preventDefault();
        Calendly.initPopupWidget({
            url: 'https://calendly.com/tuitoekkangogo/personal-finance-coaching'
        });
        return false;
    });
});
