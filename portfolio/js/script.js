const token = "8386595125:AAGGY9rFwbWoWQCzJCy6nTrjYRqOT9HNFh4";
const chat_id = "6174923700";
const url = `https://api.telegram.org/bot${token}/sendMessage`;
document.getElementById("regForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const ism = document.querySelector('input[name="ism"]').value;
    const familiya = document.querySelector('input[name="familiya"]').value;
    const email = document.querySelector('input[name="email"]').value;
    const malumot = document.querySelector('input[name="malumot"]').value;

    
    fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            chat_id: chat_id,
            text: message,
        }),
    })
        .then((res) => {
            alert("✅ Ma'lumot Telegramga yuborildi!");
            document.getElementById("regForm").reset();
        })
        .catch((err) => {
            alert("❌ Xatolik yuz berdi: " + err.message);
        });
});

const buttons = document.querySelectorAll(".filter-buttons button");
const items = document.querySelectorAll(".image-box");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        buttons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        items.forEach(item => {
            const category = item.getAttribute("data-category");
            if (category.includes(filter) || filter === "all") {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });
});
