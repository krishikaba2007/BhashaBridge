from flask import Flask, render_template, jsonify, request
import fitz
import json
import os
import tempfile
from werkzeug.utils import secure_filename
from sarvamai import SarvamAI

# Gemini AI imports
from dotenv import load_dotenv
from google import genai
from google.genai import types
# Load environment variables from .env
load_dotenv()

# Initialize Gemini AI client
gemini_client = genai.Client()
# Create Flask application
app = Flask(__name__)

# Maximum upload size: 100 MB
app.config["MAX_CONTENT_LENGTH"] = 100 * 1024 * 1024

# Maximum PDF upload size: 10 MB
MAX_PDF_SIZE = 10 * 1024 * 1024

# =====================================
# LECTURE AUDIO UPLOAD SETTINGS
# =====================================

ALLOWED_AUDIO_EXTENSIONS = {
    "mp3",
    "wav",
    "m4a",
    "ogg",
    "flac",
    "aac",
    "webm"
}
# =====================================
# PHOTO UPLOAD SETTINGS
# =====================================

ALLOWED_IMAGE_EXTENSIONS = {
    "jpg",
    "jpeg",
    "png",
    "webp"
}

# Maximum photo upload size: 10 MB
MAX_IMAGE_SIZE = 10 * 1024 * 1024
# Check whether an uploaded file has an allowed audio extension
def allowed_audio_file(filename):

    return (
        "." in filename
        and filename.rsplit(".", 1)[1].lower()
        in ALLOWED_AUDIO_EXTENSIONS
    )
# Check whether an uploaded image has an allowed extension
def allowed_image_file(filename):
    return (
        "." in filename
        and filename.rsplit(".", 1)[1].lower()
        in ALLOWED_IMAGE_EXTENSIONS
    )
# Home page route
@app.route("/")
def home():
    return render_template("index.html")


# Backend Health Check API
@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "success",
        "message": "BhashaBridge backend is working!",
        "project": "BhashaBridge"
    })


# PDF Upload API
@app.route("/api/upload-pdf", methods=["POST"])
def upload_pdf():

    if "pdf" not in request.files:
        return jsonify({
            "status": "error",
            "message": "No PDF file received."
        }), 400

    pdf_file = request.files["pdf"]

    if pdf_file.filename == "":
        return jsonify({
            "status": "error",
            "message": "Please select a PDF file."
        }), 400

    if not pdf_file.filename.lower().endswith(".pdf"):
        return jsonify({
            "status": "error",
            "message": "Only PDF files are allowed."
        }), 400

    pdf_data = pdf_file.read()

    if len(pdf_data) > MAX_PDF_SIZE:
        return jsonify({
            "status": "error",
            "message": "PDF file must not exceed 10 MB."
        }), 400

    return jsonify({
        "status": "success",
        "message": "PDF received successfully!",
        "filename": pdf_file.filename
    }), 200


# PDF Text Extraction API
@app.route("/api/extract-text", methods=["POST"])
def extract_pdf_text():

    if "pdf" not in request.files:
        return jsonify({
            "status": "error",
            "message": "No PDF file received."
        }), 400

    pdf_file = request.files["pdf"]

    if pdf_file.filename == "":
        return jsonify({
            "status": "error",
            "message": "Please select a PDF file."
        }), 400

    if not pdf_file.filename.lower().endswith(".pdf"):
        return jsonify({
            "status": "error",
            "message": "Only PDF files are allowed."
        }), 400

    pdf_data = pdf_file.read()

    if len(pdf_data) > MAX_PDF_SIZE:
        return jsonify({
            "status": "error",
            "message": "PDF file must not exceed 10 MB."
        }), 400

    try:
        pdf_document = fitz.open(
            stream=pdf_data,
            filetype="pdf"
        )

        extracted_text = ""

        for page in pdf_document:
            extracted_text += page.get_text() + "\n"

        pdf_document.close()

        if not extracted_text.strip():
            return jsonify({
                "status": "error",
                "message": "No readable text found in PDF."
            }), 400

        return jsonify({
            "status": "success",
            "message": "PDF text extracted successfully!",
            "extracted_text": extracted_text
        }), 200

    except Exception:
        return jsonify({
            "status": "error",
            "message": "Unable to read this PDF file."
        }), 400

