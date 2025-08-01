// 1. Pegamos os elementos que vamos usar
const startButton = document.querySelector('#startButton');
const videoElement = document.querySelector('#localVideo');
let webcamStream = null; // variável global para guardar o stream


// 2. Função para ligar a webcam
async function startWebcam() {
    try {
        // 3. Pedimos acesso à câmera (isso vai mostrar popup de permissão)
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { width: 1280, height: 720 },
            audio: false
        });
    
        // 4. Conectamos o stream de vídeo ao elemento <video>
        webcamStream = stream;
        videoElement.srcObject = stream;
        startButton.textContent = 'Desligar Webcam';

    } catch (error) {
        // 5. Tratamos erros (permissão negada, sem câmera, etc.)
        console.error('Erro ao acessar webcam:', error);
        alert('Não foi possível acessar a webcam. Verifique as permissões!');
    }
}

// Função para desligar a webcam
function stopWebcam() {
    if (webcamStream) {
        webcamStream.getTracks().forEach(track => track.stop()); // para vídeo e áudio
        videoElement.srcObject = null; // limpa o <video>
        startButton.textContent = 'Ligar Webcam';
        webcamStream = null;
    }
}

// 6. Adicionamos o evento de clique que alterna entre ligar e desligar
startButton.addEventListener('click', () => {
    if (startButton.textContent === 'Ligar Webcam') {
        startWebcam();
    } else {
        stopWebcam();
    }
});

