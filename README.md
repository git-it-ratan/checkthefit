# Habitus

### Know your fit. Own the room.

**Habitus** is a personalized outfit analysis and recommendation web application that helps users understand their body proportions, explore clothing combinations, and discover outfits suited to their body shape, skin tone, and occasion.

It combines a rule-based outfit evaluation engine with AI-powered clothing recognition to provide personalized styling recommendations through an interactive digital wardrobe.

**Live Demo:** [Habitus](https://git-it-ratan.github.io/checkthefit/)

**Frontend Repository:** [https://github.com/git-it-ratan/checkthefit](https://github.com/git-it-ratan/checkthefit)  
**Backend Repository:** [https://github.com/git-it-ratan/checkthefit-backend](https://github.com/git-it-ratan/checkthefit-backend)

---

## Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Key Features](#key-features)
- [Application Workflow](#application-workflow)
- [Technical Architecture](#technical-architecture)
- [Technology Stack](#technology-stack)
- [Body Type Detection](#body-type-detection)
- [Outfit Scoring Engine](#outfit-scoring-engine)
- [AI-Powered Clothing Recognition](#ai-powered-clothing-recognition)
- [Personalized Outfit Suggestions](#personalized-outfit-suggestions)
- [Project Structure](#project-structure)
- [Installation and Setup](#installation-and-setup)
- [API Integration](#api-integration)
- [Current Limitations](#current-limitations)
- [Future Enhancements](#future-enhancements)
- [Author](#author)

---

## Overview

Choosing an outfit involves more than selecting clothes based on personal preference. Factors such as body proportions, colour combinations, skin tone, and the occasion can influence how an outfit looks.

Habitus addresses this problem by providing an interactive platform where users can:

- Create a personalized body avatar using physical measurements.
- Identify their approximate body shape through proportion-based analysis.
- Explore clothing combinations from a digital wardrobe.
- Evaluate outfits using a weighted rule-based scoring system.
- Upload clothing images for AI-powered identification.
- Discover personalized outfit combinations based on skin tone, body shape, and occasion.

The application is designed to make outfit selection more informed, interactive, and accessible.

## Problem Statement

Most conventional fashion recommendation platforms focus primarily on trending styles, product categories, or generic recommendations.

However, outfit suitability can vary depending on individual proportions, colour combinations, and the context in which the outfit is worn.

Habitus aims to bridge this gap by combining body proportion analysis, colour matching, occasion-based clothing rules, and AI-assisted clothing recognition into a single application.

## Key Features

### 1. Interactive Body Avatar

- Accepts user measurements including height, chest, waist, hips, and shoulder width.
- Provides adjustable measurement sliders.
- Displays measurements in both centimetres and inches.
- Generates a visual body representation using the HTML Canvas API.
- Updates the avatar dynamically whenever measurements change.
- Automatically detects the user's approximate body type.

### 2. Body Type Detection

Identifies five approximate body categories:

- Rectangle
- Triangle
- Inverted Triangle
- Oval
- Balanced

The classification is based on comparisons between chest, waist, hip, and shoulder measurements.

### 3. Digital Wardrobe

Allows users to construct outfits by selecting:

- Top wear.
- Bottom wear.
- Clothing colours.
- Custom colours through a colour picker.
- Occasion.

Available wardrobe categories dynamically change based on the selected gender profile.

### 4. Outfit Analysis and Scoring

Evaluates a selected outfit using multiple factors:

- Clothing compatibility with the selected wardrobe profile.
- Colour coordination.
- Occasion suitability.
- Body shape considerations.

Displays a score out of 100, a performance label, and explanations for the scoring decisions.

### 5. AI-Powered Clothing Recognition

Users can upload separate images of their top and bottom wear.

The backend sends these images to a vision-capable Groq model, which identifies:

- Clothing category.
- Clothing colour.
- Corresponding hexadecimal colour value.

The recognized information is returned to the frontend and passed into the existing outfit scoring engine.

### 6. Personalized Outfit Suggestions

Provides curated outfit combinations based on:

- Gender profile.
- Skin tone category.
- Body type.
- Selected occasion.

Users can explore suggested combinations and directly transfer a recommendation into their digital wardrobe using the **Try This Outfit** feature.

### 7. Occasion-Based Recommendations

Supports four occasions:

- Casual
- Formal
- Party
- Date

Each occasion uses its own clothing compatibility rules and curated outfit combinations.

### 8. Interactive User Interface

- Responsive page sections.
- Smooth scrolling and navigation.
- Animated headings and text.
- Dynamic content rendering.
- Interactive colour swatches and selection states.
- Image previews with upload and removal functionality.

---

## Application Workflow

Habitus follows two primary outfit analysis workflows.

### Workflow A: Manual Outfit Selection

1. The user enters body measurements and selects a skin tone.
2. The application generates a visual avatar and detects the body type.
3. The user selects a top, bottom, and their respective colours.
4. The user chooses an occasion.
5. The JavaScript scoring engine evaluates the outfit.
6. The application displays the final score, classification, and explanations.

### Workflow B: AI-Based Outfit Upload

1. The user uploads separate images of their top and bottom wear.
2. The frontend validates the required images and occasion.
3. Both images and the occasion are packaged into a `FormData` object.
4. The frontend sends an HTTP POST request to the Express backend.
5. The backend processes the uploaded images using Multer.
6. The images are converted into Base64 representations.
7. The Groq vision model identifies clothing categories and colours.
8. The backend returns structured JSON containing the recognized outfit information.
9. The frontend updates its outfit state using the returned information.
10. The same outfit scoring engine evaluates the recognized combination.

This approach allows both manually selected outfits and uploaded outfits to use a common evaluation system.

---

## Technical Architecture

Habitus follows a client-server architecture.

The frontend handles user interactions, avatar rendering, wardrobe management, outfit suggestions, and scoring.

The backend handles image uploads and communicates with the external AI service for clothing recognition.

### Architecture Overview

```text
                 USER
                   |
                   v
          HABITUS FRONTEND
          HTML / CSS / JavaScript
                   |
          +--------+---------+
          |                  |
          v                  v
    Manual Selection    Image Upload
          |                  |
          v                  v
    Outfit Scoring      FormData Request
    Engine                   |
          |                  v
          |             EXPRESS SERVER
          |                  |
          |               MULTER
          |                  |
          |                  v
          |             GROQ API
          |                  |
          |                  v
          |          AI CLOTHING ANALYSIS
          |                  |
          |                  v
          |             JSON RESPONSE
          |                  |
          +--------+---------+
                   |
                   v
             FINAL RESULT
                   |
                   v
          SCORE + EXPLANATIONS
```

### Frontend Responsibilities

- Managing user input and application state.
- Rendering the interactive avatar.
- Detecting body types.
- Managing wardrobe selections.
- Running the outfit scoring algorithm.
- Generating personalized outfit suggestions.
- Handling image previews and API requests.

### Backend Responsibilities

- Receiving uploaded clothing images.
- Validating required request fields.
- Processing images in memory.
- Communicating with the Groq API.
- Parsing the model response.
- Returning structured JSON to the frontend.
- Handling request and processing errors.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layouts |
| JavaScript (ES6+) | Application logic and interactions |
| HTML Canvas API | Dynamic avatar rendering |
| GSAP | Interface animations |
| ScrollTrigger | Scroll-based animations |
| ScrollSmoother | Smooth scrolling effects |
| SplitText | Character and word-level text animations |
| Node.js | Backend runtime |
| Express.js | REST API and server |
| Multer | Multipart image upload handling |
| Groq API | AI-powered clothing recognition |
| Llama 4 Scout | Vision-based clothing identification |
| dotenv | Environment variable management |
| CORS | Cross-origin frontend/backend communication |
| Render | Backend deployment |

---

## Body Type Detection

Habitus uses a rule-based classification approach to estimate body shape from four measurements:

- Chest (C)
- Waist (W)
- Hips (H)
- Shoulders (S)

The classification logic is implemented in `getBodyTypeOnly()`.

### Classification Rules

**1. Rectangle**

```javascript
Math.abs(C - W) < 10 &&
Math.abs(C - H) < 10
```

Chest, waist, and hip measurements are relatively close to one another.

**2. Inverted Triangle**

```javascript
(C > H + 12) || (S > H + 12)
```

Chest or shoulder measurements are significantly greater than hip measurements.

**3. Triangle**

```javascript
H > C + 12
```

Hip measurements are significantly greater than chest measurements.

**4. Oval**

```javascript
W > C && W > H
```

Waist measurement is greater than both chest and hip measurements.

**5. Balanced**

If none of the preceding conditions are satisfied, the application assigns the Balanced category.

The conditions are evaluated sequentially, meaning the first matching condition determines the classification.

### Dynamic Avatar Rendering

The avatar is drawn using the Canvas 2D rendering context.

Its dimensions are calculated from the user's measurements:

- Height determines the overall avatar height.
- Shoulder width determines the upper-body width.
- Chest circumference influences chest width.
- Waist circumference influences waist width.
- Hip circumference influences hip width.
- Skin tone determines the avatar's fill and stroke colour.

The silhouette is constructed using canvas paths, quadratic curves, and Bézier curves to create smoother body contours.

Whenever a measurement or skin tone changes, `drawAvatar()` redraws the avatar using the updated values.

---

## Outfit Scoring Engine

One of Habitus's core components is its deterministic outfit evaluation algorithm, implemented in `analyzeOutfit()`.

Instead of generating arbitrary scores, the algorithm applies predefined rules to evaluate an outfit across multiple styling factors.

### 1. Initial Score

Every complete outfit starts with:

```javascript
let score = 60;
```

The algorithm subsequently increases or decreases this score according to the outfit's characteristics.

### 2. Input Validation

Before scoring, the application checks whether the following information is available:

- Top wear type.
- Bottom wear type.
- Occasion.

If any required selection is missing, the function returns an incomplete result with a score of zero.

### 3. Gender-Based Clothing Compatibility

The application maintains separate sets of acceptable clothing categories for male and female profiles.

If the selected top does not belong to the corresponding category, the score decreases by 25 points.

Similarly, an incompatible bottom wear selection results in another 25-point deduction.

| Condition | Score Adjustment |
|---|---:|
| Incompatible top | -25 |
| Incompatible bottom | -25 |

These deductions are applied only when a gender profile has been selected.

### 4. Colour Compatibility

The application first identifies the colour family of each selected clothing item.

It uses a predefined collection of reference RGB colours and calculates a weighted Euclidean distance to identify the closest colour family.

The distance calculation is:

```javascript
distance = Math.sqrt(
    (rDiff * rDiff * 0.3) +
    (gDiff * gDiff * 0.59) +
    (bDiff * bDiff * 0.11)
);
```

The closest matching reference colour determines the colour family.

The algorithm then applies these rules:

| Condition | Score Adjustment |
|---|---:|
| At least one piece uses a neutral colour | +10 |
| Both pieces belong to the same colour family | +5 |
| Both pieces are non-neutral and belong to different colour families | -5 |

Neutral colours include:

- Black
- White
- Grey
- Beige

The neutral-colour bonus is applied only once, even when both pieces are neutral.

### 5. Occasion-Based Compatibility

Habitus evaluates clothing categories differently depending on the selected occasion.

**Formal**

- Suitable top: +10
- Suitable bottom: +10
- Unsuitable top: -12
- Unsuitable bottom: -12
- Red top: -6

Formal clothing categories include structured tops such as shirts, blazers, kurtis, and blouses, along with suitable bottoms such as trousers and skirts.

**Casual**

- Suitable top: +8
- Suitable bottom: +8

**Party**

- Suitable top: +6
- Suitable bottom: +6
- Red top, blazer, or skirt: +6
- Neutral monochromatic combination: -4

**Date**

- Suitable top: +6
- Suitable bottom: +6
- Red top: +5
- Both pieces non-neutral: -4

The acceptable clothing categories are maintained in predefined JavaScript Sets, making the rules easier to organize and evaluate.

### 6. Body Type-Based Adjustments

The algorithm further adjusts the score based on the detected body type.

| Body Type | Styling Condition | Adjustment |
|---|---|---:|
| Triangle | White or blue top, or blazer | +6 |
| Inverted Triangle | Neutral top with non-neutral bottom | +6 |
| Inverted Triangle | Hoodie as top wear | -4 |
| Oval | Matching top and bottom colours | +6 |
| Oval | Blazer as top wear | +6 |
| Rectangle | Different top and bottom colours | +4 |

These rules are designed to encourage combinations that create visual balance, structure, or definition.

### 7. Final Score Calculation

After all adjustments, the score is rounded and constrained to the range of 0–100.

```javascript
score = Math.max(
    0,
    Math.min(100, Math.round(score))
);
```

The final score is classified using the following thresholds:

| Score | Classification |
|---|---|
| 85–100 | Excellent |
| 70–84 | Good |
| 50–69 | Okay |
| 0–49 | Needs Work |

### 8. Explanation-Based Feedback

The scoring engine also maintains a `reasons` array.

Whenever a rule generates a relevant positive or negative explanation, it adds a corresponding message to this array.

For example:

- Neutral colours are generally easier to coordinate.
- Monochromatic combinations create a cleaner visual appearance.
- Structured tops can help balance certain body proportions.
- Two strong colours may require better coordination.

The final result contains:

```javascript
{
    score,
    label,
    reasons,
    bodyType
}
```

This allows the interface to display not only the numerical result but also the reasoning behind the evaluation.

**Important:** The scoring system is a heuristic styling model built using predefined rules. It is not a machine-learning model trained to predict fashion preferences, and its score should be understood as an application-generated styling assessment rather than an objective measurement of outfit quality.

---

## AI-Powered Clothing Recognition

Habitus integrates the Groq API to recognize clothing categories and colours from uploaded images.

### Backend Processing Pipeline

**Step 1: Image Upload**

The frontend sends two image files and the selected occasion using multipart form data.

```javascript
const formData = new FormData();

formData.append("topImage", topFile);
formData.append("bottomImage", bottomFile);
formData.append("occasion", occasion);
```

**Step 2: Express Request Handling**

The backend exposes the following endpoint:

```http
POST /analyse-outfit
```

Multer processes the uploaded files using memory storage.

```javascript
const upload = multer({
    storage: multer.memoryStorage()
});
```

This avoids requiring temporary image files on the server's filesystem.

**Step 3: Image Encoding**

The uploaded image buffers are converted into Base64 strings.

```javascript
const base64Top =
    topFile.buffer.toString('base64');

const base64Bottom =
    bottomFile.buffer.toString('base64');
```

**Step 4: AI Image Analysis**

The backend sends both images and a structured instruction prompt to the Groq API.

The model used is:

```text
meta-llama/llama-4-scout-17b-16e-instruct
```

The prompt instructs the model to identify:

- Top clothing type.
- Top colour in hexadecimal format.
- Bottom clothing type.
- Bottom colour in hexadecimal format.

It also requests a predefined JSON structure and asks the model to identify invalid clothing uploads.

**Step 5: Response Parsing**

The backend removes optional Markdown code fences from the model response and parses the resulting JSON.

If the model fails to identify valid clothing items, the backend returns an appropriate error response.

**Step 6: Frontend Integration**

The frontend receives the recognized information, updates its outfit state, and invokes the existing `updateFit()` function.

This reuses the same scoring engine without implementing a separate evaluation system for uploaded images.

### Expected API Response

```json
{
  "outfitData": {
    "top": {
      "type": "shirt",
      "color": "#4A7C59"
    },
    "bottom": {
      "type": "jeans",
      "color": "#000080"
    }
  },
  "occasion": "casual"
}
```

---

## Personalized Outfit Suggestions

The recommendation engine uses a collection of predefined outfit templates stored in `outfitTemplates`.

Each template contains:

- Gender category.
- Occasion.
- Outfit name.
- Top wear.
- Bottom wear.
- Colour combinations.
- Outfit description.

### Recommendation Process

1. The user selects a gender profile.
2. The selected skin tone is mapped into one of three groups: Light, Medium, or Dark.
3. The application detects the current body type.
4. Outfit templates are filtered according to gender and selected occasion.
5. The corresponding colour pairing is retrieved for the user's skin tone group.
6. Body type and skin tone feedback are generated.
7. The first three matching templates are displayed.

### Skin Tone Mapping

| Group | Reference Tones |
|---|---|
| Light | `#fdebd0`, `#f5cba7` |
| Medium | `#d4a574`, `#c4a882`, `#a0785a` |
| Dark | `#6f4e37`, `#3e2723` |

### Try This Outfit

The recommendation cards include an interactive feature that transfers the selected outfit directly into the digital wardrobe.

The `trySuggestedOutfit()` function:

1. Selects the recommended top.
2. Updates its colour.
3. Selects the recommended bottom.
4. Updates its colour.
5. Selects the corresponding occasion.
6. Runs the outfit evaluation.
7. Scrolls to the wardrobe section.

This connects the recommendation engine with the outfit analysis workflow.

---

## Project Structure

```text
checkthefit/
│
├── .vscode/
│
├── checkthefit-backend/       # Git submodule
│   ├── server.js
│   ├── package.json
│   └── .gitignore
│
├── fonts/
│   └── Kugile-Font/
│
├── images/
│
├── index.html                 # Main application interface
├── style.css                  # Application styling
├── script.js                  # Core application logic
├── hero-bg.js                 # Hero background effects
├── hero-tagline.js            # Hero tagline effects
│
├── .gitignore
└── .gitmodules
```

The backend is maintained as a separate Git repository and included in the frontend repository as a Git submodule.

---

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- A Groq API key
- A modern web browser

### 1. Clone the Repository

```bash
git clone --recurse-submodules https://github.com/git-it-ratan/checkthefit.git

cd checkthefit
```

If the repository was cloned without its submodules:

```bash
git submodule update --init --recursive
```

### 2. Configure the Backend

Navigate into the backend directory:

```bash
cd checkthefit-backend
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file:

```env
GROQ_API_KEY=your_groq_api_key
```

Start the backend:

```bash
node server.js
```

The backend runs on:

```text
http://localhost:3001
```

### 3. Configure the Frontend

Open the frontend `script.js` file and locate the API request inside `analyzeUploadedOutfit()`.

For local development, update the backend URL to:

```javascript
http://localhost:3001/analyse-outfit
```

The frontend can be served using VS Code Live Server or another static web server.

Open the application in your browser and start exploring Habitus.

---

## API Integration

### Outfit Analysis Endpoint

| Property | Value |
|---|---|
| Method | POST |
| Endpoint | `/analyse-outfit` |
| Content-Type | `multipart/form-data` |

**Request Parameters**

| Parameter | Type | Description |
|---|---|---|
| `topImage` | File | Image of top wear |
| `bottomImage` | File | Image of bottom wear |
| `occasion` | String | Selected occasion |

**Response**

Returns recognized clothing types, hexadecimal colours, and the selected occasion.

**HTTP Status Codes**

| Status | Description |
|---|---|
| 200 | Successful outfit recognition |
| 400 | Missing required request fields |
| 422 | Invalid or unrecognized clothing images |
| 500 | Server-side processing error |

---

## Current Limitations

- Body type classification uses predefined measurement thresholds and is intended as an approximation.
- Outfit scoring relies on manually defined styling rules rather than a trained fashion recommendation model.
- Outfit suggestions come from a curated collection of templates.
- AI recognition depends on the external Groq API and network availability.
- AI-generated clothing classifications and colour estimates may not always be accurate.
- The current application does not include persistent user accounts or a saved wardrobe database.

---

## Future Enhancements

Potential areas for further development include:

- Expanding the outfit template collection with more clothing categories and combinations.
- Improving body proportion analysis and avatar customization.
- Introducing persistent user profiles and saved wardrobes.
- Adding more detailed outfit analysis and colour coordination rules.
- Supporting additional occasions, styles, and clothing preferences.
- Improving image recognition and handling of ambiguous clothing uploads.
- Proactive outfit recommendation engine: generate and rank outfit combinations automatically using permutation-based scoring across the wardrobe.
- Shopping link analysis: paste a product link from any online store and check whether it suits your body type before you buy (shown as "Coming Soon" on the site).
- Use skin tone directly in the fit score (it currently drives the suggestions engine).
- More garment categories (outerwear, footwear, accessories).
- Saved profiles and wardrobes.

---

## Author

**Ratan Donakonda**

Computer Science and Engineering Student | Full-Stack Development Enthusiast

- GitHub: [https://github.com/git-it-ratan](https://github.com/git-it-ratan)
- Portfolio: [https://git-it-ratan.github.io/portfolio/](https://git-it-ratan.github.io/portfolio/)

Habitus is an individually developed project.

---

*Habitus — Know your fit. Own the room.*