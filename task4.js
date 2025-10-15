// نختار العنصر الذي سنعرض بداخله النتائج
let output = document.getElementById("output");

// نستخدم for loop لطباعة الأرقام من 1 إلى 20
for (let i = 1; i <= 20; i++) {
  let line = document.createElement("p"); // نعمل عنصر فقرة جديد

  if (i % 2 === 0) {
    line.textContent = i + " - Even";
    line.className = "even"; // لون أزرق للأرقام الزوجية
  } else {
    line.textContent = i + " - Odd";
    line.className = "odd"; // لون أخضر للأرقام الفردية
  }

  // نضيف العنصر إلى الصفحة
  output.appendChild(line);
}
