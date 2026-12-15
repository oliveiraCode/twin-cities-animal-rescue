const interestForm = document.querySelector("[data-demo-form]");
const formStatus = document.querySelector("#form-status");

if (interestForm && formStatus) {
    interestForm.addEventListener("submit", (event) => {
        event.preventDefault();
        formStatus.textContent = "Your answers look good. This demo does not send them.";
    });
}
