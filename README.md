# VisionAI – AI Object Detection System

VisionAI is a browser-based AI object detection web application that identifies objects in uploaded images using a pre-trained machine learning model. It uses TensorFlow.js and the COCO-SSD model to detect objects and display their confidence scores.

## Features

- Upload images from your device.
- Detect multiple objects in an image.
- Display detected object names.
- Show confidence scores for each detection.
- Runs directly in the browser.
- No Python or backend server required.

## Technologies Used

- **HTML5** – Structure of the web application.
- **CSS3** – Styling and responsive layout.
- **JavaScript** – Application logic and object detection.
- **TensorFlow.js** – Machine learning in the browser.
- **COCO-SSD** – Pre-trained object detection model.

## Project Structure

```text
AI-Object-Detection/
│
├── index.html
├── style.css
├── app.js
└── README.md
```

## How to Run the Project

1. Clone this repository:

   ```bash
   git clone https://github.com/tanuj6263/AI-Object-Detection.git
   ```

2. Open the project folder in VS Code.

3. Open `index.html` in your browser (Live Server is recommended).

4. Upload an image.

5. Click the **Detect Objects** button.

6. View the detected objects and their confidence scores.

## How It Works

1. The user uploads an image.
2. JavaScript displays the image in the application.
3. TensorFlow.js loads the COCO-SSD pre-trained model.
4. The model analyzes the uploaded image.
5. Detected objects and confidence scores are displayed on the screen.

## Future Improvements

- Draw bounding boxes around detected objects.
- Add real-time object detection using a webcam.
- Improve the user interface.
- Add detection history.
- Add support for more image formats.

## Learning Outcomes

Through this project, I am learning about:

- JavaScript DOM manipulation.
- Working with external JavaScript libraries.
- Using pre-trained AI models.
- Asynchronous JavaScript and Promises.
- Image processing in the browser.
- Git and GitHub for version control.

## Author

**Tanuj Gupta**

B.Tech – Computer Science and Engineering

## License

This project is open source and available for learning and educational purposes.