# =====================================
# AI LEARNING ASSISTANT API
# =====================================

@app.route("/api/explain", methods=["POST"])
def explain_text():

    data = request.get_json(silent=True) or {}

    extracted_text = data.get("extracted_text", "").strip()
    language = data.get("language", "English").strip()

    if not extracted_text:
        return jsonify({
            "status": "error",
            "message": "Please provide PDF text."
        }), 400

    if len(extracted_text) > 20000:
        return jsonify({
            "status": "error",
            "message": "Text is too long. Please provide a shorter section."
        }), 400

    supported_languages = ["English", "Gujarati", "Hindi"]

    if language not in supported_languages:
        return jsonify({
            "status": "error",
            "message": "Unsupported language selected."
        }), 400

    prompt = f"""
    You are BhashaBridge, an AI learning assistant.

    Explain the following study material in simple,
    student-friendly language.

    Requirements:
    1. Explain the concepts clearly.
    2. Use simple words suitable for students.
    3. Preserve important technical terms.
    4. Include a simple example wherever useful.
    5. Do not invent information not supported by the material.

    Respond entirely in {language}.

    Study Material:
    {extracted_text}
    """

    try:
        response = gemini_client.models.generate_content(
            model="gemini-3.8-flash",
            contents=prompt
        )

        explanation = response.text

        if not explanation:
            raise ValueError("Empty AI response")

        return jsonify({
            "status": "success",
            "message": "AI explanation generated successfully!",
            "language": language,
            "explanation": explanation
        }), 200

    except Exception:
        app.logger.exception("Gemini explanation request failed")

        return jsonify({
            "status": "error",
            "message": "AI explanation could not be generated. Please try again."
        }), 500


# =====================================
# STANDALONE AI LEARNING ASSISTANT API
# =====================================

@app.route("/api/ask-question", methods=["POST"])
def ask_learning_question():

    data = request.get_json(silent=True) or {}

    question = data.get("question", "")
    language = data.get("language", "English")

    if not isinstance(question, str):
        return jsonify({
            "status": "error",
            "message": "Question must be text."
        }), 400

    if not isinstance(language, str):
        return jsonify({
            "status": "error",
            "message": "Invalid language selected."
        }), 400

    question = question.strip()
    language = language.strip()

    # Validate question
    if not question:
        return jsonify({
            "status": "error",
            "message": "Please enter your question."
        }), 400

    if len(question) > 4000:
        return jsonify({
            "status": "error",
            "message": "Question is too long. Please keep it under 4000 characters."
        }), 400

    # Validate language
    supported_languages = ["English", "Gujarati", "Hindi"]

    if language not in supported_languages:
        return jsonify({
            "status": "error",
            "message": "Unsupported language selected."
        }), 400

    # Prepare AI prompt
    prompt = f"""
    You are BhashaBridge, a friendly AI learning assistant
    designed to help school and college students.

    Answer the student's question in simple,
    clear and student-friendly language.

    Requirements:
    1. Explain concepts step by step wherever useful.
    2. Use simple words that beginners can understand.
    3. Include examples wherever helpful.
    4. Preserve important technical terms.
    5. If the question is unclear, politely ask for clarification.
    6. Do not make up facts. If you are unsure, say so.
    7. Keep the answer relevant to the question.

    Respond entirely in {language}.

    Student's Question:
    {question}
    """

    try:
        response = gemini_client.models.generate_content(
            model="gemini-3.8-flash",
            contents=prompt
        )

        answer = response.text

        if not answer:
            raise ValueError("Empty AI response")

        return jsonify({
            "status": "success",
            "message": "Answer generated successfully!",
            "language": language,
            "answer": answer
        }), 200

    except Exception:
        app.logger.exception("AI Learning Assistant request failed")

        return jsonify({
            "status": "error",
            "message": "AI could not answer your question. Please try again."
        }), 500

# Run Flask application

# =====================================
# AI QUIZ GENERATOR API
# =====================================

