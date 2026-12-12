    const faqs = [
      { q: "How do I create an account?", a: "Click Sign up on the homepage, enter your email and choose a password. You'll get a confirmation email within a minute." },
      { q: "Can I cancel my subscription anytime?", a: "Yes. Go to Settings → Billing and click Cancel. You keep access until the end of your current billing period." },
      { q: "Do you offer a free trial?", a: "Every new account gets a 14-day free trial with full access to Pro features. No credit card is required to start." },
      { q: "Is my data secure?", a: "We use TLS encryption in transit, AES-256 encryption at rest and regular third-party security audits." },
      { q: "Which payment methods do you accept?", a: "We accept all major credit and debit cards, UPI, net banking and PayPal for supported regions." },
      { q: "How can I reset my password?", a: "Click Forgot password on the login page. We'll email you a secure link that expires after 30 minutes." },
    ];

    const list = document.getElementById("list");
    const search = document.getElementById("search");
    const empty = document.getElementById("empty");

    function esc(s) { return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

    function highlight(text, q) {
      if (!q) return esc(text);
      const idx = text.toLowerCase().indexOf(q.toLowerCase());
      if (idx === -1) return esc(text);
      return esc(text.slice(0, idx)) + "<mark>" + esc(text.slice(idx, idx + q.length)) + "</mark>" + esc(text.slice(idx + q.length));
    }

    function render() {
      list.innerHTML = faqs.map((f, i) => `
        <div class="item" data-i="${i}" style="--d:${i * 0.07}s">
          <button class="q" aria-expanded="false">
            <span class="num">${String(i + 1).padStart(2, "0")}</span>
            <span class="label">${esc(f.q)}</span>
            <span class="arrow">▾</span>
          </button>
          <div class="a"><div><p>${esc(f.a)}</p></div></div>
        </div>`).join("");
    }

    list.addEventListener("click", e => {
      const btn = e.target.closest(".q");
      if (!btn) return;
      const item = btn.parentElement;
      const isOpen = item.classList.contains("open");
      // Close others (accordion behaviour)
      list.querySelectorAll(".item.open").forEach(x => {
        x.classList.remove("open");
        x.querySelector(".q").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });

    search.addEventListener("input", () => {
      const q = search.value.trim();
      let visible = 0;
      list.querySelectorAll(".item").forEach(item => {
        const f = faqs[item.dataset.i];
        const match = !q || (f.q + " " + f.a).toLowerCase().includes(q.toLowerCase());
        item.classList.toggle("hide", !match);
        if (match) visible++;
        item.querySelector(".label").innerHTML = highlight(f.q, q);
      });
      empty.classList.toggle("show", visible === 0);
    });

    render();
  
