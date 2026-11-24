document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('download-form');
  const docUrlInput = document.getElementById('doc-url');
  const pasteBtn = document.getElementById('paste-btn');
  const submitBtn = document.getElementById('submit-btn');
  const sampleTags = document.querySelectorAll('.sample-tag');

  const statusCard = document.getElementById('status-card');
  const statusMessage = document.getElementById('status-message');
  const statusPercent = document.getElementById('status-percent');
  const progressBar = document.getElementById('progress-bar');
  const step1 = document.getElementById('step-1');
  const step2 = document.getElementById('step-2');
  const step3 = document.getElementById('step-3');

  const resultCard = document.getElementById('result-card');
  const resultTitle = document.getElementById('result-title');
  const resultInfo = document.getElementById('result-info');
  const downloadPdfBtn = document.getElementById('download-pdf-btn');
  const directLinkBtn = document.getElementById('direct-link-btn');
  const downloadTxtBtn = document.getElementById('download-txt-btn');
  const resetBtn = document.getElementById('reset-btn');

  const errorCard = document.getElementById('error-card');
  const errorMessage = document.getElementById('error-message');

  // Paste from clipboard
  pasteBtn.addEventListener('click', async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        docUrlInput.value = text.trim();
        docUrlInput.focus();
      }
    } catch (err) {
      alert("Impossible d'accéder au presse-papier. Veuillez coller avec Ctrl+V.");
    }
  });

  // Quick samples
  sampleTags.forEach(tag => {
    tag.addEventListener('click', () => {
      docUrlInput.value = tag.getAttribute('data-url');
      docUrlInput.focus();
    });
  });

  // Form submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const url = docUrlInput.value.trim();

    if (!url) return;

    // Reset view
    hideError();
    resultCard.classList.add('hidden');
    statusCard.classList.remove('hidden');
    submitBtn.disabled = true;

    // Animate Step 1: Validation
    updateProgress(25, "Vérification de l'URL du document...", 1);

    try {
      // Small visual delay for good UX
      await delay(500);

      // Animate Step 2: Processing
      updateProgress(65, "Analyse et préparation du contenu...", 2);

      const response = await fetch('/api/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Erreur lors du traitement du document.");
      }

      // Animate Step 3: Finalizing
      updateProgress(100, "Document prêt au téléchargement !", 3);
      await delay(400);

      // Show Results
      statusCard.classList.add('hidden');
      resultTitle.textContent = data.title;
      resultInfo.textContent = `Taille : ${data.size} • Pages : ${data.pages} • Format : ${data.format} • Source : ${data.domain}`;

      downloadPdfBtn.href = `/api/download/${data.id}?format=pdf`;
      downloadPdfBtn.setAttribute('download', `${data.filename}.pdf`);

      if (data.directPdfUrl) {
        directLinkBtn.href = data.directPdfUrl;
        directLinkBtn.classList.remove('hidden');
      } else {
        directLinkBtn.classList.add('hidden');
      }

      downloadTxtBtn.href = `/api/download/${data.id}?format=txt`;
      downloadTxtBtn.setAttribute('download', `${data.filename}.txt`);

      resultCard.classList.remove('hidden');
    } catch (err) {
      statusCard.classList.add('hidden');
      showError(err.message || "Impossible de récupérer ce document. Veuillez vérifier le lien.");
    } finally {
      submitBtn.disabled = false;
    }
  });

  // Reset
  resetBtn.addEventListener('click', () => {
    resultCard.classList.add('hidden');
    docUrlInput.value = '';
    docUrlInput.focus();
    hideError();
  });

  // Helper functions
  function updateProgress(percent, message, activeStep) {
    progressBar.style.width = `${percent}%`;
    statusPercent.textContent = `${percent}%`;
    statusMessage.textContent = message;

    step1.className = `step-item ${activeStep > 1 ? 'done' : (activeStep === 1 ? 'active' : '')}`;
    step2.className = `step-item ${activeStep > 2 ? 'done' : (activeStep === 2 ? 'active' : '')}`;
    step3.className = `step-item ${activeStep === 3 ? 'done' : ''}`;
  }

  function showError(msg) {
    errorMessage.textContent = msg;
    errorCard.classList.remove('hidden');
  }

  function hideError() {
    errorCard.classList.add('hidden');
  }

  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
});