@app.route("/api/generate-quiz", methods=["POST"])
def generate_quiz():

    data = request.get_json(silent=True) or {}

    extracted_text = data.get("extracted_text", "").strip()
    language = data.get("language", "English").strip()

    # Validate study material
    if not extracted_text:
        return jsonify({
            "status": "error",
            "message": "Please provide study material."
        }), 400

    if len(extracted_text) > 20000:
        return jsonify({
            "status": "error",
            "message": "Study material is too long. Please provide a shorter section."
        }), 400

    # Validate language
    supported_languages = ["English", "Gujarati", "Hindi"]

    if language not in supported_languages:
        return jsonify({
            "status": "error",
            "message": "Unsupported language selected."
        }), 400

    # Gemini AI prompt
    prompt = f"""
    You are BhashaBridge, an educational quiz generator.

    Create exactly 5 multiple-choice questions using ONLY
    the following study material.

    Language: {language}

    Requirements:
    1. Each question must have exactly 4 options.
    2. Only one option must be correct.
    3. Include the correct answer.
    4. Include a short explanation for the correct answer.
    5. Questions must test understanding, not just memorization.
    6. Do not invent facts outside the study material.
    7. Write all questions, options and explanations in {language}.

    Return ONLY valid JSON in this exact structure:

    {{
        "questions": [
            {{
                "question": "Question text",
                "options": [
                    "Option A",
                    "Option B",
                    "Option C",
                    "Option D"
                ],
                "correct_answer": "Option A",
                "explanation": "Explanation text"
            }}
        ]
    }}

    Study Material:
    {extracted_text}
    """

    try:
        response = gemini_client.models.generate_content(
            model="gemini-3.8-flash",
            contents=prompt
        )

        ai_response = response.text

        if not ai_response:
            raise ValueError("Empty AI response")

        # Clean possible Markdown code fences
        cleaned_response = ai_response.strip()

        if cleaned_response.startswith("```"):
            cleaned_response = cleaned_response.replace(
                "```json", "", 1
            ).replace("```", "").strip()

        # Convert AI response into Python data
        quiz_data = json.loads(cleaned_response)

        questions = quiz_data.get("questions", [])

        if len(questions) != 5:
            raise ValueError("AI did not generate exactly 5 questions")

        # Validate question structure
        for question in questions:

            if (
                not question.get("question")
                or len(question.get("options", [])) != 4
                or question.get("correct_answer") not in question.get("options", [])
                or not question.get("explanation")
            ):
                raise ValueError("Invalid quiz question format")

        return jsonify({
            "status": "success",
            "message": "AI quiz generated successfully!",
            "language": language,
            "questions": questions
        }), 200

    except Exception:
        app.logger.exception("Gemini quiz generation failed")

        return jsonify({
            "status": "error",
            "message": "AI quiz could not be generated. Please try again."
        }), 500


# =====================================
# AI NOTES GENERATOR API
# =====================================

@app.route("/api/generate-notes", methods=["POST"])
def generate_notes():

    data = request.get_json(silent=True) or {}

    extracted_text = data.get("extracted_text", "").strip()
    language = data.get("language", "English").strip()
    notes_format = data.get("format", "short").strip()

    # Validate study material
    if not extracted_text:
        return jsonify({
            "status": "error",
            "message": "Please provide study material."
        }), 400

    if len(extracted_text) > 20000:
        return jsonify({
            "status": "error",
            "message": "Study material is too long. Please provide a shorter section."
        }), 400

    # Validate language
    supported_languages = ["English", "Gujarati", "Hindi"]

    if language not in supported_languages:
        return jsonify({
            "status": "error",
            "message": "Unsupported language selected."
        }), 400

    # Validate notes format
    if notes_format not in ["short", "detailed"]:
        return jsonify({
            "status": "error",
            "message": "Unsupported notes format selected."
        }), 400

    
    # Prepare notes generation instructions
    if notes_format == "short":

        format_instructions = """
        Create concise SHORT STUDY NOTES for quick revision.

        Requirements:
        1. Include the most important concepts.
        2. Use clear headings.
        3. Present key points as bullet points.
        4. Include important definitions.
        5. Highlight essential technical terms.
        6. Keep the notes concise and easy to revise.
        """

    else:

        format_instructions = """
        Create comprehensive DETAILED STUDY NOTES.

        Requirements:
        1. Organize content using headings and subheadings.
        2. Explain important concepts clearly.
        3. Include definitions and relevant examples.
        4. Explain technical terms in student-friendly language.
        5. Cover all important information from the material.
        6. Organize the notes in a logical learning sequence.
        """

    prompt = f"""
    You are BhashaBridge, an expert educational notes generator.

    Your task is to transform the provided study material into
    useful student-friendly study notes.

    Notes format:
    {format_instructions}

    Language requirements:
    Write the entire notes in {language}.
    Preserve important technical terms where appropriate.

    Accuracy requirements:
    1. Use only information supported by the study material.
    2. Do not invent facts or definitions.
    3. Maintain the original meaning of the concepts.
    4. Make the notes easy for students to understand.

    Study Material:
    {extracted_text}
    """

    try:

        response = gemini_client.models.generate_content(
            model="gemini-3.8-flash",
            contents=prompt
        )

        generated_notes = response.text

        if not generated_notes:
            raise ValueError("Empty AI notes response")

        return jsonify({
            "status": "success",
            "message": "Study notes generated successfully!",
            "language": language,
            "format": notes_format,
            "notes": generated_notes
        }), 200

    except Exception:

        app.logger.exception("Gemini notes generation failed")

        return jsonify({
            "status": "error",
            "message": "AI notes could not be generated. Please try again."
        }), 500
    
