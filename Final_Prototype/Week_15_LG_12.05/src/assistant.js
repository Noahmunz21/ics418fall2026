/* Ask UHMC: a voice and text assistant that answers from the kiosk's own content.
   It reuses the kiosk search (window.KioskSearch), so answers always match what the kiosk shows.
   It does not use a generative AI service: nothing is sent anywhere except the visitor's voice,
   which the browser's own speech service turns into text when the microphone is used. */
(function () {
  "use strict";

  /* Example questions shown as one-tap chips. */
  var SUGGESTIONS = ["Where is room 207?", "Tell me about Accounting", "Where are the restrooms?", "When is the next deadline?"];
  var GREETING = "Aloha! Ask me about a room, a program, restrooms, the calendar, or jobs. Tap the microphone to talk, or type your question.";
  var FALLBACK = "Sorry, I don't know that one yet. Try asking about a room number, a program like Accounting, restrooms, the calendar, or jobs.";

  /* Small talk the assistant answers directly, before searching. */
  var SMALL_TALK = [
    { pattern: /^(hi|hello|hey|aloha|good (morning|afternoon|evening))\b/, reply: "Aloha! What can I help you find today?" },
    { pattern: /(what can you do|how do (i|you) use|help me|what do you do)/, reply: GREETING },
    { pattern: /^(thanks|thank you|mahalo)/, reply: "You're welcome! Mahalo for visiting UH Maui College." }
  ];

  var SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  var canSpeak = "speechSynthesis" in window;
  var recognition = null;
  var listening = false;
  var voiceOn = true;
  var el = {};

  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) { node.className = className; }
    /* textContent keeps every answer as plain text, so nothing typed or heard can run as code. */
    if (text) { node.textContent = text; }
    return node;
  }

  function icon(paths) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + paths + "</svg>";
  }
  var MIC = icon('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>');

  /* Read an answer aloud with the device's built-in voice, which works offline. */
  function speak(text) {
    if (!canSpeak || !voiceOn) { return; }
    window.speechSynthesis.cancel();
    var utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
  }

  function scrollToEnd() { el.log.scrollTop = el.log.scrollHeight; }

  /* Add one chat bubble; an assistant bubble can carry action buttons. */
  function addMessage(who, text, actions) {
    var bubble = make("div", "assistant-msg assistant-msg-" + who);
    bubble.appendChild(make("p", "", text));
    (actions || []).forEach(function (entry) {
      var button = make("button", "assistant-action", entry.label);
      button.type = "button";
      button.addEventListener("click", function () {
        close();
        window.KioskSearch.run(entry.action);
      });
      bubble.appendChild(button);
    });
    el.log.appendChild(bubble);
    scrollToEnd();
  }

  function findProgram(id) {
    var found = null;
    (window.KioskProgramContent || []).forEach(function (group) {
      (group.programs || []).forEach(function (program) { if (program.id === id) { found = program; } });
    });
    return found;
  }

  /* Conversational words people say out loud but the kiosk search doesn't need. */
  var FILLER = ["tell", "about", "please", "could", "would", "you", "know", "info", "information", "more",
    "learn", "when", "which", "who", "there", "any", "some", "next", "upcoming", "with", "and", "or", "your",
    "this", "that", "it", "does", "did", "will", "be", "was", "has", "have", "located", "nearest", "closest", "uhmc"];
  /* Spoken words that mean the same thing as a kiosk search term. */
  var SYNONYMS = { bathroom: "restroom", bathrooms: "restrooms", toilet: "restroom", lift: "elevator",
    deadline: "deadlines", job: "jobs", hiring: "jobs", event: "events", major: "program", majors: "programs", degrees: "degree" };

  function cleanQuestion(text) {
    return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(function (word) {
      return word && FILLER.indexOf(word) === -1;
    }).map(function (word) { return SYNONYMS[word] || word; });
  }

  /* A program counts only when the visitor named it, not when a word happens to appear in its description. */
  function namesProgram(item, words) {
    if (item.type !== "Program") { return true; }
    var labelWords = item.label.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/);
    return words.some(function (word) {
      return word.length >= 3 && labelWords.some(function (label) { return label.indexOf(word) === 0; });
    });
  }

  /* Search with every keyword first; if that finds nothing, try the longest keywords one at a time. */
  function search(question) {
    if (!window.KioskSearch) { return []; }
    var words = cleanQuestion(question);
    if (!words.length) { return []; }
    var matches = window.KioskSearch.find(words.join(" ")).filter(function (item) { return namesProgram(item, words); });
    if (matches.length) { return matches; }
    var byLength = words.slice().sort(function (a, b) { return b.length - a.length; });
    for (var i = 0; i < byLength.length; i += 1) {
      if (byLength[i].length < 3) { continue; }
      var word = byLength[i];
      /* Keep only results whose own keywords start with this word, so a stray word can't give a wrong answer. */
      matches = window.KioskSearch.find(word).filter(function (item) {
        return namesProgram(item, [word]) && (item.words || []).some(function (candidate) { return candidate.indexOf(word) === 0; });
      });
      if (matches.length) { return matches; }
    }
    return [];
  }

  /* Turn the best search match into a short, friendly answer with a button to go there. */
  function answer(question) {
    var q = question.toLowerCase().trim();
    for (var i = 0; i < SMALL_TALK.length; i += 1) {
      if (SMALL_TALK[i].pattern.test(q)) { return { text: SMALL_TALK[i].reply, actions: [] }; }
    }
    var matches = search(question);
    if (!matches.length) { return { text: FALLBACK, actions: [] }; }
    var top = matches[0];
    var text;
    var label = "Show me";
    if (top.type === "Room") {
      text = top.label + " is in " + top.detail + ".";
      label = "Show on map";
    } else if (top.type === "Place") {
      text = top.label + " are marked on the " + top.detail.replace("Ka Lama, ", "") + " map of Ka Lama.";
      if (top.label === "Elevator") { text = "The elevator is marked on the " + top.detail.replace("Ka Lama, ", "") + " map of Ka Lama."; }
      label = "Show on map";
    } else if (top.type === "Program") {
      var program = findProgram(top.action.id);
      text = program ? program.name + ": " + program.description + " Credentials: " + program.credentials + "." : top.label + " is one of our programs.";
      label = "Open program";
    } else {
      text = top.label + (top.detail ? ": " + top.detail + "." : ".");
      label = "Go there";
    }
    var actions = [{ label: label, action: top.action }];
    /* Offer one other close match in case the first guess was wrong. */
    if (matches[1] && matches[1].type === top.type) {
      var other = matches[1].label === top.label ? top.label + ", " + matches[1].detail.replace("Ka Lama, ", "") : matches[1].label;
      actions.push({ label: other, action: matches[1].action });
    }
    return { text: text, actions: actions };
  }

  function ask(question) {
    question = question.trim();
    if (!question) { return; }
    addMessage("user", question);
    var reply = answer(question);
    addMessage("bot", reply.text, reply.actions);
    speak(reply.text);
  }

  function setStatus(text) { el.status.textContent = text || ""; }

  function stopListening() {
    if (recognition && listening) { recognition.abort(); }
    listening = false;
    el.mic.classList.remove("is-listening");
    el.mic.setAttribute("aria-pressed", "false");
  }

  /* Plain-language messages for the errors a public kiosk is most likely to hit. */
  var VOICE_ERRORS = {
    "not-allowed": "The microphone is turned off for this kiosk. Please type your question instead.",
    "service-not-allowed": "Voice input isn't allowed on this kiosk. Please type your question instead.",
    "audio-capture": "No microphone was found. Please type your question instead.",
    "network": "Voice needs an internet connection, and it isn't reachable right now. Please type your question instead.",
    "no-speech": "I didn't hear anything. Tap the microphone and try again."
  };

  function startListening() {
    if (!recognition) { return; }
    if (canSpeak) { window.speechSynthesis.cancel(); }
    try {
      recognition.start();
      listening = true;
      el.mic.classList.add("is-listening");
      el.mic.setAttribute("aria-pressed", "true");
      setStatus("Listening…");
    } catch (error) {
      setStatus("Voice is busy. Try again in a moment.");
    }
  }

  function setupRecognition() {
    if (!SpeechRecognition) {
      el.mic.hidden = true;
      el.note.textContent = "Voice input isn't supported in this browser, so please type your question.";
      return;
    }
    recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.onresult = function (event) {
      var transcript = "";
      var isFinal = false;
      for (var i = event.resultIndex; i < event.results.length; i += 1) {
        transcript += event.results[i][0].transcript;
        if (event.results[i].isFinal) { isFinal = true; }
      }
      el.input.value = transcript;
      if (isFinal) {
        stopListening();
        setStatus("");
        el.input.value = "";
        ask(transcript);
      }
    };
    recognition.onerror = function (event) {
      stopListening();
      setStatus(VOICE_ERRORS[event.error] || "Voice isn't working right now. Please type your question.");
    };
    recognition.onend = function () {
      if (listening) { stopListening(); setStatus(""); }
    };
  }

  function open() {
    el.panel.hidden = false;
    el.toggle.setAttribute("aria-expanded", "true");
    if (!el.log.childElementCount) { addMessage("bot", GREETING); }
  }

  function close() {
    stopListening();
    if (canSpeak) { window.speechSynthesis.cancel(); }
    el.panel.hidden = true;
    el.toggle.setAttribute("aria-expanded", "false");
    setStatus("");
  }

  /* Called by kiosk.js on idle reset: close and forget the conversation. */
  function reset() {
    if (!el.panel) { return; }
    close();
    el.log.textContent = "";
    el.input.value = "";
  }

  function build() {
    var host = document.getElementById("homepage") || document.body;

    el.toggle = make("button", "assistant-toggle");
    el.toggle.type = "button";
    el.toggle.id = "assistant-toggle";
    el.toggle.setAttribute("aria-expanded", "false");
    el.toggle.setAttribute("aria-controls", "assistant-panel");
    el.toggle.innerHTML = MIC + "<span>Ask UHMC</span>";

    el.panel = make("section", "assistant-panel");
    el.panel.id = "assistant-panel";
    el.panel.hidden = true;
    el.panel.setAttribute("aria-label", "Ask UHMC assistant");

    var head = make("div", "assistant-head");
    head.appendChild(make("h2", "", "Ask UHMC"));
    el.voiceToggle = make("button", "assistant-small", "Voice on");
    el.voiceToggle.type = "button";
    el.voiceToggle.setAttribute("aria-pressed", "true");
    el.voiceToggle.hidden = !canSpeak;
    var closeButton = make("button", "assistant-small", "Close");
    closeButton.type = "button";
    head.appendChild(el.voiceToggle);
    head.appendChild(closeButton);

    el.log = make("div", "assistant-log");
    el.log.setAttribute("role", "log");
    el.log.setAttribute("aria-live", "polite");

    var chips = make("div", "assistant-chips");
    SUGGESTIONS.forEach(function (text) {
      var chip = make("button", "assistant-chip", text);
      chip.type = "button";
      chip.addEventListener("click", function () { ask(text); });
      chips.appendChild(chip);
    });

    var form = make("form", "assistant-form");
    form.setAttribute("autocomplete", "off");
    el.mic = make("button", "assistant-mic");
    el.mic.type = "button";
    el.mic.setAttribute("aria-label", "Talk to ask a question");
    el.mic.setAttribute("aria-pressed", "false");
    el.mic.innerHTML = MIC;
    el.input = make("input", "assistant-input");
    el.input.type = "text";
    el.input.maxLength = 120;
    el.input.placeholder = "Ask a question";
    el.input.setAttribute("aria-label", "Your question");
    var send = make("button", "assistant-send", "Ask");
    send.type = "submit";
    form.appendChild(el.mic);
    form.appendChild(el.input);
    form.appendChild(send);

    el.status = make("p", "assistant-status");
    el.status.setAttribute("aria-live", "polite");
    el.note = make("p", "assistant-note", "Voice is converted to text by this browser's speech service. Please don't share names, IDs, or other personal information.");

    el.panel.appendChild(head);
    el.panel.appendChild(el.log);
    el.panel.appendChild(chips);
    el.panel.appendChild(form);
    el.panel.appendChild(el.status);
    el.panel.appendChild(el.note);
    host.appendChild(el.panel);
    host.appendChild(el.toggle);

    el.toggle.addEventListener("click", function () { if (el.panel.hidden) { open(); } else { close(); } });
    closeButton.addEventListener("click", close);
    el.voiceToggle.addEventListener("click", function () {
      voiceOn = !voiceOn;
      if (!voiceOn && canSpeak) { window.speechSynthesis.cancel(); }
      el.voiceToggle.textContent = voiceOn ? "Voice on" : "Voice off";
      el.voiceToggle.setAttribute("aria-pressed", String(voiceOn));
    });
    el.mic.addEventListener("click", function () { if (listening) { stopListening(); setStatus(""); } else { startListening(); } });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var text = el.input.value;
      el.input.value = "";
      el.input.blur();
      ask(text);
    });
    setupRecognition();
  }

  document.addEventListener("DOMContentLoaded", build);
  window.KioskAssistant = { reset: reset, answer: answer };
}());
