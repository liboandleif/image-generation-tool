document.addEventListener('DOMContentLoaded', () => {
    const uploadBtn = document.getElementById('upload-btn');
    const fileInput = document.getElementById('file-input');
    const previewCanvas = document.getElementById('preview-canvas');
    const ctx = previewCanvas.getContext('2d');
    const downloadBtn = document.getElementById('download');
    const textArea = document.getElementById('text-area');
    const clearBtn = document.getElementById('clear');
    const deleteImageBtn = document.getElementById('delete-image');
    const positionSelect = document.getElementById('position');

    let image = null;

    uploadBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                image = new Image();
                image.onload = () => drawPreview();
                image.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    textArea.addEventListener('input', () => drawPreview());
    positionSelect.addEventListener('change', () => drawPreview());

    downloadBtn.addEventListener('click', () => {
        const link = document.createElement('a');
        link.download = 'generated.png';
        link.href = previewCanvas.toDataURL();
        link.click();
    });

    clearBtn.addEventListener('click', () => {
        textArea.value = '';
        drawPreview();
    });

    deleteImageBtn.addEventListener('click', () => {
        image = null;
        fileInput.value = '';
        drawPreview();
    });

    function drawPreview() {
        if (!image) {
            previewCanvas.width = 0;
            previewCanvas.height = 0;
            return;
        }
        const width = parseInt(document.getElementById('width').value) || 80;
        const height = parseInt(document.getElementById('height').value) || 40;
        const texts = textArea.value.split('\n').filter(t => t.trim() !== '');
        const position = positionSelect.value;

        let canvasHeight = image.height;
        if (position === 'external') {
            canvasHeight += texts.length * height;
        }
        previewCanvas.width = image.width;
        previewCanvas.height = canvasHeight;
        ctx.drawImage(image, 0, 0);

        texts.forEach((text, index) => {
            let y;
            if (position === 'external') {
                y = image.height + (index * height) + (height / 2);
                ctx.fillStyle = '#f0f0f0';
                ctx.fillRect(0, image.height + (index * height), previewCanvas.width, height);
                ctx.strokeStyle = '#ddd';
                ctx.lineWidth = 2;
                ctx.strokeRect(0, image.height + (index * height), previewCanvas.width, height);
            } else { // internal
                y = image.height - (texts.length - index) * height + (height / 2);
                ctx.fillStyle = 'rgba(240, 240, 240, 0.8)';
                ctx.fillRect(0, y - (height / 2), previewCanvas.width, height);
                ctx.strokeStyle = '#ddd';
                ctx.lineWidth = 2;
                ctx.strokeRect(0, y - (height / 2), previewCanvas.width, height);
            }
            ctx.fillStyle = 'black';
            ctx.font = '16px Roboto';
            ctx.fillText(text, 10, y);
        });
    }
});