# ==========================================
# SARVAM AI TEXT-TO-SPEECH API
# ==========================================

@app.route("/api/text-to-speech", methods=["POST"])
def generate_speech():

    data = request.get_json(silent=True) or {}

    text_to_speak = data.get("text", "").strip()
    language = data.get("language", "")

    # Validate input text
    if not text_to_speak:
        return jsonify({
            "status": "error",
            "message": "No text provided for speech."
        }), 400

    if len(text_to_speak) > 2500:
        return jsonify({
            "status": "error",
            "message": "Text exceeds the 2500 character limit."
        }), 400

    # Language and voice settings
    language_settings = {
    "English": {
        "code": "en-IN",
        "speaker": "ratan"
    },
    "Gujarati": {
        "code": "gu-IN",
        "speaker": "priya"
    },
    "Hindi": {
        "code": "hi-IN",
        "speaker": "priya"
    }
}

    if language not in language_settings:
        return jsonify({
            "status": "error",
            "message": "Unsupported speech language."
        }), 400

    # Read API key securely
    api_key = os.getenv("SARVAM_API_KEY")

    if not api_key:
        return jsonify({
            "status": "error",
            "message": "Sarvam API key is not configured."
        }), 500

    try:

        client = SarvamAI(
            api_subscription_key=api_key
        )

        settings = language_settings[language]

        response = client.text_to_speech.convert(
            text=text_to_speak,
            language_code=settings["code"],
            model="bulbul:v3",
            speaker=settings["speaker"],
            output_audio_codec="wav"
        )

        audio_base64 = response.audios[0]

        return jsonify({
            "status": "success",
            "message": "Speech generated successfully!",
            "language": language,
            "audio_base64": audio_base64,
            "audio_type": "audio/wav"
        }), 200

    except Exception:

        app.logger.exception(
            "Sarvam text-to-speech generation failed"
        )

        return jsonify({
            "status": "error",
            "message": "Speech generation failed. Please try again."
        }), 500

# =====================================
# STEP 11.4.5 - LECTURE TRANSCRIPTION API
# =====================================

