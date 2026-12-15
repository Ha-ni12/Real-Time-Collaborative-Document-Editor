const createForm = document.getElementById('create-document-form');
const documentSelect = document.getElementById('document-select');
const loadDocumentButton = document.getElementById('load-document');
const editor = document.getElementById('editor');
const docTitleDisplay = document.getElementById('doc-title-display');
const docEditor = document.getElementById('doc-editor');
const saveButton = document.getElementById('save-document');

// Handle document creation
createForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('doc-title').value;
    const content = document.getElementById('doc-content').value;

    const response = await fetch('php/create_document.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ title, content }),
    });
    const result = await response.json();

    if (result.success) {
        alert('Document created successfully!');
        loadDocumentList(); // Reload the document list after creation
    } else {
        alert(result.message);
    }
});

let currentDocumentId = null; // Global variable to store the current document ID

// Fetch and display the list of documents
async function loadDocumentList() {
    const response = await fetch('php/get_document_list.php'); // Make a request to fetch all documents
    const result = await response.json();

    if (result.success) {
        // Clear previous options
        documentSelect.innerHTML = '<option value="">Select a document</option>';

        // Populate the dropdown with document titles
        result.documents.forEach(doc => {
            const option = document.createElement('option');
            option.value = doc.id;
            option.textContent = doc.title;
            documentSelect.appendChild(option);
        });
    } else {
        alert(result.message);
    }
}

// Call to load the document list when the page loads
loadDocumentList();

// When a document is selected, load its content
loadDocumentButton.addEventListener('click', async () => {
    const documentId = documentSelect.value; // Get selected document ID

    if (!documentId) {
        alert("Please select a document!");
        return;
    }

    // Fetch and display the selected document
    const response = await fetch(`php/get_document.php?document_id=${documentId}`);
    const result = await response.json();

    if (result.success) {
        // Show the document content and title in the editor
        editor.style.display = 'block'; // Show editor
        docTitleDisplay.textContent = result.document.title;
        docEditor.value = result.document.content;

        currentDocumentId = documentId; // Set the current document ID for future updates
    } else {
        alert(result.message);
    }
});

// Save changes to a document
saveButton.addEventListener('click', async () => {
    if (!currentDocumentId) {
        alert("Document ID is missing!");
        return;
    }

    const content = docEditor.value; // Get the updated content from the editor

    const response = await fetch('php/update_document.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ document_id: currentDocumentId, content }),
    });

    const result = await response.json();

    alert(result.message);
});

const socket = io('http://localhost:3000'); // Replace with your server URL

// Listen for document updates
socket.on('document-update', (data) => {
    if (data.documentId === currentDocumentId) {
        docEditor.value = data.content; // Update editor content in real-time
    }
});

// Send updates when the document is edited
docEditor.addEventListener('input', () => {
    const content = docEditor.value;
    socket.emit('document-update', { documentId: currentDocumentId, content });
});

// Handle document download
const downloadButton = document.getElementById('download-document');
downloadButton.addEventListener('click', () => {
    // Get the current document title and content
    const title = docTitleDisplay.textContent || 'Untitled';
    const content = docEditor.value || '';

    // Create a Blob object with the document content
    const blob = new Blob([content], { type: 'text/plain' });

    // Create a temporary anchor element to trigger the download
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${title}.txt`; // Use the document title as the filename
    a.click();

    // Clean up the URL object
    URL.revokeObjectURL(a.href);
});
