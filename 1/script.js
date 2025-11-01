
const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

function drawSmileyFace() {
    // face
    ctx.beginPath();
    ctx.arc(200, 200, 100, 0, Math.PI * 2); 
    ctx.fillStyle = '#FFD700'; 
    ctx.fill();
    ctx.strokeStyle = '#FFA500'; 
    ctx.lineWidth = 3;
    ctx.stroke();

    // eyes
    ctx.beginPath();
    ctx.arc(170, 170, 15, 0, Math.PI * 2); 
    ctx.fillStyle = '#000'; 
    ctx.fill();

    ctx.beginPath();
    ctx.arc(230, 170, 15, 0, Math.PI * 2); 
    ctx.fill();

    //mouth
    ctx.beginPath();
    ctx.arc(200, 200, 60, 0, Math.PI); 
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 5;
    ctx.stroke();
}

// draw word
function drawText() {
    ctx.font = 'bold 30px Arial';
    ctx.fillStyle = '#333';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    ctx.fillText('Hello, Canvas!', 200, 50);
}

drawSmileyFace();
drawText();