// ----------------------------------------------
// Highlight.js + Copy Buttons + Auto Scroll
// ----------------------------------------------
window.onload = () => {
    hljs.highlightAll();
    setupCopyButtons();
    autoScrollChat();

    const inputBox = document.getElementById("user_input");
    inputBox.focus();
};

// Auto-scroll to bottom
function autoScrollChat() {
    const chatBox = document.getElementById("chat-box");
    chatBox.scrollTop = chatBox.scrollHeight;
}

// ----------------------------------------------
// Stable Copy Button for Code Blocks
// ----------------------------------------------
function setupCopyButtons() {
    document.querySelectorAll("pre code").forEach(codeBlock => {
        const pre = codeBlock.parentElement;

        const btn = document.createElement("button");
        btn.className = "copy-btn";
        btn.innerText = "Copy";

        btn.onclick = () => {
            navigator.clipboard.writeText(codeBlock.innerText);
            btn.innerText = "Copied!";
            btn.classList.add("copied");

            setTimeout(() => {
                btn.innerText = "Copy";
                btn.classList.remove("copied");
            }, 1200);
        };

        pre.style.position = "relative";
        pre.appendChild(btn);
    });
}

// ----------------------------------------------
// Editing Messages
// ----------------------------------------------
function startEdit(index) {
    const msgBox = document.getElementById("msg-" + index);
    const original = msgBox.querySelector(".msg-text").innerText;

    msgBox.innerHTML = `
        <textarea class="edit-area" id="edit-${index}">${original}</textarea>

        <div class="edit-actions">
            <button class="save-btn" onclick="saveEdit(${index})">Save</button>
            <button class="cancel-btn" onclick="cancelEdit(${index}, \`${escapeBackticks(original)}\`)">Cancel</button>
        </div>
    `;
}

function escapeBackticks(text) {
    return text.replace(/`/g, "\\`");
}

function cancelEdit(index, originalText) {
    const msgBox = document.getElementById("msg-" + index);

    msgBox.innerHTML = `
        <div class="msg-text">${originalText}</div>
        <button class="edit-btn" onclick="startEdit(${index})">✏️ Edit</button>
    `;
}

function saveEdit(index) {
    const newText = document.getElementById(`edit-${index}`).value.trim();
    if (!newText) return;

    document.getElementById("user_input").value = newText;
    document.getElementById("edit_mode").value = 1;
    document.getElementById("edit_index").value = index;

    document.getElementById("chat-form").submit();
}

// ----------------------------------------------
// Auto-Focus Cursor After Sending Message
// ----------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    const inputBox = document.getElementById("user_input");
    const form = document.getElementById("chat-form");

    form.addEventListener("submit", () => {
        setTimeout(() => {
            inputBox.focus();
            inputBox.selectionStart = inputBox.value.length;
            inputBox.selectionEnd = inputBox.value.length;
        }, 100);
    });
});
