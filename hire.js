document.addEventListener('DOMContentLoaded', () => {

    // ===============================
    // DOM ELEMENTS
    // ===============================
    const modalOverlay = document.getElementById('hireModalOverlay');
    const modal = document.getElementById('hireModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const cancelModalBtn = document.getElementById('cancelModalBtn');
    const submitBtn = document.getElementById('submitRequestBtn');

    const workerNameInput = document.getElementById('workerNameInput');
    const jobTitleInput = document.getElementById('jobTitleInput');
    const workTypeSolo = document.getElementById('workTypeSolo');
    const workTypeTeam = document.getElementById('workTypeTeam');
    const workersCountGroup = document.getElementById('workersCountGroup');
    const workersCountInput = document.getElementById('workersCountInput');
    const hoursInput = document.getElementById('hoursInput');
    const currencySelect = document.getElementById('currencySelect');
    const priceInput = document.getElementById('priceInput');
    const descriptionInput = document.getElementById('descriptionInput');
    const phoneInput = document.getElementById('phoneInput');
    const telegramInput = document.getElementById('telegramInput');

    let currentWorkerCard = null;

    // ===============================
    // GET WORKER NAME
    // ===============================
    function getWorkerNameFromCard(card) {
        if (!card) return "Worker";
        const nameElement = card.querySelector('.worker-name');
        return nameElement ? nameElement.textContent : "Worker";
    }

    // ===============================
    // OPEN MODAL
    // ===============================
    function openModal(workerCard) {
        currentWorkerCard = workerCard;
        const workerName = getWorkerNameFromCard(workerCard);

        workerNameInput.value = workerName;
        jobTitleInput.value = `Hire ${workerName}`;

        // reset
        hoursInput.value = '2';
        priceInput.value = '';
        descriptionInput.value = '';
        phoneInput.value = '';
        telegramInput.value = '';
        currencySelect.value = 'USD';

        workTypeSolo.classList.add('active-work-type');
        workTypeTeam.classList.remove('active-work-type');
        workersCountGroup.classList.remove('show');

        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // ===============================
    // CLOSE MODAL
    // ===============================
    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
        currentWorkerCard = null;
    }

    // ===============================
    // WORK TYPE TOGGLE
    // ===============================
    function toggleWorkType(isTeam) {
        workersCountGroup.classList.toggle('show', isTeam);
    }

    // ===============================
    // VALIDATION
    // ===============================
    function validateForm() {
        let isValid = true;

        function error(input) {
            input.style.borderColor = "red";
            isValid = false;
        }

        function clear(input) {
            input.style.borderColor = "";
        }

        if (!jobTitleInput.value.trim()) error(jobTitleInput); else clear(jobTitleInput);
        if (!hoursInput.value || hoursInput.value < 1) error(hoursInput); else clear(hoursInput);
        if (!priceInput.value || priceInput.value <= 0) error(priceInput); else clear(priceInput);
        if (!descriptionInput.value.trim()) error(descriptionInput); else clear(descriptionInput);

        if (!phoneInput.value && !telegramInput.value) {
            error(phoneInput);
            error(telegramInput);
        } else {
            clear(phoneInput);
            clear(telegramInput);
        }

        if (workTypeTeam.classList.contains('active-work-type')) {
            if (!workersCountInput.value || workersCountInput.value < 2) {
                error(workersCountInput);
            } else {
                clear(workersCountInput);
            }
        }

        return isValid;
    }

    // ===============================
    // BUILD MESSAGE
    // ===============================
    function buildMessage() {
        return `Hello ${workerNameInput.value},
Job: ${jobTitleInput.value}
Type: ${workTypeTeam.classList.contains('active-work-type') ? 'Team' : 'Solo'}
Hours: ${hoursInput.value}
Budget: ${priceInput.value} ${currencySelect.value}

${descriptionInput.value}`;
    }

    // ===============================
    // SUBMIT
    // ===============================
    function submitRequest() {

        if (!validateForm()) return;

        submitBtn.innerText = "Sending...";
        submitBtn.disabled = true;

        const message = buildMessage();

        const phone = phoneInput.value.trim();
        const telegram = telegramInput.value.trim();

        const smsLink = phone ? `sms:${phone}?body=${encodeURIComponent(message)}` : null;
        const telegramLink = telegram ? `https://t.me/${telegram.replace("@", "")}` : null;

        // 💾 SAVE
        const data = {
            worker: workerNameInput.value,
            job: jobTitleInput.value,
            hours: hoursInput.value,
            price: priceInput.value,
            date: new Date()
        };

        let all = JSON.parse(localStorage.getItem("gigflow_requests")) || [];
        all.push(data);
        localStorage.setItem("gigflow_requests", JSON.stringify(all));

        console.log("GigFlow Request:", data);

        // 🚀 OPEN CONTACT
        if (telegramLink) {
            window.open(telegramLink, "_blank");
        } else if (smsLink) {
            window.open(smsLink, "_blank");
        }

        alert("✅ Request sent!");

        submitBtn.innerText = "Send Request";
        submitBtn.disabled = false;

        closeModal();
    }

    // ===============================
    // EVENTS
    // ===============================
    function attachHireButtons() {
        document.querySelectorAll('.hire-btn').forEach(btn => {
            btn.onclick = (e) => {
                const card = e.target.closest('.worker-card');
                openModal(card);
            };
        });
    }

    workTypeSolo.onclick = () => {
        workTypeSolo.classList.add('active-work-type');
        workTypeTeam.classList.remove('active-work-type');
        toggleWorkType(false);
    };

    workTypeTeam.onclick = () => {
        workTypeTeam.classList.add('active-work-type');
        workTypeSolo.classList.remove('active-work-type');
        toggleWorkType(true);
    };

    closeModalBtn.onclick = closeModal;
    cancelModalBtn.onclick = closeModal;

    modalOverlay.onclick = (e) => {
        if (e.target === modalOverlay) closeModal();
    };

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
    });

    submitBtn.onclick = submitRequest;

    attachHireButtons();

    console.log("✅ GigFlow Hire System Ready");
});