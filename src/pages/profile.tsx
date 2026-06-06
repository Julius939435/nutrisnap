import type { ChangeEvent, FormEvent } from "react";
import { useEffect, useMemo, useState } from "react";
import Button from "@/components/Button";
import Card from "@/components/Card";
import DisclaimerBox from "@/components/DisclaimerBox";
import Layout from "@/components/Layout";
import NutritionSummary from "@/components/NutritionSummary";
import styles from "@/styles/Profile.module.css";
import type {
  ActivityLevel,
  DietaryPreference,
  Gender,
  HealthGoal,
  PreferredCookingTime,
  UserProfile
} from "@/types";
import { calculateNutritionTargets } from "@/utils/nutrition";
import { getProfile, saveProfile } from "@/utils/storage";

const defaultProfile: UserProfile = {
  name: "",
  age: 25,
  gender: "Prefer not to say",
  heightCm: 170,
  weightKg: 70,
  activityLevel: "Moderate",
  healthGoal: "Balanced health",
  dietaryPreference: "None",
  allergies: "",
  preferredCookingTime: "15-30 minutes"
};

const activityLevels: ActivityLevel[] = ["Low", "Moderate", "High"];
const healthGoals: HealthGoal[] = ["Fat loss", "Muscle gain", "Maintain weight", "Balanced health"];
const dietaryPreferences: DietaryPreference[] = [
  "None",
  "Vegetarian",
  "High protein",
  "Low carb",
  "Budget friendly"
];
const genders: Gender[] = ["Female", "Male", "Non-binary", "Prefer not to say"];
const cookingTimes: PreferredCookingTime[] = ["Under 15 minutes", "15-30 minutes", "30-60 minutes"];

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [hasSaved, setHasSaved] = useState(false);

  useEffect(() => {
    const storedProfile = getProfile();

    if (storedProfile) {
      setProfile(storedProfile);
      setHasSaved(true);
    }
  }, []);

  const targets = useMemo(() => calculateNutritionTargets(profile), [profile]);

  function updateTextField(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setProfile((current) => ({ ...current, [name]: value }));
  }

  function updateNumberField(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setProfile((current) => ({ ...current, [name]: Number(value) }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveProfile(profile);
    setHasSaved(true);
  }

  return (
    <Layout title="NutriSnap | Profile">
      <div className="page-shell">
        <h1 className="page-title">Personal Health Profile</h1>
        <p className="page-lead">
          This profile lets the prototype estimate broad nutrition targets and explain why some recipes are
          recommended. The calculation is intentionally simple for a student assignment prototype.
        </p>

        <div className={styles.profileLayout}>
          <Card>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" onChange={updateTextField} value={profile.name} />
                </div>
                <div className="field">
                  <label htmlFor="age">Age</label>
                  <input
                    id="age"
                    min="13"
                    name="age"
                    onChange={updateNumberField}
                    type="number"
                    value={profile.age}
                  />
                </div>
                <div className="field">
                  <label htmlFor="gender">Gender</label>
                  <select
                    id="gender"
                    onChange={(event) =>
                      setProfile((current) => ({ ...current, gender: event.target.value as Gender }))
                    }
                    value={profile.gender}
                  >
                    {genders.map((gender) => (
                      <option key={gender}>{gender}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="heightCm">Height in cm</label>
                  <input
                    id="heightCm"
                    min="100"
                    name="heightCm"
                    onChange={updateNumberField}
                    type="number"
                    value={profile.heightCm}
                  />
                </div>
                <div className="field">
                  <label htmlFor="weightKg">Weight in kg</label>
                  <input
                    id="weightKg"
                    min="30"
                    name="weightKg"
                    onChange={updateNumberField}
                    type="number"
                    value={profile.weightKg}
                  />
                </div>
                <div className="field">
                  <label htmlFor="activityLevel">Activity level</label>
                  <select
                    id="activityLevel"
                    onChange={(event) =>
                      setProfile((current) => ({
                        ...current,
                        activityLevel: event.target.value as ActivityLevel
                      }))
                    }
                    value={profile.activityLevel}
                  >
                    {activityLevels.map((level) => (
                      <option key={level}>{level}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="healthGoal">Health goal</label>
                  <select
                    id="healthGoal"
                    onChange={(event) =>
                      setProfile((current) => ({ ...current, healthGoal: event.target.value as HealthGoal }))
                    }
                    value={profile.healthGoal}
                  >
                    {healthGoals.map((goal) => (
                      <option key={goal}>{goal}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="dietaryPreference">Dietary preference</label>
                  <select
                    id="dietaryPreference"
                    onChange={(event) =>
                      setProfile((current) => ({
                        ...current,
                        dietaryPreference: event.target.value as DietaryPreference
                      }))
                    }
                    value={profile.dietaryPreference}
                  >
                    {dietaryPreferences.map((preference) => (
                      <option key={preference}>{preference}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="preferredCookingTime">Preferred cooking time</label>
                  <select
                    id="preferredCookingTime"
                    onChange={(event) =>
                      setProfile((current) => ({
                        ...current,
                        preferredCookingTime: event.target.value as PreferredCookingTime
                      }))
                    }
                    value={profile.preferredCookingTime}
                  >
                    {cookingTimes.map((time) => (
                      <option key={time}>{time}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="allergies">Allergies or restricted foods</label>
                  <textarea
                    id="allergies"
                    name="allergies"
                    onChange={updateTextField}
                    placeholder="Example: peanuts, shellfish, pork"
                    value={profile.allergies}
                  />
                </div>
              </div>
              <div className={`actions ${styles.formActions}`}>
                <Button type="submit">Save profile</Button>
                <Button href="/pantry" variant="secondary">
                  Continue to pantry scan
                </Button>
              </div>
              {hasSaved ? <p className={styles.savedState}>Profile saved to localStorage.</p> : null}
            </form>
          </Card>

          <div className="grid">
            <Card>
              {hasSaved ? (
                <NutritionSummary
                  calories={targets.calories}
                  carbs={targets.carbs}
                  fat={targets.fat}
                  note="These values are estimates only and are used to demonstrate the recommendation workflow."
                  protein={targets.protein}
                  title="Estimated daily nutrition targets"
                />
              ) : (
                <div>
                  <h2 className="section-title">Estimated targets appear after saving</h2>
                  <p className="muted">
                    Save the profile to calculate daily calories, protein, carbs, and fat for the prototype.
                  </p>
                </div>
              )}
            </Card>
            <DisclaimerBox />
            <Card compact>
              <h3>AI design note</h3>
              <p className={styles.estimateNote}>
                In a real system, these targets would need validation with nutrition experts, safety limits,
                and clear warnings for users with medical or eating-related concerns.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
