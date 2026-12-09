// حساب السعر والتحقق من النماذج باستخدام JavaScript وDOM فقط.
function showMessage(element, message, isError) {
    element.textContent = message;
    element.className = isError ? "form-result error" : "form-result success";
}

var orderForm = document.getElementById("order-form");

if (orderForm) {
    var meal = document.getElementById("meal");
    var quantity = document.getElementById("quantity");
    var total = document.getElementById("order-total");
    var result = document.getElementById("order-result");
    var delivery = document.getElementById("delivery");
    var pickup = document.getElementById("pickup");
    var address = document.getElementById("address");

    function updateTotal() {
        var option = meal.options[meal.selectedIndex];
        var price = Number(option.getAttribute("data-price")) || 0;
        var amount = price * Number(quantity.value);
        total.textContent = "الإجمالي: " + amount + " ج.م";
        return amount;
    }

    function updateAddress() {
        address.required = delivery.checked;
    }

    meal.addEventListener("change", updateTotal);
    quantity.addEventListener("change", updateTotal);
    delivery.addEventListener("change", updateAddress);
    pickup.addEventListener("change", updateAddress);
    updateTotal();
    updateAddress();

    orderForm.addEventListener("submit", function(event) {
        event.preventDefault();
        updateAddress();
        if (!orderForm.checkValidity()) {
            showMessage(result, "اكتب البيانات المطلوبة بشكل صحيح.", true);
            orderForm.reportValidity();
            return;
        }
        var phone = document.getElementById("phone").value.trim();
        if (!/^01[0125][0-9]{8}$/.test(phone)) {
            showMessage(result, "رقم الموبايل المصري لازم يكون 11 رقم ويبدأ بـ 010 أو 011 أو 012 أو 015.", true);
            return;
        }
        if (delivery.checked && address.value.trim() === "") {
            showMessage(result, "اكتب عنوان التوصيل.", true);
            return;
        }
        showMessage(result, "تم التحقق من الطلب التجريبي: " + meal.value + " × " + quantity.value + " — الإجمالي " + updateTotal() + " ج.م. لم يتم إرسال طلب حقيقي.", false);
    });
}

var contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
        var contactResult = document.getElementById("contact-result");
        if (!contactForm.checkValidity() || document.getElementById("message").value.trim() === "") {
            showMessage(contactResult, "اكتب الاسم والبريد الإلكتروني والرسالة.", true);
            contactForm.reportValidity();
            return;
        }
        showMessage(contactResult, "تم التحقق من الرسالة التجريبية. لم يتم إرسالها لأي خادم.", false);
    });
}

var accountForm = document.getElementById("account-form");
if (accountForm) {
    accountForm.addEventListener("submit", function(event) {
        event.preventDefault();
        var accountResult = document.getElementById("account-result");
        var password = document.getElementById("account-password");
        if (!accountForm.checkValidity() || password.value.length < 6) {
            showMessage(accountResult, "راجع البيانات المطلوبة واستخدم كلمة مرور تجريبية من 6 حروف على الأقل.", true);
            accountForm.reportValidity();
            return;
        }
        password.value = "";
        showMessage(accountResult, "تم التحقق من الحساب التجريبي. لم يتم حفظ أو إرسال أي بيانات.", false);
    });
}
