window.speechSynthesis.cancel(); // Cancel any ongoing speech synthesis

const toggleThemeButton = document.getElementById("toggle-theme");

toggleThemeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDarkMode = document.body.classList.contains("dark-mode");
  toggleThemeButton.textContent = isDarkMode
    ? "Switch to Light Mode"
    : "Switch to Dark Mode";
});

// controls
const speedControl = document.getElementById("speed-control");
const pitchControl = document.getElementById("pitch-control");
const volumeControl = document.getElementById("volume-control");

const speedValue = document.getElementById("speed-value");
const pitchValue = document.getElementById("pitch-value");
const volumeValue = document.getElementById("volume-value");

speedControl.addEventListener("input", () => {
  speedValue.textContent = speedControl.value;
});

pitchControl.addEventListener("input", () => {
  pitchValue.textContent = pitchControl.value;
});

volumeControl.addEventListener("input", () => {
  volumeValue.textContent = volumeControl.value;
});

const fileInput = document.getElementById("file-input");
const fileContentDiv = document.getElementById("file-content");
const voiceSelect = document.getElementById("voice-select"); // Dropdown to select voice
const continueButton = document.getElementById("continue-button");

let paragraphs = [];
let currentParagraphIndex = -1;

// Initialize Speech Synthesis and set the voice
const synth = window.speechSynthesis;

if (!synth) {
  console.error("Speech synthesis is not supported in this browser.");
}

let voices = [];

// Handle voice loading and populate the voice select dropdown
function populateVoiceList() {
  voices = synth.getVoices();
  voiceSelect.innerHTML = ""; // Clear existing options

  if (voices.length === 0) {
    console.warn("No voices available.");
  } else {
    voices.forEach((voice, index) => {
      const option = document.createElement("option");
      option.value = index;
      option.textContent = `${voice.name} (${voice.lang})`;
      voiceSelect.appendChild(option);
      if (voice.lang === "hi-IN") {
        voiceSelect.value = index;
      }
    });
  }
}

// Ensure voices are loaded
if (speechSynthesis.onvoiceschanged !== undefined) {
  speechSynthesis.onvoiceschanged = populateVoiceList;
}

// Load voices initially
populateVoiceList();

const speakChunk = (chunk, rate = 1, pitch = 1, volume = 1) => {
  // Speed (0.1 to 10)
  // Pitch (0 to 2)
  // Volume (0 to 1)
  return new Promise((resolve, reject) => {
    const utterance = new SpeechSynthesisUtterance(chunk);

    const selectedVoiceIndex = voiceSelect.value;
    utterance.voice = voices[selectedVoiceIndex]; // Set to the selected voice

    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = volume;

    const timeout = setTimeout(() => {
      console.warn("Speech synthesis timed out after 20 seconds.");
      synth.cancel(); // Cancel the ongoing speech synthesis
      resolve(); // Resolve after timeout
    }, 20000); // 20 seconds timeout

    utterance.onstart = () => {
      console.log("Speech synthesis started...");
    };

    utterance.onend = () => {
      console.log("Speech synthesis ended...");
      clearTimeout(timeout); // Clear timeout if speech ends
      resolve(); // Resolve when speech ends
    };

    utterance.onerror = (event) => {
      console.error("Speech synthesis error:", event.error);
      clearTimeout(timeout); // Clear timeout on error
      reject(event.error); // Reject on error
    };

    synth.speak(utterance);
  });
};

// Load file and display content
fileInput.addEventListener("change", (event) => {
  // Reset controls
  recognition.stop();
  synth.cancel();
  const file = event.target.files[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      // Split content into paragraphs
      paragraphs = reader.result.split(/\n\s*\n/).map((para) => para.trim());
      currentParagraphIndex = 0; // Start from the first paragraph

      // Display all paragraphs
      fileContentDiv.innerHTML = paragraphs
        .map(
          (para, index) =>
            `<div class="paragraph" id="para-${index}">${para}</div>`
        )
        .join("");

      // Ensure there are paragraphs
      if (paragraphs.length === 0) {
        alert("The file appears to be empty!");
        return;
      }

      // Start reading the first paragraph
      readParagraph(currentParagraphIndex);
    };
    reader.readAsText(file);
  } else {
    alert("Please upload a valid plain text file (.txt).");
  }
});

// Handle TTS and Highlighting
async function readParagraph(index) {
  if (index < 0 || index >= paragraphs.length) {
    alert("No more paragraphs to read!");
    return;
  }

  const currentPara = document.getElementById(`para-${index}`);
  const textToRead = paragraphs[index];

  // Highlight the current paragraph
  if (currentParagraphIndex >= 0) {
    document
      .getElementById(`para-${currentParagraphIndex}`)
      .classList.remove("active");
  }
  currentPara.classList.add("active");
  currentPara.scrollIntoView({ behavior: "smooth", block: "center" });

  const chunks = textToRead.split(".");
  for (const chunk of chunks) {
    await speakChunk(chunk, speedControl.value, pitchControl.value, volumeControl.value);
  }
  startVoiceRecognition();
}

// Initialize Speech Recognition
let recognition;
if ("webkitSpeechRecognition" in window) {
  recognition = new webkitSpeechRecognition();
  recognition.continuous = true; // Listen continuously
  recognition.interimResults = false; // Don't return intermediate results
  recognition.lang = "en-US";

  // Handle voice recognition results
  recognition.onresult = (event) => {
    const transcript =
      event.results[event.results.length - 1][0].transcript.toLowerCase();
    console.log("Recognized:", transcript);

    // If "Yes" is recognized, proceed to the next paragraph
    if (transcript.includes("next")) {
      currentParagraphIndex++;
      if (currentParagraphIndex < paragraphs.length) {
        recognition.stop();
        readParagraph(currentParagraphIndex);
      } else {
        alert("You've reached the end of the text!");
      }
    }
  };

  recognition.onerror = async (event) => {
    console.log("Recognition error:", event.error);
    await speakChunk("om namah shivay", 0.65, 0.85, 0.75);

    setTimeout(() => {
      try {
        recognition.start();
      } catch (error) {
        console.error("Error restarting recognition:", error);
      }
    }, 500); // Small delay to allow restarting
  };

  recognition.onstart = () => {
    console.log("Listening for 'Go Next'...");
  };

  // Start listening automatically after TTS ends
  function startVoiceRecognition() {
    recognition.start();
  }
} else {
  alert("Speech Recognition is not supported in this browser.");
}

continueButton.addEventListener("click", () => {
  currentParagraphIndex++;
  if (currentParagraphIndex < paragraphs.length) {
    recognition.stop();
    synth.cancel();
    readParagraph(currentParagraphIndex);
  } else {
    alert("You've reached the end of the text!");
  }
});
