/* Typing Animation */
const text = "Full Stack Developer"
let i = 0;
const typingText = document.getElementById("typing-text");

function type(){
    if(typingText && i < text.length){
        typingText.textContent += text.charAt(i);
        i++;
        setTimeout(type, 100);
    }
}
type();

/* Theme Toggle */
const toggle = document.getElementById("themeToggle");
if(toggle){
    toggle.onclick = () => {
        document.body.classList.toggle("light");
        toggle.textContent =
            document.body.classList.contains("light") ? "🌞" : "🌙";
    };
}
