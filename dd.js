
let balance = 500;
let transactions = [];
let receiver = "";
let transferAmount = 0;

const dialScreen = document.getElementById("dialScreen");
const menuScreen = document.getElementById("menuScreen");
const serviceScreen = document.getElementById("serviceScreen");
const serviceContent = document.getElementById("serviceContent");
const ussdCode = document.getElementById("ussdCode");
const choice = document.getElementById("choice");
const message = document.getElementById("message");

let step = "dial";

// SHOW MAIN MENU
function showMenu() {
    step = "menu";

    dialScreen.style.display = "none";
    serviceScreen.style.display = "none";
    menuScreen.style.display = "block";

    choice.value = "";
    choice.placeholder = "Enter option";
    message.innerHTML = "";
}

// OPEN NEW SERVICE PAGE
function showService(title, content) {
    step = "service";

    menuScreen.style.display = "none";
    dialScreen.style.display = "none";
    serviceScreen.style.display = "block";

    serviceContent.innerHTML = `
        <h3>${title}</h3>
        ${content}
    `;
}

// BACK TO MENU
document.getElementById("backToMenu").onclick = function() {
    showMenu();
};

// CALL BUTTON
document.getElementById("callBtn").onclick = function() {
    let code = ussdCode.value.trim();

    if (code === "*888#") {
        showMenu();
    } else if (code === "*222#") {
        showMenu();
        message.innerHTML = "Shilling demo service selected.";
    } else {
        alert("Invalid USSD code. Try *888#");
    }
};

// SHOW BALANCE
function showBalance() {
    showService("SHOW BALANCE", `
        <p>Your available balance</p>
        <h2>$${balance.toFixed(2)}</h2>
        <p>ZAAD Demo Account</p>
        <p>Account Status: Active</p>
    `);
}

// SEND MONEY
function sendMoney() {
    showService("SEND MONEY", `
        <p>Enter receiver mobile number:</p>
        <input type="tel" id="receiverInput" placeholder="Phone number">
        <button id="continueSend">CONTINUE</button>
    `);

    document.getElementById("continueSend").onclick = function() {
        receiver = document.getElementById("receiverInput").value.trim();

        if (receiver.length < 7) {
            alert("Enter a valid phone number.");
            return;
        }

        showService("SEND MONEY", `
            <p>Receiver: ${receiver}</p>
            <p>Enter amount to send:</p>
            <input type="number" id="sendAmount" placeholder="Amount">
            <button id="confirmAmount">CONTINUE</button>
        `);

        document.getElementById("confirmAmount").onclick = function() {
            transferAmount = Number(document.getElementById("sendAmount").value);

            if (!Number.isFinite(transferAmount) ||
                transferAmount <= 0 ||
                transferAmount > balance) {
                alert("Invalid amount or insufficient balance.");
                return;
            }

            showService("CONFIRM TRANSFER", `
                <p>Receiver: ${receiver}</p>
                <h2>$${transferAmount.toFixed(2)}</h2>
                <button id="finishSend">CONFIRM SEND</button>
            `);

            document.getElementById("finishSend").onclick = function() {
                balance -= transferAmount;

                transactions.push(
                    "Sent $" + transferAmount.toFixed(2) + " to " + receiver
                );

                showService("SUCCESS", `
                    <h2>Transaction Successful!</h2>
                    <p>You sent $${transferAmount.toFixed(2)}</p>
                    <p>New Balance: $${balance.toFixed(2)}</p>
                `);
            };
        };
    };
}

// WITHDRAW CASH
function withdrawCash() {
    showService("WITHDRAW CASH", `
        <p>Enter withdrawal amount:</p>
        <input type="number" id="withdrawAmount" placeholder="Amount">
        <button id="withdrawBtn">WITHDRAW</button>
    `);

    document.getElementById("withdrawBtn").onclick = function() {
        let amount = Number(document.getElementById("withdrawAmount").value);

        if (!Number.isFinite(amount) || amount <= 0 || amount > balance) {
            alert("Invalid amount or insufficient balance.");
            return;
        }

        balance -= amount;
        transactions.push("Withdraw $" + amount.toFixed(2));

        showService("WITHDRAW SUCCESS", `
            <h2>Successful!</h2>
            <p>Withdrawn: $${amount.toFixed(2)}</p>
            <p>New Balance: $${balance.toFixed(2)}</p>
        `);
    };
}

