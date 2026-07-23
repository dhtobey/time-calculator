/* ============================================================
   Cyber Ready Professionals — Where Your Week Goes
   Shared client configuration.

   NOTE: study-time parameters (Carnegie base, mastery gap,
   online increment) deliberately do NOT live here. They live
   server-side in Code.gs so that (a) they can be tuned without
   redeploying this page and (b) a respondent cannot read the
   formula and back-fit their entries to a comfortable number.
   ============================================================ */

const API_URL = "https://script.google.com/macros/s/AKfycbxPhUtJtPmwXd550IUuRIFVQy9imMQ2BZO7z8p_Wt1otqnk4C4yMxJqpLaukRLK8g28/exec";

const ACTIVITIES = [
  { id:"work",      label:"Work",                   note:"Paid employment, including side work",   color:"#4A6572" },
  { id:"sleep",     label:"Sleep",                  note:"Seven hours a night is forty-nine a week",color:"#2F4858" },
  { id:"eat",       label:"Eat",                    note:"Cooking, eating, cleaning up",           color:"#7A9E9F" },
  { id:"personal",  label:"Personal care",          note:"Showering, dressing, grooming",          color:"#A9A29B" },
  { id:"commute",   label:"Commute and travel",     note:"To work, to campus, to everywhere",      color:"#8C7A6B" },
  { id:"household", label:"Household",              note:"Chores, errands, repairs, caregiving",   color:"#6E7B8B" },
  { id:"family",    label:"Family and relationships",note:"Time given to people who count on you", color:"#B57F86" },
  { id:"exercise",  label:"Exercise",               note:"Deliberate physical activity",           color:"#86A873" },
  { id:"fun",       label:"Fun and screens",        note:"Gaming, streaming, scrolling, going out",color:"#9B8AA6" },
  { id:"other",     label:"Other",                  note:"Faith, volunteering, anything unlisted", color:"#C4C0BA" }
];

const SEGMENT_COLORS = {
  "Class time":                "#1E2628",
  "Study — baseline":          "#EB8037",
  "Study — mastery gap":       "#F6B77E",
  "Study — no live support":   "#C9A227"
};

const READINESS_LABELS = {
  novice:     "Novice",
  beginner:   "Beginner",
  proficient: "Proficient",
  competent:  "Competent",
  master:     "Master"
};

const MODALITY_LABELS = {
  inperson:     "In person",
  online_sync:  "Online, with scheduled live sessions",
  online_async: "Online, fully self-paced"
};

const BANDS = ["Far Below Norm","Below Norm","Within Norm","Above Norm","Far Above Norm"];

/* POST helper.
   Content-Type is text/plain on purpose: it keeps the request
   "simple" under CORS, so the browser skips the preflight that
   Apps Script cannot answer. */
async function api(action, payload){
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(Object.assign({ action }, payload || {}))
  });
  const data = await res.json();
  if (!data.ok) throw new Error(data.error || "Request failed");
  return data.result;
}