@app.route("/api/transcribe-lecture", methods=["POST"])
def transcribe_lecture():

    if "audio" not in request.files:
        return jsonify({
            "status": "error",
            "message": "Please upload a lecture recording."
        }), 400

    audio_file = request.files["audio"]

    if audio_file.filename == "":
        return jsonify({
            "status": "error",
            "message": "No audio file selected."
        }), 400

    if not allowed_audio_file(audio_file.filename):
        return jsonify({
            "status": "error",
            "message": "Unsupported audio format."
        }), 400

    audio_data = audio_file.read()

    if not audio_data:
        return jsonify({
            "status": "error",
            "message": "The uploaded audio file is empty."
        }), 400

    if len(audio_data) > 100 * 1024 * 1024:
        return jsonify({
            "status": "error",
            "message": "Audio file must be smaller than 100 MB."
        }), 400

    language = request.form.get("language", "auto")

    language_settings = {
        "auto": None,
        "English": "en-IN",
        "Gujarati": "gu-IN",
        "Hindi": "hi-IN"
    }

    if language not in language_settings:
        return jsonify({
            "status": "error",
            "message": "Unsupported language selected."
        }), 400

    api_key = os.getenv("SARVAM_API_KEY")

    if not api_key:
        return jsonify({
            "status": "error",
            "message": "Sarvam API key is not configured."
        }), 500

    import tempfile
    import json

    temp_path = None

    try:

        filename = secure_filename(audio_file.filename)

        extension = filename.rsplit(".", 1)[1].lower()

        with tempfile.NamedTemporaryFile(
            delete=False,
            suffix="." + extension
        ) as temp_file:

            temp_file.write(audio_data)
            temp_path = temp_file.name

        client = SarvamAI(api_subscription_key=api_key)

        job_arguments = {
            "model": "saaras:v4",
            "mode": "transcribe"
        }

        selected_language = language_settings[language]

        if selected_language:
            job_arguments["language_code"] = selected_language

        job = client.speech_to_text_job.create_job(
            **job_arguments
        )

        job.upload_files(file_paths=[temp_path])

        job.start()

        job.wait_until_complete()

        file_results = job.get_file_results()

        if not file_results.get("successful"):
            raise ValueError("Lecture transcription failed.")

        with tempfile.TemporaryDirectory() as output_dir:

            job.download_outputs(output_dir=output_dir)

            transcript = ""

            for output_name in os.listdir(output_dir):

                if output_name.endswith(".json"):

                    output_path = os.path.join(
                        output_dir,
                        output_name
                    )

                    with open(
                        output_path,
                        "r",
                        encoding="utf-8"
                    ) as output_file:

                        result = json.load(output_file)

                        transcript = result.get("transcript", "")

                    if transcript:
                        break

        if not transcript:
            raise ValueError("No transcript was generated.")

        return jsonify({
            "status": "success",
            "message": "Lecture transcribed successfully!",
            "transcript": transcript
        }), 200

    except Exception:

        app.logger.exception(
            "Lecture transcription failed"
        )

        return jsonify({
            "status": "error",
            "message": "Unable to transcribe the lecture. Please try again."
        }), 500

    finally:

        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)

# END STEP 11.4.5

# =====================================
# STEP 11.5.4 - PHOTO TO TEXT API
# =====================================

@app.route("/api/extract-image-text", methods=["POST"])
def extract_image_text():

    if "image" not in request.files:
        return jsonify({
            "status": "error",
            "message": "Please upload an image."
        }), 400

    image_file = request.files["image"]

    if image_file.filename == "":
        return jsonify({
            "status": "error",
            "message": "No image selected."
        }), 400

    if not allowed_image_file(image_file.filename):
        return jsonify({
            "status": "error",
            "message": "Only JPG, JPEG, PNG and WEBP images are allowed."
        }), 400

    image_data = image_file.read()

    if not image_data:
        return jsonify({
            "status": "error",
            "message": "The uploaded image is empty."
        }), 400

    if len(image_data) > MAX_IMAGE_SIZE:
        return jsonify({
            "status": "error",
            "message": "Image file must not exceed 10 MB."
        }), 400

    mime_types = {
        "jpg": "image/jpeg",
        "jpeg": "image/jpeg",
        "png": "image/png",
        "webp": "image/webp"
    }

    extension = image_file.filename.rsplit(".", 1)[1].lower()
    mime_type = mime_types[extension]

    prompt = """
    Read and extract all clearly visible text from this educational image.

    Requirements:
    1. Preserve the original meaning.
    2. Keep headings and paragraphs organized.
    3. Include mathematical expressions where readable.
    4. Do not invent missing or unclear text.
    5. If some text is unreadable, mention that clearly.

    Return only the extracted text.
    """

    try:
        response = gemini_client.models.generate_content(
            model="gemini-3.8-flash",
            contents=[
                prompt,
                types.Part.from_bytes(
                    data=image_data,
                    mime_type=mime_type
                )
            ]
        )

        extracted_text = response.text

        if not extracted_text:
            raise ValueError("No text extracted from image.")

        return jsonify({
            "status": "success",
            "message": "Image text extracted successfully!",
            "extracted_text": extracted_text
        }), 200

    except Exception:
        app.logger.exception("Image text extraction failed")

        return jsonify({
            "status": "error",
            "message": "Unable to extract text from this image. Please try again."
        }), 500

# END STEP 11.5.4

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=False
    )
