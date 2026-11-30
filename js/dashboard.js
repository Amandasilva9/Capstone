// dashboard.js - fills the dashboard with the user's real scan history from /history
const username = localStorage.getItem("username") || "";
const historyEl = document.getElementById("history");
const trendEl = document.getElementById("trend");
const planEl = document.getElementById("plan");

async function loadHistory() {
    try {
        const res = await fetch("http://localhost:8000/history?username=" + encodeURIComponent(username));
        const data = await res.json();
        const displayName = localStorage.getItem("name") || username;

        if (data.count === 0) {
            historyEl.innerHTML = `<p class="muted">Hi ${displayName} - no scans yet. Do your first scan to see history here.</p>`;
            return;
        }

        // one line per scan: date + restricted or clear
        historyEl.innerHTML = data.scans.map(s => `
            <p>${new Date(s.capturedAt).toLocaleString()} —
            ${s.restricted ? "⚠️ limitations found" : "✓ all clear"}</p>
        `).join("");

        // newest scan's plan fills the plan card
        const latest = data.scans[0].report;
        planEl.innerHTML = latest.plan && latest.plan.length
            ? "<ul>" + latest.plan.map(p => `<li><strong>${p.name}</strong> — ${p.dose}</li>`).join("") + "</ul>"
            : `<p class="muted">No plan yet.</p>`;

        // Shows how many scans have been recorded (This is where in the future we could add a trend chart) 
        trendEl.innerHTML = `<p class="muted">${data.count} scan${data.count > 1 ? "s" : ""} recorded — trends coming soon.</p>`;
    } catch {
        historyEl.innerHTML = `<p class="muted">Can't reach the server — is the backend running?</p>`;
    }
}

// loads history as soon as page opens
loadHistory();

// ---------- chat: same assistant as the results page ----------
// CSS for the chat button and the window (ex. transition, size, opacity, etc) 
const CHAT_CSS = `
.chat-launcher {
    position: fixed; right: 24px; bottom: 24px; z-index: 70;
    display: inline-flex; align-items: center; height: 56px; padding: 0 16px;
    border: 0; border-radius: 999px; background: var(--accent); color: #fff;
    font: inherit; font-weight: 600; cursor: pointer;
    box-shadow: 0 10px 28px rgba(238, 108, 77, 0.35);
    transition: background 0.15s, box-shadow 0.15s;
}
.chat-launcher:hover, .chat-launcher:focus-visible { background: var(--accent-dark); }
.chat-launcher .icon { width: 24px; height: 24px; }
.chat-launcher .label {
    max-width: 0; overflow: hidden; white-space: nowrap; opacity: 0;
    transition: max-width 0.25s ease, opacity 0.2s ease, margin 0.25s ease;
}
.chat-launcher:hover .label, .chat-launcher:focus-visible .label {
    max-width: 220px; opacity: 1; margin-left: 10px;
}
.chat-panel { opacity: 0; transform: translateY(16px) scale(0.98); transform-origin: bottom right;
    transition: opacity 0.2s ease, transform 0.2s ease; }
.chat-panel.open { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) {
    .chat-panel, .chat-launcher .label { transition: none; }
}`;

// adds the speech bubble for the chat button
const ICON_CHAT = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>`;

// Builds the chat window and button
function setupChat() {
    const style = document.createElement("style");
    style.textContent = CHAT_CSS;
    document.head.append(style);

    // places the chat button in the bottom right corner 
    const launcher = document.createElement("button");
    launcher.className = "chat-launcher";
    launcher.type = "button";
    launcher.setAttribute("aria-label", "Ask about my results");
    launcher.innerHTML = `<span class="icon">${ICON_CHAT}</span><span class="label">Ask about my results</span>`;

    // chat window stays hidden until the chat button is clicked.
    const panel = document.createElement("div");
    panel.className = "chat-panel";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Results assistant");
    panel.innerHTML = `
        <div class="chat-head">
            <strong>Results assistant</strong>
            <button class="chat-close" type="button" aria-label="Close chat">&times;</button>
        </div>
        <div class="chat-messages" id="chatMessages"></div>
        <p class="chat-note">Answers are general information, not medical advice.</p>
        <form class="chat-form" id="chatForm">
            <input class="chat-input" id="chatInput" placeholder="Ask a question..." autocomplete="off" required>
            <button class="btn btn-sm" type="submit">Send</button>
        </form>`;
    document.body.append(launcher, panel);

    // grabs from necessary parts of the chat window
    const messages = panel.querySelector("#chatMessages");
    const form = panel.querySelector("#chatForm");
    const input = panel.querySelector("#chatInput");
    
// adds one message bubble to the chat to display whether the text is from the user or the bot.
    const addMsg = (text, cls) => {
        const div = document.createElement("div");
        div.className = `msg ${cls}`;
        div.textContent = text;
        messages.append(div);
        messages.scrollTop = messages.scrollHeight;
        return div;
    };
// welcome message from the chat
    addMsg("Hi! Ask me about your latest scan - why a stretch was recommended, how to do it, or how to track progress.", "bot");
// opens the chat window and closes the button and adds a cursor to the text box
    const openChat = () => {
        panel.hidden = false;
        launcher.hidden = true;
        requestAnimationFrame(() => panel.classList.add("open"));
        input.focus();
    };
    // Closes the window out and returns to the button for the user to use again later
    const closeChat = () => {
        panel.classList.remove("open");
        setTimeout(() => { panel.hidden = true; launcher.hidden = false; launcher.focus(); }, 200);
    };
    //open/close chat with either the button itself, the X, or the escape key. 
    launcher.addEventListener("click", openChat);
    panel.querySelector(".chat-close").addEventListener("click", closeChat);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) closeChat(); });

    // sends questions to backend / chat endpoint and then shows the answer
    async function ask(question) {
        addMsg(question, "user");
        const pending = addMsg("Thinking...", "bot pending");
        try {
            //makes sure to answer questions based on the users most recet scan
            const res = await fetch("http://localhost:8000/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ question, username: localStorage.getItem("username") }),
            });
            if (!res.ok) throw new Error(`Server responded ${res.status}`);
            const data = await res.json();
            pending.remove();
            if (data.error) {
                // error message from server
                addMsg(data.error, "bot error");
            } else {
                // when answers are displayed, the accurate source is as well (if any) 
                let text = data.answer;
                if (data.sources?.length) {
                    text += "\n\nSources:\n" + data.sources.map((s) => `${s.id}: ${s.citation}`).join("\n");
                }
                addMsg(text, "bot");
            }
        } catch (err) {
            // in case of network problem or the server being down
            console.error(err);
            pending.remove();
            addMsg("Can't reach the assistant right now. Is the backend running?", "bot error");
        }
    }
// When users hit send: ignore empty inputs, clear the box, and ask questions
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const question = input.value.trim();
        if (!question) return;
        input.value = "";
        ask(question);
    });
}

setupChat();
