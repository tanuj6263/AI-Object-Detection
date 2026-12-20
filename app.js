
// Select HTML elements
const imageInput = document.getElementById("imageInput");
const previewImage = document.getElementById("previewImage");

// Listen for image selection
imageInput.addEventListener("change", function(event) {

    // Get selected file
    const file = event.target.files[0];

    // Check if file exists
    if (file) {

        // Convert image into browser-readable URL
        const imageURL = URL.createObjectURL(file);

        // Display image
        previewImage.src = imageURL;
    }

});

// Select HTML elements
const detectButton = document.getElementById("detectButton");
const objectCount = document.getElementById("objectCount");
const results = document.getElementById("results");

// Store AI model
let model;

// Load COCO-SSD model
async function loadModel() {
    console.log("Loading AI model...");

    model = await cocoSsd.load();

    console.log("AI Model Loaded Successfully!");
}

// Start loading the model
loadModel();


// Detect Objects Button
detectButton.addEventListener("click", async function() {

    if (!model) {
        alert("AI model is still loading. Please wait!");
        return;
    }

    if (!previewImage.src) {
        alert("Please upload an image first!");
        return;
    }

    try {
        // Run object detection
        const predictions = await model.detect(previewImage);

        // Display total objects
        objectCount.textContent = predictions.length;

        // Clear previous results
        results.innerHTML = "";

        // Display detected objects
        predictions.forEach(function(prediction) {

            const item = document.createElement("p");

            item.textContent =
                prediction.class +
                " - " +
                (prediction.score * 100).toFixed(2) +
                "% confidence";

            results.appendChild(item);

        });

        console.log("Detection Results:", predictions);

    } catch (error) {
        console.error("Detection failed:", error);
        alert("Something went wrong during detection.");
    }

});

