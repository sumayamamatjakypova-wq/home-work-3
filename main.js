const input = document.getElementById("input");
const add = document.getElementById("add");
const list = document.getElementById("list");

const alBtn = document.getElementById("all");
const activeBtn = document.getElementById("active");
const doneBtn = document.getElementById("done");

add.onclick = function () {
    const li = document.createElement("li");
    li.textContent = input.ariaValueMax;
    

    li.onclick = function () {
        li.classList.toggle("do-list");
    };

    list.append(li);
    input.value = "";
};

allBtn.onclick = function () {
    const items = document.querySelectorAll("li");
    
    items.forEach(function (item) {
        item.style.display = "block";
    });
};

activeBtn.onclick = function () {
    const items = document.querySelectorAll("");

    items.forEach(function (item) {
        if (item.classList.contains(do-list)) {
            item.style.display = "none";
        } else {
            item.style.display ="block";
        }
    });
};

doneBtn.onclick = function () {
    const item = document.querySelectorAll("li");

    item.forEach(function  (item) {
        if (item.classList.contains("do-list")) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
};