// PAY BILL
function payBill() {
    showService("PAY BILL", `
        <p>Enter bill amount:</p>
        <input type="number" id="billAmount" placeholder="Bill amount">
        <button id="payBillBtn">PAY BILL</button>
    `);

    document.getElementById("payBillBtn").onclick = function() {
        let amount = Number(document.getElementById("billAmount").value);

        if (!Number.isFinite(amount) || amount <= 0 || amount > balance) {
            alert("Invalid amount or insufficient balance.");
            return;
        }

        balance -= amount;
        transactions.push("Bill payment $" + amount.toFixed(2));

        showService("PAYMENT SUCCESS", `
            <h2>Payment Successful!</h2>
            <p>Paid: $${amount.toFixed(2)}</p>
            <p>New Balance: $${balance.toFixed(2)}</p>
        `);
    };
}

// TRANSACTION HISTORY
function showTransactions() {
    let history = transactions.length
        ? transactions.map(item => `<p>${item}</p>`).join("")
        : "<p>No transactions found.</p>";

    showService("TRANSACTION HISTORY", `
        ${history}
        <h3>Current Balance: $${balance.toFixed(2)}</h3>
    `);
}

// E-VOUCHER
function eVoucher() {
    showService("E-VOUCHER", `
        <p>Enter mobile number:</p>
        <input type="tel" id="voucherPhone" placeholder="Phone number">
        <p>Enter voucher amount:</p>
        <input type="number" id="voucherAmount" placeholder="Amount">
        <button id="voucherBtn">BUY VOUCHER</button>
    `);

    document.getElementById("voucherBtn").onclick = function() {
        let phone = document.getElementById("voucherPhone").value.trim();
        let amount = Number(document.getElementById("voucherAmount").value);

        if (phone.length < 7 || !Number.isFinite(amount) ||
            amount <= 0 || amount > balance) {
            alert("Check phone number and amount.");
            return;
        }

        balance -= amount;
        transactions.push("E-Voucher $" + amount.toFixed(2));

        showService("E-VOUCHER SUCCESS", `
            <h2>Successful!</h2>
            <p>Phone: ${phone}</p>
            <p>Voucher: $${amount.toFixed(2)}</p>
            <p>New Balance: $${balance.toFixed(2)}</p>
        `);
    };
}

// ACCOUNT MANAGEMENT
function accountManagement() {
    showService("ACCOUNT MANAGEMENT", `
        <h4>ZAAD DEMO ACCOUNT</h4>
        <p>Account: ZAAD Demo</p>
        <p>Status: Active</p>
        <p>Balance: $${balance.toFixed(2)}</p>
        <p>Account Type: Demo</p>
    `);
}

// DAHABSHIIL BANK
function dahabshiilBank() {
    showService("DAHABSHIIL BANK", `
        <h2>Dahabshiil Bank</h2>
        <p>Bank demo service selected.</p>
        <p>This service is for testing only.</p>
    `);
}

// TAAJ
function taajService() {
    showService("TAAJ", `
        <h2>TAAJ SERVICE</h2>
        <p>TAAJ demo service selected.</p>
        <p>This service is for testing only.</p>
    `);
}

// MENU SEND BUTTON
document.getElementById("send").onclick = function() {
    let option = choice.value.trim();

    if (step !== "menu") return;

    if (option === "1") {
        showBalance();
    }

    else if (option === "2") {
        sendMoney();
    }

    else if (option === "3") {
        withdrawCash();
    }

    else if (option === "4") {
        payBill();
    }

    else if (option === "5") {
        showTransactions();
    }

    else if (option === "6") {
        eVoucher();
    }

    else if (option === "7") {
        accountManagement();
    }

    else if (option === "8") {
        dahabshiilBank();
    }

    else if (option === "9") {
        taajService();
    }

    else if (option === "00") {
        menuScreen.style.display = "none";
        serviceScreen.style.display = "none";
        dialScreen.style.display = "block";
        step = "dial";
        ussdCode.value = "";
    }

    else {
        message.innerHTML = "Invalid option. Try again.";
    }

    choice.value = "";
};

// CANCEL BUTTON
document.getElementById("cancel").onclick = function() {
    if (step === "menu") {
        menuScreen.style.display = "none";
        dialScreen.style.display = "block";
        step = "dial";
        ussdCode.value = "";
        choice.value = "";
    }
};

// HIGHLIGHT SELECTED MENU
choice.addEventListener("input", function() {
    document.querySelectorAll("#menu p").forEach(function(item) {
        item.classList.remove("selected");
    });

    let selected = choice.value.trim();

    let options = document.querySelectorAll("#menu p");

    let index = selected === "00"
        ? 9
        : Number(selected) - 1;

    if (index >= 0 && index < options.length) {
        options[index].classList.add("selected");
    }
});
