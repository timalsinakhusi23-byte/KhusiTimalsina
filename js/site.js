// Shared navigation and footer keep all pages consistent.
const header = document.getElementById("site-header");
const footer = document.getElementById("site-footer");
const navMarkup = `<header class="site-nav"><nav class="navbar navbar-expand-lg container">
<a class="navbar-brand brand" href="index.html"><span class="brand-mark">K.</span><span>KHUSI TIMALSINA<small>DEVELOPER PORTFOLIO</small></span></a>
<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
<div class="collapse navbar-collapse" id="mainNav"><ul class="navbar-nav ms-auto align-items-lg-center">
<li class="nav-item"><a class="nav-link" href="index.html">Home</a></li><li class="nav-item"><a class="nav-link" href="full-stack.html">Full Stack</a></li><li class="nav-item"><a class="nav-link" href="html.html">HTML</a></li><li class="nav-item"><a class="nav-link" href="css.html">CSS</a></li><li class="nav-item"><a class="nav-link" href="bootstrap.html">Bootstrap</a></li><li class="nav-item"><a class="nav-link" href="javascript.html">JavaScript</a></li>
</ul></div></nav></header>`;
const footerMarkup = `<footer class="site-footer"><div class="container footer-inner"><a class="brand footer-brand" href="index.html"><span class="brand-mark">K.</span><span>KHUSI TIMALSINA<small>JUNIOR FULL STACK DEVELOPER</small></span></a><p>Designed with curiosity. Built with code.</p><span class="copyright">© 2026 Khusi Timalsina. All Rights Reserved.</span></div></footer>`;
if (header) header.innerHTML = navMarkup;
if (footer) footer.innerHTML = footerMarkup;
const currentPage = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-link").forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});