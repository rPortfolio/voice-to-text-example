const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
const SpeechRecognitionEvent =
    window.SpeechRecognitionEvent || window.webkitSpeechRecognitionEvent;

const recognition = new SpeechRecognition();

recognition.continuous = false;
recognition.lang = "en-US";
recognition.interimResults = false;
recognition.maxAlternatives = 1;

start.onclick = () => {
    recognition.start();
    console.log("Recognition Started");
};

recognition.onresult = (event) => {
    let result = event.results[0][0].transcript;
    output.innerHTML = `${output.innerHTML} <p>${result}</p>`;
};


recognition.onspeechend = () => {
    recognition.stop();
    console.log("Recongition Ended");
};

recognition.onerror = (event) => {
    console.log(`Error: ${event.error}`);
};
