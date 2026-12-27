
(function () {
    const api_Url = "http://localhost:3000/api/chat";

    // Get owner ID from script tag
    const scriptTag = document.currentScript;
    const ownerId = scriptTag?.getAttribute("data-owner-id");

    if (!ownerId) {
        console.error("Owner ID not found!");
        return;
    }

    // 1. Chat Button
    const button = document.createElement("button");
    button.innerHTML = "🗨️";
    button.type = "button";

    Object.assign(button.style, {
        position: "fixed",
        bottom: "24px",
        right: "24px",
        width: "56px",
        height: "56px",
        borderRadius: "50%",
        background: "#000",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        fontSize: "22px",
        border: "none",
        boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
        zIndex: "999999",
    });

    document.body.appendChild(button);

    // 2. Chat Popup
    const box = document.createElement("div");

    Object.assign(box.style, {
        position: "fixed",
        bottom: "90px",
        right: "24px",
        width: "340px",
        maxWidth: "calc(100vw - 32px)",
        height: "420px",
        maxHeight: "calc(100vh - 120px)",
        borderRadius: "14px",
        background: "#fff",
        display: "none",
        flexDirection: "column",
        overflow: "hidden",
        boxShadow: "0 25px 60px rgba(0,0,0,0.25)",
        zIndex: "999999",
        fontFamily: "Inter, system-ui, sans-serif",
    });

    box.innerHTML = `
        <!-- Header -->
        <div style="
            background:#000;
            color:#fff;
            padding:14px;
            font-size:14px;
            display:flex;
            justify-content:space-between;
            align-items:center;
        ">
            <span>Customer Support</span>

            <button id="chat-close" style="
                background:transparent;
                border:none;
                color:#fff;
                cursor:pointer;
                font-size:18px;
            ">×</button>
        </div>

        <!-- Messages -->
        <div id="chat-messages" style="
            flex:1;
            padding:12px;
            overflow-y:auto;
            background:#f9fafb;
            display:flex;
            flex-direction:column;
        "></div>

        <!-- Input Area -->
        <div style="
            display:flex;
            border-top:1px solid #e5e7eb;
            padding:10px;
            gap:8px;
            background:#fff;
        ">
            <input
                id="chat-input"
                type="text"
                placeholder="Type a message..."
                style="
                    flex:1;
                    min-width:0;
                    padding:9px 10px;
                    border:1px solid #d1d5db;
                    border-radius:8px;
                    font-size:13px;
                    outline:none;
                "
            />

            <button id="chat-send" style="
                padding:9px 14px;
                border:none;
                background:#000;
                color:#fff;
                border-radius:8px;
                font-size:13px;
                cursor:pointer;
            ">Send</button>
        </div>
    `;

    document.body.appendChild(box);

    // 3. Get Elements
    const closeBtn = box.querySelector("#chat-close");
    const input = box.querySelector("#chat-input");
    const sendBtn = box.querySelector("#chat-send");
    const messageArea = box.querySelector("#chat-messages");

    // 4. Open / Close Popup
    button.onclick = () => {
        const isClosed = box.style.display === "none";

        box.style.display = isClosed ? "flex" : "none";

        if (isClosed) {
            input.focus();
        }
    };

    closeBtn.onclick = () => {
        box.style.display = "none";
    };

    // 5. Add Message Bubble
    function addMessage(text, from) {
        const bubble = document.createElement("div");

        bubble.textContent = text;

        Object.assign(bubble.style, {
            maxWidth: "78%",
            width: "fit-content",
            padding: "9px 12px",
            borderRadius: "14px",
            fontSize: "13px",
            lineHeight: "1.5",
            marginBottom: "8px",
            wordBreak: "break-word",

            alignSelf:
                from === "user" ? "flex-end" : "flex-start",

            background:
                from === "user" ? "#000" : "#e5e7eb",

            color:
                from === "user" ? "#fff" : "#111",

            borderTopRightRadius:
                from === "user" ? "4px" : "14px",

            borderTopLeftRadius:
                from === "user" ? "14px" : "4px",
        });

        messageArea.appendChild(bubble);

        messageArea.scrollTop = messageArea.scrollHeight;
    }

    // 6. Send Message to API
    async function sendMessage() {
        const text = input.value.trim();

        if (!text) return;

        // Show user message
        addMessage(text, "user");

        input.value = "";

        sendBtn.disabled = true;
        sendBtn.textContent = "...";

        // Typing indicator
        const typing = document.createElement("div");

        typing.textContent = "Typing...";

        Object.assign(typing.style, {
            fontSize: "12px",
            color: "#6b7280",
            marginBottom: "8px",
            alignSelf: "flex-start",
        });

        messageArea.appendChild(typing);

        messageArea.scrollTop = messageArea.scrollHeight;

        try {
            const response = await fetch(api_Url, {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                },

                body: JSON.stringify({
                    ownerId: ownerId,
                    message: text
                })
            });

            const data = await response.json();

            typing.remove();

            if (!response.ok) {
                throw new Error(
                    data.message || "Something went wrong"
                );
            }

            const aiReply =
                data.reply ||
                data.output_text ||
                "Sorry, I couldn't generate a response.";

            addMessage(aiReply, "ai");

        } catch (error) {
            console.error("Chat API Error:", error);

            typing.remove();

            addMessage(
                error.message || "Something went wrong. Please try again.",
                "ai"
            );

        } finally {
            sendBtn.disabled = false;
            sendBtn.textContent = "Send";
            input.focus();
        }
    }

    // 7. Send Button Click
    sendBtn.onclick = sendMessage;

    // 8. Enter Key Support
    input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            sendMessage();
        }
    });

})();
