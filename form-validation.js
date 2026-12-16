const interestForm = document.querySelector("[data-demo-form]");

if (interestForm) {
    const formStatus = document.querySelector("#form-status");
    const storageStatus = document.querySelector("#storage-status");
    const interestSelect = document.querySelector("#interest");
    const availabilitySelect = document.querySelector("#availability");
    const guideTitle = document.querySelector("#guide-title");
    const guideCopy = document.querySelector("#guide-copy");
    const storageKey = "tcAnimalRescueChoices";

    const interestGuides = {
        adoption: {
            title: "Thinking about adoption?",
            copy: "Tell us what kind of pet may fit your home. Our team can talk about an animal's needs and the next steps."
        },
        foster: {
            title: "Interested in fostering?",
            copy: "Share what your home and schedule are like. We can explain the care and support available for a foster placement."
        },
        volunteer: {
            title: "Want to volunteer?",
            copy: "Tell us what kinds of tasks you enjoy. We can help find a role that fits your time and interests."
        }
    };

    const availabilityGuides = {
        weekdays: "Weekdays work for you.",
        weekends: "Weekends work for you.",
        evenings: "Evenings work for you.",
        flexible: "Your schedule can change."
    };

    const fieldsToCheck = ["name", "email", "interest", "availability", "message"];

    function showFieldError(fieldName, message) {
        const field = document.querySelector(`#${fieldName}`);
        const error = document.querySelector(`#${fieldName}-error`);

        field.setAttribute("aria-invalid", message ? "true" : "false");
        error.textContent = message;
        return !message;
    }

    function validateField(fieldName) {
        const field = document.querySelector(`#${fieldName}`);
        const value = field.value.trim();
        let message = "";

        if (fieldName === "name" && value.length < 2) {
            message = "Please enter at least 2 characters for your name.";
        } else if (fieldName === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            message = "Please enter a valid email address, like name@example.com.";
        } else if ((fieldName === "interest" || fieldName === "availability") && !value) {
            message = "Please choose an option.";
        } else if (fieldName === "message" && value.length < 10) {
            message = "Please add at least 10 characters so we know how to help.";
        }

        return showFieldError(fieldName, message);
    }

    function validateForm() {
        return fieldsToCheck.map(validateField).every(Boolean);
    }

    function updateInterestGuide() {
        const interestInfo = interestGuides[interestSelect.value];
        const availabilityInfo = availabilityGuides[availabilitySelect.value];

        if (!interestInfo && !availabilityInfo) {
            guideTitle.textContent = "A little help for your next step";
            guideCopy.textContent = "Choose what you are interested in and when you are free to see a simple next step.";
            return;
        }

        guideTitle.textContent = interestInfo ? interestInfo.title : "Your schedule";
        guideCopy.textContent = [
            interestInfo ? interestInfo.copy : "Choose an interest to see a suggested next step.",
            availabilityInfo || "Choose a time that often works for you."
        ].join(" ");
    }

    function saveChoices() {
        const choices = {
            interest: interestSelect.value,
            availability: availabilitySelect.value
        };

        try {
            localStorage.setItem(storageKey, JSON.stringify(choices));
        } catch (error) {
            storageStatus.textContent = "Your browser could not save these choices.";
        }
    }

    function restoreChoices() {
        try {
            const savedChoices = JSON.parse(localStorage.getItem(storageKey) || "{}");
            const savedInterestIsValid = Object.hasOwn(interestGuides, savedChoices.interest);
            const savedAvailabilityIsValid = Object.hasOwn(availabilityGuides, savedChoices.availability);

            if (savedInterestIsValid) interestSelect.value = savedChoices.interest;
            if (savedAvailabilityIsValid) availabilitySelect.value = savedChoices.availability;

            if (savedInterestIsValid || savedAvailabilityIsValid) {
                storageStatus.textContent = "Your last choices were restored from this browser.";
            }
        } catch (error) {
            storageStatus.textContent = "Saved choices could not be loaded in this browser.";
        }

        updateInterestGuide();
    }

    interestForm.addEventListener("submit", (event) => {
        event.preventDefault();
        formStatus.textContent = "";

        if (!validateForm()) {
            formStatus.textContent = "Please fix the fields marked below.";
            interestForm.querySelector('[aria-invalid="true"]').focus();
            return;
        }

        saveChoices();
        formStatus.textContent = "Your answers look good. This demo does not send them.";
    });

    fieldsToCheck.forEach((fieldName) => {
        const field = document.querySelector(`#${fieldName}`);
        field.addEventListener("blur", () => validateField(fieldName));
        field.addEventListener("input", () => {
            formStatus.textContent = "";
            if (field.getAttribute("aria-invalid") === "true") validateField(fieldName);
        });
        field.addEventListener("change", () => {
            formStatus.textContent = "";
            if (field.getAttribute("aria-invalid") === "true") validateField(fieldName);
        });
    });

    [interestSelect, availabilitySelect].forEach((field) => {
        field.addEventListener("change", () => {
            formStatus.textContent = "";
            updateInterestGuide();
            saveChoices();
        });
    });

    restoreChoices();
}
