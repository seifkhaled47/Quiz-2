export default class ContactUs {
    constructor(container) {
        this.container = container;
        // Regex validation rules
        this.regex = {
            nameInput: {
                value: /^[A-Za-z ]{3,}$/,   
                isValid: false
            },
            emailInput: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/,
                isValid: false
            },
            phoneInput: {
                value: /^01[0-2,5]\d{8}$/,   
                isValid: false
            },
            ageInput: {
                value: /^(1[89]|[2-9]\d|100)$/, 
                isValid: false
            },
            passwordInput: {
                value: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,  
                isValid: false
            },
            repasswordInput: {
                value: null,
                isValid: false
            }
        };
    }
    randerForm() {
        this.container.innerHTML = `
        <div class="contact min-vh-100 d-flex justify-content-center align-items-center">
    <div class="container w-75 text-center">
        <div class="row g-4">

            <div class="col-md-6">
                <input id="nameInput" type="text" class="form-control" placeholder="Enter Your Name">
                <div id="nameInputAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Special characters and numbers not allowed
                </div>
            </div>

            <div class="col-md-6">
                <input id="emailInput" type="email" class="form-control" placeholder="Enter Your Email">
                <div id="emailInputAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Email not valid
                </div>
            </div>

            <div class="col-md-6">
                <input id="phoneInput" type="text" class="form-control" placeholder="Enter Your Phone">
                <div id="phoneInputAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid Phone Number
                </div>
            </div>

            <div class="col-md-6">
                <input id="ageInput" type="number" class="form-control" placeholder="Enter Your Age">
                <div id="ageInputAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid age
                </div>
            </div>

            <div class="col-md-6">
                <input id="passwordInput" type="password" class="form-control" placeholder="Enter Your Password">
                <div id="passwordInputAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid password
                </div>
            </div>

            <div class="col-md-6">
                <input id="repasswordInput" type="password" class="form-control" placeholder="Repassword">
                <div id="repasswordInputAlert" class="alert alert-danger w-100 mt-2 d-none">
                    Passwords do not match
                </div>
            </div>

        </div>

        <button id="submitBtn" disabled class="btn btn-outline-danger px-2 mt-3">
            Submit
        </button>
    </div>
</div>

        `;
        this.attachEvents();
    }
    attachEvents() {
        const inputs = this.container.querySelectorAll("input");
        inputs.forEach(input => {
            input.addEventListener("input", () => this.inputsValidation(input));
        });
    }
    inputsValidation(element) {
        const rule = this.regex[element.id];
        if (element.id === "repasswordInput") {
            // Special case: check matching passwords
            const pass = this.container.querySelector("#passwordInput").value;
            const repass = element.value;
            if (pass !== "" && repass === pass) {
                this.setValid(element, true);
                this.regex.repasswordInput.isValid = true;
            } else {
                this.setValid(element, false);
                this.regex.repasswordInput.isValid = false;
            }
        } else {
            if (rule.value.test(element.value)) {
                this.setValid(element, true);
                rule.isValid = true;
            } else {
                this.setValid(element, false);
                rule.isValid = false;
            }
        }
        if (element.value === "") {
            element.classList.remove("is-valid", "is-invalid");
            document.getElementById(element.id + "Alert").classList.add("d-none");
        }

        this.toggleBtn();
    }
    setValid(element, state) {
        const alertBox = document.getElementById(element.id + "Alert");
        if (state) {
            element.classList.add("is-valid");
            element.classList.remove("is-invalid");
            alertBox.classList.add("d-none");
        } else {
            element.classList.add("is-invalid");
            element.classList.remove("is-valid");
            alertBox.classList.remove("d-none");
        }
    }
    toggleBtn() {
        const btn = this.container.querySelector("#submitBtn");
        const allValid = Object.values(this.regex).every(item => item.isValid === true);
        btn.disabled = !allValid;
    }
}
