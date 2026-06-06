# NutriSnap

NutriSnap is a polished front-end prototype for a university Foundation of AI product design assignment. It demonstrates an AI-powered nutrition and meal planning assistant that starts from food users already have at home.

## Assignment Purpose

The project is designed to show a feasible AI product concept, user workflow, data strategy, evaluation thinking, and responsible AI design. It does not use real AI models, paid APIs, API keys, or a backend database.

## Short Description

NutriSnap helps users create a health profile, simulate pantry food recognition, receive explainable recipe recommendations, build a weekly menu, and generate a shopping list based on missing ingredients.

## Key Features

- Personal health profile with estimated daily nutrition targets.
- Mock AI pantry scan using sample ingredients.
- Editable pantry with quantity, category, and expiry status.
- Recipe recommendation scoring using clear prototype rules.
- Weekly menu saved in localStorage.
- Shopping list generated from selected recipes and existing pantry items.
- Dedicated AI Development & Evaluation page.
- Dedicated Ethics & Safety page.
- Pitch page for a short assignment presentation.

## Pages Included

- `/` Home page
- `/profile` Personal health profile
- `/pantry` Pantry and mock food scan
- `/recipes` Recipe recommendations
- `/menu` Weekly menu
- `/shopping-list` Shopping list
- `/ai-plan` AI Development & Evaluation
- `/ethics` Ethics & Safety
- `/pitch` About / pitch page

## Technology Stack

- Next.js with Pages Router
- TypeScript
- React functional components
- CSS Modules and simple global CSS
- localStorage for saved profile, pantry, weekly menu, and purchased shopping status
- No backend database
- No paid APIs
- No API keys
- No complex UI library

## How to Install

```bash
npm install
```

## How to Run

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Mock AI Explanation

This prototype uses mock data to simulate AI features. It does not perform real medical diagnosis, real image recognition, or automated dietary prescription.

Simulated AI functions include:

- Mock food scanning from sample pantry data.
- Recipe recommendation scoring based on pantry match, health goal, dietary preference, cooking time, use-soon ingredients, and budget preference.
- Nutrition target calculation using a simple estimate.
- Missing ingredient detection for shopping list generation.
- Responsible AI warnings and transparent recommendation explanations.

## Data Strategy Summary

A real NutriSnap system would require:

- User profile data.
- Food image data.
- Ingredient labels.
- Recipe ingredient data.
- Nutrition database values.
- User feedback and correction data.

Possible sources could include Food-101 style public image datasets, USDA FoodData Central style nutrition databases, open recipe datasets, and user-corrected pantry records collected with consent.

## Evaluation Plan Summary

Useful evaluation metrics include:

- Ingredient recognition accuracy.
- False positive and false negative rates for food recognition.
- Ingredient quantity estimation error.
- Recipe recommendation relevance rating.
- Nutrition target alignment.
- Shopping list accuracy.
- User satisfaction score.

Validation should compare AI-detected pantry items with human-labelled ingredients, test across different dietary backgrounds, monitor recommendation errors, and improve underrepresented food categories.

## Ethics and Responsible AI Considerations

NutriSnap includes specific ethics coverage for:

- Eating disorder risk.
- Medical boundaries.
- Privacy and data protection.
- Bias in cultural food recognition.
- Inclusivity and accessibility.
- Low-income users and affordability.
- Security risks.
- Human oversight.
- Responsible deployment.

The prototype uses supportive language, transparent explanations, user correction, and clear disclaimers to show how responsible AI design could be integrated.

## Future Improvements

- Add real image recognition with user confirmation.
- Integrate a verified nutrition database.
- Add culturally diverse recipe datasets.
- Improve quantity estimation.
- Add allergy safety checks.
- Add richer feedback loops for recommendation quality.
- Test with users from different dietary, cultural, and budget backgrounds.

## Disclaimer

NutriSnap provides general nutrition suggestions only and does not replace medical advice from doctors or registered dietitians.

This prototype uses mock data to simulate AI features. It does not perform real medical diagnosis, real image recognition, or automated dietary prescription.
