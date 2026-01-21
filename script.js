const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav-toggle");
const yearEl = document.getElementById("year");

if (yearEl) yearEl.textContent = new Date().getFullYear();

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-links a").forEach(a => {
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 纯前端：生成 mailto 邮件草稿
window.handleContactSubmit = function (e) {
  e.preventDefault();
  const form = e.target;

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  const subject = encodeURIComponent(`【联系/合作】来自 ${name} 的留言`);
  const body = encodeURIComponent(
`你好，熊沁语：

我是 ${name}（${email}）。
想和你沟通以下内容：
${message}

谢谢！
${name}`
  );

  window.location.href = `mailto:xiongqinyu123@126.com?subject=${subject}&body=${body}`;
  return false;
};
