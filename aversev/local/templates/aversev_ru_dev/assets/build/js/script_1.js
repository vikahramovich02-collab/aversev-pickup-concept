document.addEventListener('DOMContentLoaded', function () {
    const selectors = {
        openButtons: '[data-open="contact_popup"]',
        popupBg: '.popup__bg',
        popup: '.contacts-form__popup',
        closeButtons: '.popup__close',
        form: '.contacts-form__popup form',
        phoneInput: 'input[name="phone"]',
        emailInput: 'input[name="email"]',
        nameInput: 'input[name="name"]',
        messageInput: 'textarea[name="message"]',
        successCloseBtn: '.popup--success .popup__close',
        successPopup: '.popup--success'
    };

    const elements = {
        openButtons: document.querySelectorAll(selectors.openButtons),
        popupBg: document.querySelector(selectors.popupBg),
        popup: document.querySelector(selectors.popup),
        closeButtons: document.querySelectorAll(selectors.closeButtons),
        form: document.querySelector(selectors.form),
        successCloseBtn: document.querySelector(selectors.successCloseBtn),
        successPopup: document.querySelector(selectors.successPopup)
    };

    const inputs = {
        phone: elements.form?.querySelector(selectors.phoneInput) || null,
        email: elements.form?.querySelector(selectors.emailInput) || null,
        name: elements.form?.querySelector(selectors.nameInput) || null,
        message: elements.form?.querySelector(selectors.messageInput) || null
    };

    function lockBody() {
        document.body.classList.add('locked');
    }

    function unlockBody() {
        document.body.classList.remove('locked');
    }

    function showPopup(popup) {
        elements.popupBg.removeAttribute('hidden');
        popup.style.display = 'block';
        lockBody();
    }

    function hidePopup(popup) {
        popup.style.display = 'none';
        elements.popupBg.setAttribute('hidden', '');
        unlockBody();
    }

    function showError(input, message) {
        input.style.borderColor = 'red';
        const parentRow = input.closest('.base-form__row');
        if (!parentRow.querySelector('.form-error')) {
            const error = document.createElement('div');
            error.textContent = message;
            error.classList.add('form-error');
            Object.assign(error.style, {
                color: 'red',
                fontSize: '12px',
                marginTop: '4px'
            });
            parentRow.appendChild(error);
        }
    }

    function clearError(input) {
        input.style.borderColor = '';
        const parentRow = input.closest('.base-form__row');
        const error = parentRow.querySelector('.form-error');
        if (error) error.remove();
    }

    function showErrorRecaptcha(input, message) {
        input.style.border = '2px solid red';
        input.style.width = '306px';
        input.style.height = '80px';
        const parentRow = input.closest('.base-form__row');
        if (!parentRow.querySelector('.form-error')) {
            const error = document.createElement('div');
            error.textContent = message;
            error.classList.add('form-error');
            Object.assign(error.style, {
                color: 'red',
                fontSize: '12px',
                marginTop: '4px'
            });
            parentRow.appendChild(error);
        }
    }

    function clearErrorRecaptcha(input) {
        input.style.border = '';
        input.style.width = '304px';
        input.style.height = '78px';
        const parentRow = input.closest('.base-form__row');
        const error = parentRow.querySelector('.form-error');
        if (error) error.remove();
    }

    function validatePhone(value) {
        return value === '' || /^\d+$/.test(value) && value.length == 12;
    }

    function validateField(value) {
        return value !== '';
    }

    function validateEmail(value) {
        return value !== '' && /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value);
    }

    function attachOpenPopupHandlers() {
        elements.openButtons.forEach(btn => {
            btn.addEventListener('click', e => {
                e.preventDefault();
                showPopup(elements.popup);
            });
        });
    }

    function attachClosePopupHandlers() {
        elements.closeButtons.forEach(btn => {
            btn.addEventListener('click', e => {
                e.preventDefault();
                if (!document.querySelector('.popup.opened')) {
                    hidePopup(elements.popup);
                }
            });
        });
    }

    function attachSuccessPopupCloseHandler() {
        if (elements.successCloseBtn && elements.successPopup) {
            elements.successCloseBtn.addEventListener('click', e => {
                e.preventDefault();
                hidePopup(elements.successPopup);
            });
        }
    }

    function resetFormFields(formElement) {
        if (!formElement) return;

        formElement.reset();

        const inputs = formElement.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.style.borderColor = '';
            const parentRow = input.closest('.base-form__row');
            const error = parentRow?.querySelector('.form-error');
            if (error) error.remove();
        });
    }

    function setInputMask() {
        if (selectors.phoneInput) {
            Inputmask({
                mask: "+375 (99) 999-99-99",
                placeholder: "_",
                showMaskOnHover: false
            }).mask(selectors.phoneInput);
        }
    }

    function handleSubmit() {
        elements.form?.addEventListener('submit', e => {
            e.preventDefault();

            let phoneValue = inputs.phone?.value.trim() || '';
            const emailValue = inputs.email?.value.trim() || '';
            const nameValue = inputs.name?.value.trim() || '';
            const messageValue = inputs.message?.value.trim() || '';
            const recaptchaInput = document.getElementById('g-recaptcha-response');
            const recaptchaValue = recaptchaInput?.value || '';
            let wrapperRecaptcha = null;

            if (recaptchaInput) {
                wrapperRecaptcha = recaptchaInput.parentElement;
            }


            let isValid = true;

            if (!validateField(nameValue)) {
                showError(inputs.name, 'Имя обязательно для заполнения');
                isValid = false;
            } else {
                clearError(inputs.name);
            }

            phoneValue = phoneValue.replace(/\D/g, '');

           /*  if (!validatePhone(phoneValue)) {
                showError(inputs.phone, 'Некорректный формат номера телефона');
                isValid = false;
            } else {
                clearError(inputs.phone);
            } */

            if (!validateEmail(emailValue)) {
                showError(inputs.email, 'Некорректный формат email');
                isValid = false;
            } else {
                clearError(inputs.email);
            }

            if (!validateField(messageValue)) {
                showError(inputs.message, 'Обращение обязательно для заполнения');
                isValid = false;
            } else {
                clearError(inputs.message);
            }

            if (!validateField(recaptchaValue)) {
                showErrorRecaptcha(wrapperRecaptcha, 'Капча не пройдена');
                isValid = false;
            } else {
                clearErrorRecaptcha(wrapperRecaptcha);
            }

            if (!isValid) return;

            const formData = new FormData(elements.form);
            let dataObject = Object.fromEntries(formData.entries());
            
            dataObject['phone'] = phoneValue;

            BX.ajax.runComponentAction('nineseven:form.feedback', 'processFeedbackForm', {
                mode: 'class',
                data: { formData: dataObject }
            }).then(response => {
                if (response.data?.status === 'success') {
                    hidePopup(elements.popup);
                    resetFormFields(elements.form);
                    showPopup(elements.successPopup);
                }
            }).catch(error => {
                console.error('Ошибка AJAX-запроса:', error);
            });
        });
    }

    attachOpenPopupHandlers();
    attachClosePopupHandlers();
    attachSuccessPopupCloseHandler();
    handleSubmit();
    setInputMask();
});
