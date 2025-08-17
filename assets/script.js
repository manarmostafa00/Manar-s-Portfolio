// Typing effect for job title
const text = "Fullstack Developer";
let i = 0;
function typing() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 80);
  }
}
typing();

const textt = "LET’S BUILD YOUR DREAM PROJECT!";
let ii = 0;
let typingInterval;

function typingg() {
  if (ii < textt.length) {
    document.getElementById("typingg").innerHTML += textt.charAt(ii);
    ii++;
    setTimeout(typingg, 80);
  }
}

window.addEventListener("scroll", function() {
  const target = document.getElementById("typingg");
  const position = target.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  // لو العنصر دخل الشاشة
  if (position < windowHeight && position > 0) {
    if (!typingInterval) {
      // نفرغ النص ونبدأ من الأول
      document.getElementById("typingg").innerHTML = "";
      ii = 0;
      typingg();
      typingInterval = true;
    }
  } else {
    // لما نخرج من الشاشة نسمح نعيد التايبنج تاني
    typingInterval = false;
  }
});


// Scroll reveal
window.addEventListener("scroll", () => {
  const reveals = document.querySelectorAll(".reveal");
  const trigger = window.innerHeight * 0.8;
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) el.classList.add("active");
  });
});

const elements = document.querySelectorAll(".p1, .p2, .p3, .p4");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    } else {
      entry.target.classList.remove("show"); // 👈 علشان يتعاد تاني لو رجعتي
    }
  });
}, { threshold: 0.3 });

elements.forEach(el => observer.observe(el));


