/* ICEberg condition cards.

   TO CHANGE A CARD: open this file on GitHub, click the pencil, search for the condition,
   edit the words between the "quotes", then Commit. The site updates in a few minutes.
   Keep every quote, comma and bracket. If a card stops showing, one of those is missing:
   open History on this file and restore the last version.

   WHEN A GUIDELINE CHANGES:
   1. Find it in GUIDES below. Update its name, year and link, and set checked to today.
   2. Search this file for its short key (such as "htn-canada") to find every card that uses it.
   3. Fix those cards.
   To see what is due for a look, add ?review to the site address:
   mikejkmin.github.io/ice-navigator/?review#ice/conditions

   A CARD:
     tab       which tab it sits under (names are in TABS). Cards show in the order they appear here
     short     optional shorter name to show
     words     extra words that search should find
     spot, start, or, refer, remember     the five lines you always see
     drugs     rows behind More: ["when", "drug and dose", "note"]
     check, tell, watch, referMore, spotMore     lists behind More
     other     extra small boxes behind More: [["title", ["line", "line"]]]
     tables    extra tables behind More: [["title", [["cell", "cell"]]]]
     links     Open buttons: ids from the ICE Shelf list
     sources   keys from GUIDES

   TO ADD A CARD: copy a whole card, from its name to its closing "}," and change it. */

var TABS = ["Infections", "Skin", "Eyes, ears, nose & mouth", "Lungs", "Heart", "Muscles, joints & pain", "Blood & kidney", "Hormones & women's health", "Safety"];

/* checked = the last day someone confirmed this is still the newest version. Empty = not confirmed yet. */
var GUIDES = {

  /* BC */
  "bc-asthma": {name: "BC Guidelines: asthma (2023)", url: "https://www2.gov.bc.ca/gov/content/health/practitioner-professional-resources/bc-guidelines/asthma", checked: "2026-12-26"},
  "bc-copd": {name: "BC Guidelines: COPD (2024)", url: "https://www2.gov.bc.ca/gov/content/health/practitioner-professional-resources/bc-guidelines/copd", checked: "2026-12-26"},
  "bc-ckd": {name: "BC Guidelines: chronic kidney disease (2025)", url: "https://www2.gov.bc.ca/assets/gov/health/practitioner-pro/bc-guidelines/bcguidelines_ckd_full_guideline.pdf", checked: "2026-12-26"},
  "bc-tobacco": {name: "BC Guidelines: tobacco use disorder (2024)", url: "https://www2.gov.bc.ca/gov/content/health/practitioner-professional-resources/bc-guidelines/tobacco-use-disorder", checked: "2026-12-26"},
  "bc-iron": {name: "BC Guidelines: iron deficiency (2019)", url: "https://www2.gov.bc.ca/gov/content/health/practitioner-professional-resources/bc-guidelines/iron-deficiency", checked: "2026-12-26"},
  "bc-b12": {name: "BC Guidelines: vitamin B12 and folate (2023)", url: "https://www2.gov.bc.ca/gov/content/health/practitioner-professional-resources/bc-guidelines/vitamin-b12", checked: "2026-12-26"},
  "bc-warfarin": {name: "BC Guidelines: warfarin (2023)", url: "https://www2.gov.bc.ca/assets/gov/health/practitioner-pro/bc-guidelines/doctorsbc-warfarin-guideline_v5.pdf", checked: "2026-12-26"},
  "bc-vte": {name: "BC Guidelines: venous thromboembolism (2024)", url: "https://www2.gov.bc.ca/gov/content/health/practitioner-professional-resources/bc-guidelines/venousthrombembolism", checked: "2026-12-26"},
  "bc-af": {name: "BC Guidelines: atrial fibrillation (2023)", url: "https://www2.gov.bc.ca/gov/content/health/practitioner-professional-resources/bc-guidelines/atrial-fibrillation", checked: "2026-12-26"},
  "bc-doac": {name: "BC Guidelines: apixaban, rivaroxaban and similar (updated 2024)", url: "https://www2.gov.bc.ca/assets/gov/health/practitioner-pro/bc-guidelines/bcguidelines-doac-guideline_2024-v3.pdf", checked: "2026-12-26"},
  "bc-hf": {name: "BC Guidelines: heart failure (2023)", url: "https://www2.gov.bc.ca/gov/content/health/practitioner-professional-resources/bc-guidelines/heart-failure-chronic", checked: "2026-12-26"},
  "bc-macs": {name: "BC minor ailments and contraception list (Oct 2026)", url: "https://www2.gov.bc.ca/minorailments", checked: "2026-12-26"},
  "bccdc-schedules": {name: "BCCDC immunization schedules (Sept 2026)", url: "", checked: ""},
  "bccdc-pcv20": {name: "BCCDC PCV20 page (April 2026)", url: "https://www.bccdc.ca/resource-gallery/Documents/Guidelines%20and%20Forms/Guidelines%20and%20Manuals/Epid/CD%20Manual/Chapter%202%20-%20Imms/Part4/PCV20.pdf", checked: "2026-12-26"},
  "bc-rsv": {name: "BC RSV vaccine program (fall 2026)", url: "https://www2.gov.bc.ca/gov/content/health/managing-your-health/immunizations/rsv-immunization-program", checked: "2026-12-26"},
  "bccdc-uti": {name: "BCCDC UTI tool (June 2026)", url: "https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/STI/Med%20Handouts/Care%20and%20Treatment%20Plan%20-%20UTI.pdf", checked: "2026-12-26"},
  "bccdc-naloxone": {name: "Toward the Heart SAVE ME steps, BCCDC", url: "", checked: ""},
  "tl-135": {name: "BC Therapeutics Letter 135", url: "", checked: ""},
  "tl-153": {name: "UBC Therapeutics Letter 153", url: "", checked: ""},
  "bc-pad-acne": {name: "BC Provincial Academic Detailing: acne (2026)", url: "https://www2.gov.bc.ca/assets/gov/health/practitioner-pro/provincial-academic-detailing-service/bc_pad_2026_acne_medications_handout_march_2026.pdf", checked: "2026-12-26"},
  "bc-pad-gout": {name: "BC Provincial Academic Detailing: gout (2026)", url: "", checked: ""},
  "bc-pharmacare-smoking": {name: "BC PharmaCare smoking cessation", url: "", checked: ""},
  "ecbc": {name: "Emergency Care BC", url: "", checked: ""},
  "ecbc-cap": {name: "Emergency Care BC: pneumonia (2020)", url: "", checked: ""},
  "healthlinkbc": {name: "HealthLinkBC", url: "", checked: ""},
  "hlbc-mife": {name: "HealthLinkBC: Mifegymiso", url: "https://www.healthlinkbc.ca/medications/medication/mifegymiso-200mcg200mg-tablet/02444038", checked: "2026-12-26"},
  "vch-ssti": {name: "Vancouver Coastal Health ASPIRES cellulitis table", url: "", checked: ""},
  "island-vte": {name: "Island Health VTE prevention", url: "", checked: ""},

  /* Canada */
  "htn-canada": {name: "Hypertension Canada: primary care guideline (2025)", url: "https://hypertension.ca/guidelines/treatment", checked: "2026-12-26"},
  "htn-card": {name: "Hypertension Canada pocket card (March 2026)", url: "https://hypertension.ca/wp-content/uploads/2026/06/1.-Clinician-pocket-card_March-18-2026.pdf", checked: "2026-12-26"},
  "ccs-lipids": {name: "Canadian Cardiovascular Society: lipids (2021)", url: "https://ccs.ca/guidelines-and-clinical-practice-update-library/", checked: "2026-12-26"},
  "ccs-hf": {name: "Canadian Cardiovascular Society: heart failure (2021)", url: "https://ccs.ca/guidelines-and-clinical-practice-update-library/", checked: "2026-12-26"},
  "ccs-hf-over40": {name: "Canadian Cardiovascular Society: heart failure, ejection fraction over 40% (2025)", url: "https://ccs.ca/wp-content/uploads/2026/04/CCS_Pocket_Guide_HFnrEF_ENG.pdf", checked: "2026-12-26"},
  "diabetes-canada": {name: "Diabetes Canada: type 2 drugs (2024)", url: "https://guidelines.diabetes.ca/cpg/chapter-13-2024-update", checked: "2026-12-26"},
  "opioid-2024": {name: "Canadian opioid prescribing guideline (2024)", url: "https://npc.healthsci.mcmaster.ca/wp-content/uploads/2024/06/2024-Opioid-Prescribing-Guideline-Web.pdf", checked: "2026-12-26"},
  "opioid-manager": {name: "Opioid Manager (McMaster)", url: "", checked: ""},
  "cts-asthma": {name: "Canadian Thoracic Society: asthma (2021)", url: "https://cts-sct.ca/wp-content/uploads/2022/01/Corrected-Ver_2021_CTS_CPG-DiagnosisManagement_Asthma.pdf", checked: "2026-12-26"},
  "cts-copd": {name: "Canadian Thoracic Society: COPD (2023)", url: "", checked: ""},
  "ammi-duration": {name: "AMMI Canada: how long to give antibiotics (2021)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9615468", checked: "2026-12-26"},
  "cps": {name: "CPS chapter for this condition, through student notes (Dec 2026)", url: "", checked: ""},
  "medsask-uti": {name: "medSask cystitis form (BCPhA, 2023)", url: "", checked: ""},
  "paeds-lice": {name: "Canadian Paediatric Society: head lice and scabies", url: "https://cps.ca/en/documents/position/head-lice", checked: "2026-12-26"},
  "paeds-aom": {name: "Canadian Paediatric Society: ear infection", url: "https://cps.ca/en/documents/position/acute-otitis-media", checked: "2026-12-26"},
  "paeds-strep": {name: "Canadian Paediatric Society: strep throat (2021)", url: "", checked: ""},
  "paeds-oe": {name: "Canadian Paediatric Society: otitis externa", url: "", checked: ""},
  "cfp-aom": {name: "Canadian Family Physician: ear infection (2022)", url: "", checked: ""},
  "cfp-nails": {name: "Canadian Family Physician: nail fungus (2019)", url: "", checked: ""},
  "cadth-efina": {name: "Canadian drug review of efinaconazole", url: "", checked: ""},
  "sinusitis-ca": {name: "Canadian rhinosinusitis guideline (2011)", url: "", checked: ""},
  "ab-sinusitis": {name: "Alberta sinusitis pathway", url: "", checked: ""},
  "cmaj-oe": {name: "CMAJ: otitis externa (2026)", url: "https://www.cmaj.ca/content/198/25/E977", checked: "2026-12-26"},
  "cmaj-dryeye": {name: "CMAJ: dry eye disease (2014)", url: "", checked: ""},
  "cmaj-mtx": {name: "CMAJ: low-dose methotrexate (2019)", url: "", checked: ""},
  "mtx-ca": {name: "Canadian methotrexate recommendations (2010)", url: "", checked: ""},
  "cmaj-bv": {name: "CMAJ: bacterial vaginosis (2024)", url: "", checked: ""},
  "cmaj-ec": {name: "CMAJ: emergency contraception", url: "", checked: ""},
  "acne-ca": {name: "Canadian acne guideline (2016)", url: "", checked: ""},
  "phac-herpes": {name: "Canadian genital herpes guide", url: "https://www.canada.ca/en/public-health/services/infectious-diseases/sexual-health-sexually-transmitted-infections/canadian-guidelines/herpes-simplex-virus/treatment-follow-up.html", checked: "2026-12-26"},
  "sogc-contra": {name: "SOGC contraception consensus", url: "", checked: ""},
  "sogc-vag": {name: "SOGC vaginitis guideline", url: "", checked: ""},
  "sogc-ma": {name: "SOGC medical abortion guideline", url: "", checked: ""},
  "cpha-ma": {name: "CPhA medical abortion dispensing guide", url: "", checked: ""},
  "cpha-missed": {name: "CPhA: missed contraceptive doses", url: "https://www.pharmacists.ca/cpha-ca/assets/File/education-practice-resources/SRH/SRH_Contraceptive_missed_doses_EN.pdf", checked: "2026-12-26"},
  "uoft-vag": {name: "University of Toronto vaginitis teaching slides", url: "", checked: ""},
  "rxfiles-asthma": {name: "RxFiles asthma action plan", url: "", checked: ""},
  "rxfiles-strep": {name: "RxFiles pharyngitis chart", url: "", checked: ""},
  "thrombosis-inr": {name: "Thrombosis Canada: out-of-range INR", url: "", checked: ""},
  "deprescribing": {name: "Deprescribing.org PPI algorithm", url: "", checked: ""},
  "hc-citalopram": {name: "Health Canada citalopram notice (2012), dose limit only", url: "", checked: ""},
  "hc-nsaid": {name: "Health Canada: NSAIDs from 20 weeks of pregnancy (2021)", url: "https://recalls-rappels.canada.ca/en/alert-recall/labelling-update-regarding-use-non-steroidal-anti-inflammatory-drugs-nsaids-beyond-20", checked: "2026-12-26"},
  "sinai-ssti": {name: "Sinai Health (Toronto) cellulitis summary", url: "", checked: ""},
  "ahs-cdi": {name: "Alberta Health Services C. difficile pathway", url: "", checked: ""},
  "pei-cdi": {name: "Health PEI C. difficile guideline (2023)", url: "", checked: ""},

  /* Other countries, used where no Canadian one covered it */
  "ats-cap": {name: "American Thoracic Society: pneumonia (2019 and 2025)", url: "", checked: ""},
  "idsa-cdi": {name: "IDSA/SHEA C. difficile (2017, 2021 update)", url: "", checked: ""},
  "iwgdf": {name: "IWGDF/IDSA diabetic foot infection (2023)", url: "", checked: ""},
  "oviva": {name: "OVIVA trial (NEJM 2019)", url: "", checked: ""},
  "nice-impetigo": {name: "NICE NG153: impetigo", url: "", checked: ""},
  "hivgov-thrush": {name: "HIV.gov candidiasis guideline, fluconazole dose only", url: "", checked: ""},
  "acr-gout": {name: "American College of Rheumatology: gout (2020)", url: "", checked: ""},
  "aafp-ankle": {name: "American Family Physician: ankle sprains (2012, 2025)", url: "", checked: ""},
  "aafp-thyroid": {name: "American Family Physician: thyroid (2021)", url: "", checked: ""},
  "kdigo-anemia": {name: "KDIGO: anemia in kidney disease (2026)", url: "", checked: ""},
  "sodium-reviews": {name: "Published hyponatremia reviews (CJASN, UCSF handbook)", url: "", checked: ""},
  "student-notes": {name: "Student notes", url: "", checked: ""}
};

var CARDS = {

/* ======== Infections ======== */

  "Urinary tract infection": {
    tab: "Infections",
    words: "Lower vs upper, when to refer",
    spot: "Burning, going often, urgent. No fever",
    start: "Nitrofurantoin 100 mg twice a day × 5 days, with food",
    or: "TMP-SMX DS twice a day × 3 days, or fosfomycin 3 g once",
    refer: "Fever, flank pain, male, pregnant, or first UTI ever",
    remember: "Nitrofurantoin only works in the bladder, never for a kidney infection",
    drugs: [
      ["First", "Nitrofurantoin (MacroBID) 100 mg twice a day × 5 days", "With food"],
      ["Other", "TMP-SMX 160/800 mg twice a day × 3 days", "Not with a sulfa allergy, warfarin or methotrexate, or if used in the last 3 months"],
      ["Other", "Fosfomycin 3 g once, in ½ cup cold water", "More stomach upset"]
    ],
    referMore: [
      "Symptoms for 7 days or more, or over 3 UTIs a year",
      "Fever, chills, flank or back pain, nausea or vomiting",
      "Vaginal discharge or itch, or a lot of blood in the urine",
      "Male, pregnant, under 16, in long-term care, or breastfeeding a baby under 1 month",
      "First UTI ever, or another one in the last month",
      "CrCl under 60, catheter, kidney stones, spinal cord injury, immunocompromised, poorly controlled diabetes"
    ],
    check: [
      "Better in 48 to 72 hours",
      "Fever, or no better: refer"
    ],
    tell: [
      "Finish all 5 days",
      "Drink fluids, pee after sex"
    ],
    watch: [
      "TMP-SMX with an ACE inhibitor, ARB or spironolactone: potassium can rise",
      "No nitrofurantoin if CrCl is under 30, or from 38 weeks of pregnancy. BCCDC also avoids it in the elderly",
      "Nitrofurantoin and fosfomycin don’t treat a kidney infection",
      "No urine culture for a simple UTI, and none after it clears",
      "Second choice varies: BCCDC and BC Therapeutics Letter 135 put fosfomycin ahead of TMP-SMX"
    ],
    links: ["bugs", "antibiogram", "cps", "medsask"],
    sources: ["cps", "medsask-uti", "bccdc-uti", "ammi-duration", "tl-135", "bc-macs"]
  },

  "Group A strep pharyngitis": {
    tab: "Infections",
    short: "Strep throat",
    words: "Sore throat, Centor score",
    spot: "Sudden sore throat, fever, tender neck nodes, no cough",
    start: "Adult: penicillin V 600 mg twice a day × 10 days",
    or: "Child: amoxicillin. Mild rash only: cephalexin 500 mg twice a day. Anaphylaxis or severe skin reaction: clindamycin",
    refer: "Drooling, trouble breathing, or one side swollen",
    remember: "Cough and runny nose means viral. Swab at a score of 3 or more",
    drugs: [
      ["Adult", "Penicillin V 600 mg twice a day × 10 days", "Narrow, cheap, no resistance"],
      ["Child", "Amoxicillin 50 mg/kg once a day × 10 days, up to 1 g", "Tastes better"],
      ["Severe allergy", "Azithromycin × 5 days, or clindamycin 300 mg three times a day × 10 days", "Resistance is rising"],
      ["Pain", "Acetaminophen or ibuprofen", "Everyone"]
    ],
    check: [
      "Better in 2 to 3 days on an antibiotic",
      "Fever gone by day 5 even without one"
    ],
    tell: [
      "Home until 24 hours on the antibiotic",
      "Finish all 10 days",
      "Salt water gargle, soft food"
    ],
    watch: [
      "Score 1 each: fever, no cough, tender neck nodes, tonsil pus, age 3 to 14. Minus 1 if 45 or older",
      "Negative rapid test: adults stop there, children get a culture",
      "No tetracyclines, TMP-SMX or ciprofloxacin"
    ],
    links: ["bugs", "antibiogram", "cps", "pedmed"],
    sources: ["rxfiles-strep", "paeds-strep"]
  },

  "Herpesvirus infections": {
    tab: "Infections",
    short: "Herpes & shingles",
    words: "Cold sores, genital, shingles",
    spot: "Tingling, then clustered blisters. Shingles stays on one side",
    start: "Cold sore: valacyclovir 2 g twice a day × 1 day",
    or: "Shingles: valacyclovir 1 g three times a day × 7 days, within 72 hours",
    refer: "Near the eye, immunocompromised, widespread, or pregnant",
    remember: "Start at the first tingle. Creams barely help",
    drugs: [
      ["Cold sore", "Valacyclovir 2 g twice a day × 1 day, or famciclovir 1500 mg once", "At the first tingle"],
      ["Genital, first time", "Valacyclovir 1 g twice a day × 10 days", "Repeat: 500 mg twice a day × 3 days"],
      ["Shingles", "Valacyclovir 1 g or famciclovir 500 mg three times a day × 7 days", "Within 72 hours"],
      ["Often", "Valacyclovir 500 mg a day", "Cold sores over 4 a year, genital over 6. Genital over 9: 1 g a day"]
    ],
    check: [
      "Sores crust in days",
      "Shingles heals in 2 to 4 weeks"
    ],
    tell: [
      "Don’t touch, wash hands",
      "Sunscreen on the lips",
      "Can spread with no sores"
    ],
    watch: [
      "BC pharmacists can prescribe for cold sores and shingles, not genital herpes",
      "Shingles on the nose or near the eye is urgent",
      "Shingles pain can last months, treat it early",
      "Lower antiviral doses in kidney disease",
      "Shingrix still helps after shingles"
    ],
    links: ["cps", "bugs", "medsask", "lexi"],
    sources: ["phac-herpes", "student-notes"]
  },

  "Community-acquired pneumonia": {
    tab: "Infections",
    short: "Pneumonia",
    words: "Where to treat, severity",
    spot: "Fever, cough, fast breathing, crackles",
    start: "Amoxicillin 500 mg three times a day × 5 days, or 1 g for high dose",
    or: "Doxycycline 100 mg twice a day × 5 days",
    refer: "CURB-65 of 2 or more, confused, or can’t swallow pills",
    remember: "Antibiotic in the last 3 months? Use a different class",
    drugs: [
      ["Healthy", "Amoxicillin 500 mg three times a day, or 1 g for high dose", "Emergency Care BC uses 1 g. Or doxycycline 100 mg twice a day, also for penicillin allergy"],
      ["Other conditions", "Amoxicillin-clavulanate 875/125 mg or cefuroxime 500 mg twice a day, <b>plus</b> azithromycin or doxycycline", "Heart, lung, liver or kidney disease, diabetes, cancer, alcohol use disorder, no spleen"],
      ["How long", "5 days for most", "Must be fever free for 48 hours and stable"]
    ],
    referMoreTitle: "CURB-65, 1 point each",
    referMore: [
      "<b>C</b>onfusion",
      "<b>U</b>rea over 7 mmol/L",
      "<b>R</b>espiratory rate 30 or more",
      "<b>B</b>lood pressure under 90 systolic, or 60 or less diastolic",
      "Age <b>65</b> or older",
      "<b>0 to 1</b> home, <b>2</b> hospital, <b>3</b> hospital or ICU, <b>4 to 5</b> ICU"
    ],
    check: [
      "Better in 2 to 3 days",
      "Worse, or no better: refer"
    ],
    tell: [
      "Cough can last weeks after the infection clears",
      "Ask about pneumococcal, flu and COVID vaccines, and smoking"
    ],
    watch: [
      "No doxycycline in pregnancy",
      "Antibiotic in the last 3 months? Pick a different class",
      "Azithromycin alone only where resistance is low",
      "Levofloxacin or moxifloxacin alone works, but save it for when the others don’t fit",
      "The 2025 American Thoracic Society guideline suggests 3 to 4 days once stable at home. Older ones say at least 5"
    ],
    links: ["bugs", "antibiogram", "cps"],
    sources: ["cps", "ecbc-cap", "ats-cap"]
  },

  "Clostridioides difficile": {
    tab: "Infections",
    short: "C. difficile",
    words: "First episode vs recurrence",
    spot: "3 or more watery stools a day after an antibiotic",
    start: "Vancomycin 125 mg by mouth four times a day × 10 days",
    or: "Fidaxomicin 200 mg twice a day × 10 days",
    refer: "Shock, very swollen belly, or can’t keep fluids down",
    remember: "No loperamide. Soap and water, not hand sanitizer",
    drugs: [
      ["First time", "Vancomycin 125 mg <b>by mouth</b> four times a day × 10 days", "Or fidaxomicin 200 mg twice a day × 10 days: comes back less, costs more"],
      ["Comes back", "Fidaxomicin 200 mg twice a day × 10 days, or a slow vancomycin taper", "Fecal transplant after repeat recurrences"],
      ["Life threatening", "Vancomycin 500 mg by mouth four times a day <b>plus</b> metronidazole 500 mg IV every 8 hours", "In hospital"]
    ],
    referMore: [
      "Low blood pressure or shock",
      "Swollen, very painful belly, or the diarrhea suddenly stops while they get sicker",
      "Can’t keep fluids down",
      "<b>Severe on labs:</b> white cells 15 or higher, or creatinine over 1.5 times their usual"
    ],
    other: [
      ["Also do", ["Stop the antibiotic that caused it, if possible", "Still need the acid reducer (PPI)?", "Hold laxatives, replace fluids"]]
    ],
    check: ["Fewer stools in 3 to 5 days"],
    tell: [
      "Wash with soap and water. Hand sanitizer doesn’t kill the spores",
      "Clean the bathroom with bleach",
      "Call if diarrhea returns, most often in the first 2 months"
    ],
    watch: [
      "IV vancomycin does not reach the gut, so it doesn’t treat this",
      "Metronidazole by mouth is a backup only, for mild cases that can’t get the others",
      "Avoid loperamide",
      "No repeat stool test once they are better",
      "First choice differs: the US guideline picks fidaxomicin, several Canadian ones start with vancomycin"
    ],
    links: ["bugs", "antibiogram", "cps"],
    sources: ["student-notes", "idsa-cdi", "pei-cdi", "ahs-cdi"]
  },

  "Cellulitis & skin infection": {
    tab: "Infections",
    words: "Purulent or not",
    spot: "One leg red, warm, sore and spreading",
    start: "Cephalexin 500 mg four times a day × 5 days",
    or: "Pus: drain it, then doxycycline or TMP-SMX",
    refer: "Severe pain, fever, near the eye, a bite, or a diabetic foot",
    remember: "Both legs red is rarely cellulitis",
    drugs: [
      ["No pus", "Cephalexin 500 mg four times a day × 5 days", "Covers strep, the usual cause"],
      ["Pus or abscess", "Drain it first. Then doxycycline 100 mg twice a day, or TMP-SMX DS 1 tablet twice a day", "Antibiotic if large, several, or spreading"],
      ["Can’t take cephalexin", "Clindamycin 300 mg four times a day", "Higher risk of C. difficile"],
      ["Bite (after referral)", "Amoxicillin-clavulanate 875 mg twice a day: 3 to 5 days to prevent, 7 to 10 to treat", "Rinse well, check tetanus. Allergic: doxycycline"]
    ],
    referMore: [
      "Pain far worse than it looks, skin turning black or crackling, spreading fast: <b>emergency</b>",
      "Fever, chills, fast heart rate, confusion",
      "Around the eye, on the hand, over a joint, or a bite",
      "Diabetic foot, immunocompromised, or a wound that touched water",
      "No better after 72 hours of the right antibiotic"
    ],
    check: [
      "Pain and fever settle in 2 to 3 days",
      "Can go up to 7 days if slow"
    ],
    tell: [
      "Raise the limb",
      "Draw a line around the edge",
      "Treat what let it in: cracks, athlete’s foot, dry skin"
    ],
    watch: [
      "Pregnant: avoid doxycycline and TMP-SMX",
      "TMP-SMX: check for warfarin, methotrexate, ACE inhibitor, ARB or spironolactone",
      "Redness can linger. That alone isn’t failure",
      "Both legs red? Rarely cellulitis. Think stasis dermatitis",
      "Pus usually means staph, maybe MRSA. Doxycycline alone is weak for strep",
      "Penicillin allergy: ask what happened. Many can still take a cephalosporin, but cephalexin has a side chain like amoxicillin’s"
    ],
    links: ["bugs", "antibiogram", "cps"],
    sources: ["vch-ssti", "sinai-ssti", "student-notes"]
  },

  "Impetigo": {
    tab: "Infections",
    words: "Topical or oral",
    spot: "Honey-coloured crusts, usually on a child’s face",
    start: "Mupirocin 2% two or three times a day × 5 to 7 days",
    or: "Fusidic acid 2% two or three times a day × 7 days",
    refer: "Fever, widespread, big blisters, or very young baby",
    remember: "Soak crusts off first. Back to school after 24 hours",
    drugs: [
      ["Either", "Fusidic acid 2% two or three times a day × 7 days", "Weaker against strep, and resistance is growing"],
      ["Either", "Mupirocin 2% two or three times a day × 5 to 7 days", "Pick this if you suspect resistance"],
      ["Needs pills", "Refer. Often cephalexin × 7 days", "BC pharmacists can prescribe topicals only for impetigo"]
    ],
    referMore: [
      "Fever or feels unwell",
      "More than 10 sores, or widespread",
      "Big blisters (bullous) or deep, punched-out sores (ecthyma)",
      "Under 2 months old, or immunocompromised",
      "Several people at home have it",
      "No better after 2 to 3 days of cream, or it keeps coming back"
    ],
    check: [
      "Better in 2 to 3 days",
      "Healed in about 1 week"
    ],
    tell: [
      "Soak crusts off with warm water first",
      "Wash hands, short nails, no shared towels",
      "School is fine after 24 hours of treatment"
    ],
    watch: [
      "Honey-coloured crusts, often around the nose and mouth",
      "Mostly young children. Staph aureus, sometimes strep",
      "Itchy, usually no fever",
      "Clusters of painful blisters on the lip? Think cold sores"
    ],
    links: ["bugs", "cps", "medsask", "pedmed"],
    sources: ["cps", "nice-impetigo", "bc-macs", "healthlinkbc"]
  },

  "Osteomyelitis": {
    tab: "Infections",
    referTitle: "Hospital",
    words: "Source, duration, step-down",
    spot: "Bone pain and fever, or a foot ulcer down to bone",
    start: "Cefazolin or cloxacillin IV, once cultures are taken",
    or: "MRSA risk: vancomycin IV",
    refer: "Always. This starts in hospital",
    remember: "About 6 weeks in total. Can switch to pills once stable",
    spotMore: [
      "A diabetic foot ulcer where you can touch bone, or that won’t heal",
      "New back pain with fever",
      "Bone pain after surgery, a fracture or a joint replacement",
      "Injection drug use, dialysis, or a recent bloodstream infection",
      "<b>Tests:</b> CRP and ESR, X-ray first, MRI if unsure, bone culture"
    ],
    drugs: [
      ["Usual", "Cefazolin or cloxacillin IV", "Staph aureus is the most common cause"],
      ["MRSA risk", "Vancomycin IV instead", "Narrow it once cultures are back"],
      ["Diabetic foot", "Broader cover, guided by culture", "Often mixed bacteria, plus wound care, blood flow and surgery"]
    ],
    other: [
      ["How long", ["Bone left in: 6 weeks", "Diabetic foot, bone removed but edge still infected: up to 3 weeks", "All infected bone removed: a few days"]],
      ["Switch to pills when", ["Stable, and you know the bacteria", "The drug absorbs well and reaches bone", "They can take it every day"]]
    ],
    watch: [
      "If they are stable, get cultures before antibiotics",
      "Pills worked as well as IV in the OVIVA trial: 13% failed versus 15%",
      "Never rifampin alone, and check its interactions",
      "Weekly labs: CBC, kidney function, CRP"
    ],
    links: ["bugs", "antibiogram", "cps"],
    sources: ["iwgdf", "oviva"]
  },

  "Immunization & schedules": {
    tab: "Infections",
    words: "Who needs what, and when",
    spot: "Ask age, pregnancy, immune status, last vaccines",
    start: "Everyone: flu every year, tetanus every 10 years",
    or: "65 and older: PCV20. 50 and older: Shingrix, 2 doses",
    refer: "Past anaphylaxis to a vaccine or an ingredient",
    remember: "Live shots: same day or 28 days apart. None in pregnancy",
    tables: [
      ["BC children", [
        ["2 months", "6-in-1 (DTaP-HB-IPV-Hib), pneumococcal, meningococcal C, rotavirus"],
        ["4 months", "6-in-1, pneumococcal, rotavirus"],
        ["6 months", "6-in-1, then flu every year"],
        ["12 months", "MMR, chickenpox, pneumococcal, meningococcal C"],
        ["18 months", "5-in-1 (DTaP-IPV-Hib)"],
        ["4 to 6 years", "Tdap-IPV, MMRV"],
        ["Grade 6", "HPV"],
        ["Grade 9", "Tdap, meningococcal ACYW"]
      ]],
      ["BC adults", [
        ["Every year", "Flu"],
        ["Every 10 years", "Tetanus and diphtheria (Td)"],
        ["Pregnancy", "Tdap every time, best at 27 to 32 weeks"],
        ["65 and older", "Pneumococcal 20 (PCV20). Younger if high risk"],
        ["75 and older", "RSV, 1 dose, free since fall 2026. Free from 60 for First Nations, Inuit and Métis"],
        ["50 and older", "Shingles (Shingrix), 2 doses. Most people pay"],
        ["Born 1970 on", "MMR if not immune, up to 2 doses"]
      ]]
    ],
    other: [
      ["Ask first", ["Sick today, or a bad reaction before?", "Pregnant or immunocompromised?", "Any vaccine in the last 4 weeks?"]]
    ],
    tell: [
      "Stay 15 minutes after",
      "Sore arm or mild fever is common"
    ],
    watch: [
      "Live shots: same day, or 28 days apart",
      "No live vaccines if pregnant or immunocompromised",
      "PCV20 replaced Prevnar 13 and Pneumovax 23. Had Pneumovax 23 before? BC usually doesn’t pay for PCV20",
      "First flu shot under age 9: 2 doses, 4 weeks apart",
      "Indigenous children: hepatitis A, 6 and 18 months"
    ],
    links: ["cps", "lexi", "pedmed"],
    sources: ["bccdc-schedules", "bccdc-pcv20", "bc-rsv", "healthlinkbc"]
  },

/* ======== Skin ======== */

  "Acne": {
    tab: "Skin",
    words: "Topicals, oral options",
    spot: "Blackheads and whiteheads, with or without pimples",
    start: "Benzoyl peroxide in the morning, adapalene at night",
    or: "Moderate: add doxycycline for the shortest time",
    refer: "Nodules, scarring, or no better at 12 weeks",
    remember: "Takes 8 to 12 weeks. No retinoids in pregnancy",
    drugs: [
      ["Mild", "Benzoyl peroxide 2.5 to 5% in the morning, adapalene 0.1% at night", "Start every second night"],
      ["Pimples", "Clindamycin with benzoyl peroxide", "Never clindamycin alone"],
      ["Moderate", "Doxycycline 100 mg a day for 3 to 4 months, plus benzoyl peroxide", "Or a combined pill, or spironolactone"],
      ["Severe", "Isotretinoin 0.5 to 1 mg/kg a day", "Prescriber, strict birth control"]
    ],
    check: [
      "Fewer spots by 8 to 12 weeks",
      "Dryness, mood"
    ],
    tell: [
      "Pea size for the whole face",
      "Gets a bit worse before better",
      "Don’t pick, gentle cleanser"
    ],
    watch: [
      "Benzoyl peroxide bleaches towels",
      "Doxycycline burns in the sun and irritates the throat",
      "Pregnant: benzoyl peroxide or azelaic acid. No doxycycline or spironolactone",
      "Never isotretinoin with a tetracycline"
    ],
    links: ["cps", "medsask", "lexi", "dsr"],
    sources: ["bc-pad-acne", "acne-ca"]
  },

  "Atopic dermatitis": {
    tab: "Skin",
    words: "Eczema",
    spot: "Dry, itchy patches in the elbow and knee creases",
    start: "Thick moisturizer often, plus a steroid cream for flares",
    or: "Face or folds: hydrocortisone 1%, or tacrolimus",
    refer: "Weeping, crusted, or sudden painful punched-out sores",
    remember: "Moisturize even when the skin is clear",
    drugs: [
      ["Every day", "Thick, unscented moisturizer within 3 minutes of bathing", "At least twice a day"],
      ["Body flare", "Medium steroid, such as betamethasone valerate 0.1%, once or twice a day", "Until smooth, usually 1 to 2 weeks"],
      ["Face and folds", "Hydrocortisone 1%, or tacrolimus or pimecrolimus", "Thin skin absorbs more"],
      ["Keeps coming back", "Medium steroid 1 to 2 times a week on the usual spots, or tacrolimus twice a week", "Prevents the next flare"]
    ],
    check: [
      "Less itch in days",
      "Skin smoother in 1 to 2 weeks"
    ],
    tell: [
      "One fingertip covers two adult palms",
      "Short lukewarm baths, cotton clothes",
      "Moisturizer keeps flares away"
    ],
    watch: [
      "Yellow crust means infection",
      "Painful punched-out sores, even with no fever: eczema herpeticum, urgent",
      "Fear of steroids is the usual reason it fails"
    ],
    links: ["cps", "medsask", "pedmed"],
    sources: ["cps"]
  },

  "Psoriasis": {
    tab: "Skin",
    words: "Plaques, topicals first",
    spot: "Thick red plaques with silver scale, elbows, knees, scalp",
    start: "Strong steroid plus calcipotriol",
    or: "Face or folds: weak steroid, tacrolimus or calcitriol",
    refer: "Joint pain, large areas, or pustules",
    remember: "Lithium, beta blockers and stopping prednisone can flare it",
    drugs: [
      ["Body", "Calcipotriol/betamethasone once a day × 4 weeks", "Strong steroid alone also works"],
      ["Scalp", "Steroid lotion, foam or shampoo", "Salicylic acid lifts thick scale"],
      ["Face and folds", "Weak steroid, tacrolimus or calcitriol", "No strong steroids here"],
      ["Widespread", "Light therapy, methotrexate, biologics", "Over 10% of the body. One hand is about 1%"]
    ],
    check: [
      "Better over 4 to 8 weeks",
      "Ask about joint pain every time"
    ],
    tell: [
      "Moisturize daily",
      "Don’t pick, new patches grow on injured skin",
      "It isn’t contagious"
    ],
    watch: [
      "Stopping prednisone suddenly can cause a dangerous flare",
      "Triggers: lithium, beta blockers, antimalarials, strep throat, alcohol",
      "Raises heart risk, so check blood pressure and lipids"
    ],
    links: ["cps", "lexi"],
    sources: ["cps"]
  },

  "Rosacea": {
    tab: "Skin",
    words: "Subtypes and triggers",
    spot: "Adult face, flushing and bumps, no blackheads",
    start: "Metronidazole, ivermectin or azelaic acid on the skin",
    or: "Bumps not settling: low-dose doxycycline",
    refer: "Gritty, sore or red eyes",
    remember: "Brimonidine only fades redness. Sunscreen, avoid triggers",
    drugs: [
      ["Bumps", "Metronidazole 0.75 or 1%, ivermectin 1% daily, or azelaic acid 15% twice a day", "4 to 12 weeks to work"],
      ["More bumps", "Doxycycline 40 mg modified release daily", "Low dose calms inflammation"],
      ["Redness", "Brimonidine 0.33% daily", "Lasts hours, can rebound"]
    ],
    check: [
      "Fewer bumps by 8 to 12 weeks"
    ],
    tell: [
      "Sunscreen SPF 30 every day",
      "Note triggers: heat, alcohol, spicy food, stress",
      "Gentle cleanser"
    ],
    watch: [
      "No steroid creams on the face, they make it worse",
      "Pregnant: azelaic acid or metronidazole. No doxycycline",
      "Eye symptoms need an eye exam",
      "No blackheads, which is how it differs from acne"
    ],
    links: ["cps", "medsask", "lexi"],
    sources: ["cps"]
  },

  "Tinea & onychomycosis": {
    tab: "Skin",
    words: "Fungal skin and nails",
    spot: "Itchy ring with a clear centre, or peeling between toes",
    start: "Terbinafine 1% or clotrimazole 1% cream",
    or: "Nails: efinaconazole, or terbinafine 250 mg by mouth",
    refer: "Scalp, many nails, or diabetes",
    remember: "Keep going 1 week after it clears. No steroid cream on it",
    drugs: [
      ["Skin", "Terbinafine 1% daily × 1 to 2 weeks, or clotrimazole 1% twice a day × 2 to 4 weeks", "Go 2 cm past the edge"],
      ["A few nails", "Efinaconazole 10% daily × 48 weeks", "Works slowly"],
      ["Several nails", "Terbinafine 250 mg daily: 6 weeks for fingers, 12 weeks for toes", "Confirm it’s fungus first"],
      ["Scalp", "Pills only", "Refer"]
    ],
    check: [
      "Skin better in 2 weeks",
      "Toenails take 12 to 18 months to grow out"
    ],
    tell: [
      "Dry between the toes",
      "Change socks daily",
      "Treat feet and groin together"
    ],
    watch: [
      "Oral terbinafine: check liver, changes taste",
      "Nystatin doesn’t work on ringworm",
      "Steroid cream hides it and spreads it"
    ],
    links: ["cps", "medsask", "lexi"],
    sources: ["cfp-nails", "cadth-efina"]
  },

  "Head lice & scabies": {
    tab: "Skin",
    words: "Treat, repeat, contacts",
    spot: "Lice: live bugs on the scalp. Scabies: worse at night, between fingers",
    start: "Lice: permethrin 1% rinse, repeat in 7 to 10 days",
    or: "Scabies: permethrin 5% jawline to soles overnight, repeat in 7 to 14 days",
    refer: "Crusted scabies, infected skin, or a baby",
    remember: "Scabies: treat the whole home. Itch can last 4 weeks",
    drugs: [
      ["Lice", "Permethrin 1% on towel-dried hair for 10 minutes, repeat in 7 to 10 days", "Or dimeticone if it fails"],
      ["Scabies", "Permethrin 5% from the jawline to the soles for 8 to 14 hours, repeat in 7 to 14 days", "Include under the nails"],
      ["Itch", "Antihistamine at night, mild steroid cream", "Lasts up to 4 weeks after a cure"]
    ],
    check: [
      "Lice: no live bugs the day after",
      "Scabies: no new spots after 2 weeks"
    ],
    tell: [
      "Lice: check the home, treat only those with live lice",
      "Scabies: treat everyone the same day",
      "Hot wash, or seal in a bag: 2 weeks for lice, at least 3 days for scabies"
    ],
    watch: [
      "Nits alone don’t mean active lice",
      "Kids don’t need to miss school for lice",
      "Itch after treatment isn’t failure"
    ],
    links: ["cps", "medsask", "pedmed", "dsr"],
    sources: ["cps", "paeds-lice"]
  },

/* ======== Eyes, ears, nose & mouth ======== */

  "Conjunctivitis": {
    tab: "Eyes, ears, nose & mouth",
    words: "Viral, bacterial, allergic",
    spot: "Pus is bacterial, watery is viral, itchy is allergic",
    start: "Bacterial: polymyxin B/gramicidin drops",
    or: "Allergic: olopatadine or ketotifen drops",
    refer: "Newborn, pain, light sensitivity, vision change, or contact lenses",
    remember: "Viral just needs time. Wash hands, no shared towels",
    drugs: [
      ["Bacterial, mild", "Polymyxin B/gramicidin 1 to 2 drops, 4 to 6 times a day", "5 to 7 days"],
      ["Bacterial, worse", "Trimethoprim/polymyxin B drops, or erythromycin ointment", "Or fusidic acid 1 drop twice a day × 7 days"],
      ["Viral", "Artificial tears, cold compress", "1 to 2 weeks"],
      ["Allergic", "Olopatadine 0.2% daily, or ketotifen twice a day", "Remove the trigger"]
    ],
    check: [
      "Bacterial: no better in 48 hours, step up"
    ],
    tell: [
      "No contacts until healed",
      "New towel and pillowcase",
      "Don’t touch the tip to the eye"
    ],
    watch: [
      "Contact lens wearer: could be Pseudomonas, refer",
      "Lots of pus very fast could be gonorrhea, emergency",
      "Decongestant drops cause rebound redness"
    ],
    links: ["cps", "medsask", "pedmed"],
    sources: ["cps"]
  },

  "Eyelid conditions": {
    tab: "Eyes, ears, nose & mouth",
    words: "Stye, chalazion, blepharitis",
    spot: "Stye: sore lump. Chalazion: painless lump. Blepharitis: crusty lids",
    start: "Warm compress 10 to 15 minutes, 3 to 4 times a day",
    or: "Blepharitis: lid scrubs every day",
    refer: "Stye no better in 48 hours, or vision change",
    remember: "Antibiotics don’t help a chalazion. Don’t squeeze",
    drugs: [
      ["Stye", "Warm compress and gentle massage", "Outside: drains in 48 hours. Inside: 1 to 2 weeks"],
      ["Chalazion", "Warm compress", "Large or stuck: eye doctor"],
      ["Blepharitis", "Compress, massage, then lid scrub every day", "For life"],
      ["Blepharitis, not settling", "Erythromycin ointment at bedtime × 1 week", "Oily, blocked lids: doxycycline 100 mg a day × 2 to 4 weeks. Not in pregnancy"]
    ],
    check: [
      "Stye easing by 48 hours, gone in 1 to 2 weeks"
    ],
    tell: [
      "No makeup or contacts until healed",
      "Throw out old mascara",
      "Clean cloth each time"
    ],
    watch: [
      "Swollen lid with fever, bulging eye, pain moving the eye or vision change: emergency",
      "Polymyxin B/gramicidin doesn’t help a stye",
      "Same spot keeps coming back: get it checked"
    ],
    links: ["cps", "lexi"],
    sources: ["cps"]
  },

  "Dry eye": {
    tab: "Eyes, ears, nose & mouth",
    words: "Drops and triggers",
    spot: "Gritty, burning, worse with screens and wind",
    start: "Artificial tears, 1 to 2 drops, 3 to 4 times a day",
    or: "Gel or ointment at bedtime",
    refer: "Pain, light sensitivity, or vision change",
    remember: "More than 4 times a day: preservative-free",
    drugs: [
      ["Day", "Carboxymethylcellulose or hyaluronate, 1 to 2 drops, 3 to 4 times a day", "Any brand they like"],
      ["Night", "Gel or ointment", "Blurs vision"],
      ["Still dry", "Cyclosporine or lifitegrast twice a day", "Weeks to months to work"]
    ],
    check: [
      "Often better in days, can take 3 to 4 weeks",
      "No better in 4 weeks: refer"
    ],
    tell: [
      "Every 20 minutes look 20 feet away for 20 seconds",
      "Humidifier, no fan on the face",
      "Warm compresses if the lids are oily"
    ],
    watch: [
      "Drying drugs: antihistamines, tricyclics, SSRIs, diuretics, isotretinoin",
      "Dry mouth and joint pain too? Think Sjögren"
    ],
    links: ["cps", "lexi", "natmed"],
    sources: ["cps", "cmaj-dryeye"]
  },

  "Glaucoma": {
    tab: "Eyes, ears, nose & mouth",
    words: "Eye pressure drops",
    spot: "Usually no symptoms. High eye pressure on an exam",
    start: "Latanoprost, 1 drop at bedtime",
    or: "Add timolol, brinzolamide or brimonidine",
    refer: "Sudden painful red eye with halos: emergency",
    remember: "No timolol in asthma or COPD. Wait 5 to 10 minutes between drops",
    drugs: [
      ["First", "Latanoprost 1 drop at bedtime", "Darker iris, longer lashes, red eye"],
      ["Add", "Timolol 0.5% once or twice a day", "Slow heart, wheeze"],
      ["Add", "Brinzolamide twice a day, or dorzolamide", "Stings, bitter taste. Fine with most sulfa allergies"],
      ["Add", "Brimonidine 2 to 3 times a day", "Red itchy eye, tired, dry mouth"]
    ],
    check: [
      "Eye pressure in 4 to 6 weeks",
      "Refill dates show missed doses"
    ],
    tell: [
      "Close the eye and press the inner corner 1 to 2 minutes",
      "One drop is enough",
      "It won’t bring vision back, it saves what’s left"
    ],
    watch: [
      "Timolol: not in asthma, COPD, slow heart rate or heart block",
      "Two drugs like latanoprost together is a duplicate. More than once a day works less",
      "Add one drug at a time, 3 bottles at most",
      "Latanoprost: not in pregnancy",
      "Narrow angle: avoid decongestants, old antihistamines, tricyclics"
    ],
    links: ["cps", "lexi"],
    sources: ["cps"]
  },

  "Allergic rhinitis": {
    tab: "Eyes, ears, nose & mouth",
    words: "Antihistamine vs nasal steroid",
    spot: "Sneezing, itchy nose and eyes, clear runny nose",
    start: "Nasal steroid every day",
    or: "Mild: cetirizine, loratadine or desloratadine",
    refer: "One side only, nosebleeds, or face pain",
    remember: "Nasal steroid takes 1 to 2 weeks for full effect",
    drugs: [
      ["Mild", "Cetirizine 10 mg, loratadine 10 mg or desloratadine 5 mg daily", "Cetirizine works fastest, most sleepy"],
      ["Most days", "Mometasone or fluticasone, 2 sprays each side daily", "Best for a blocked nose"],
      ["Not enough", "Fluticasone/azelastine, 1 spray each side twice a day", "Bitter taste"],
      ["Eyes", "Olopatadine or ketotifen drops", ""]
    ],
    check: [
      "Sneezing in 1 to 2 days",
      "Spray: judge at 2 weeks"
    ],
    tell: [
      "Aim away from the middle of the nose",
      "Start before the season",
      "Saline with boiled or distilled water"
    ],
    watch: [
      "Decongestant spray: 3 days at most",
      "No old antihistamines like diphenhydramine in older adults",
      "Pregnant: budesonide spray",
      "Wheezing too? Check for asthma"
    ],
    links: ["cps", "medsask", "lexi", "dsr"],
    sources: ["cps"]
  },

  "Acute sinusitis": {
    tab: "Eyes, ears, nose & mouth",
    words: "Viral vs bacterial",
    spot: "Face pain, blocked nose, thick discharge after a cold",
    start: "Saline rinse, pain reliever, nasal steroid",
    or: "Bacterial: amoxicillin",
    refer: "Eye swelling, vision change, or severe headache",
    remember: "Bacterial if over 10 days, or better then worse",
    drugs: [
      ["Everyone", "Saline rinse, acetaminophen or ibuprofen", "Most clear in 7 to 10 days"],
      ["Mild to moderate", "Mometasone spray for 3 days, then decide", "Watch and wait"],
      ["Bacterial", "Amoxicillin 500 mg to 1 g three times a day × 5 days", "If severe, or the spray didn’t help"],
      ["Penicillin allergy", "Mild rash: cefuroxime. Otherwise doxycycline 200 mg once, then 100 mg twice a day, or TMP-SMX", "Macrolides face more resistance"]
    ],
    check: [
      "Better 3 to 5 days after starting",
      "Worse at any point: refer"
    ],
    tell: [
      "Steam and fluids for comfort",
      "Decongestant spray 3 days at most"
    ],
    watch: [
      "Green mucus alone doesn’t mean bacterial",
      "Need 2 signs, and one must be blockage or discharge",
      "Swelling around the eye or stiff neck: emergency"
    ],
    links: ["bugs", "antibiogram", "cps"],
    sources: ["cps", "sinusitis-ca", "ab-sinusitis", "student-notes"]
  },

  "Acute otitis media": {
    tab: "Eyes, ears, nose & mouth",
    words: "Watch and wait, or treat",
    spot: "Child with ear pain, fever and a bulging eardrum",
    start: "Mild and over 6 months: pain relief, watch 48 hours",
    or: "Amoxicillin 75 to 90 mg/kg/day",
    refer: "Under 6 months, very sick, or swelling behind the ear",
    remember: "10 days if under 2, burst eardrum or repeat infections. Otherwise 5",
    drugs: [
      ["Pain", "Acetaminophen or ibuprofen by weight", "Everyone gets this"],
      ["Watch first", "24 to 48 hours if 6 months or older and mildly sick", "Only if they can come back"],
      ["Antibiotic", "Amoxicillin 75 to 90 mg/kg/day in 2 doses", "10 days if under 2, burst eardrum or repeat infections. Otherwise 5"],
      ["Failed", "Amoxicillin-clavulanate × 10 days", "If no better in 2 to 3 days"],
      ["Penicillin allergy", "Mild rash: cefuroxime. Swelling, wheeze or low blood pressure: azithromycin, clarithromycin or clindamycin", "Never amoxicillin-clavulanate, it is a penicillin"]
    ],
    check: [
      "Pain and fever better in 48 hours"
    ],
    tell: [
      "Finish the antibiotic",
      "Fluid can stay for weeks and muffle hearing"
    ],
    watch: [
      "A burst eardrum needs antibiotics",
      "No decongestants or antihistamines",
      "Prevent: vaccines, no smoke, less soother use"
    ],
    links: ["bugs", "antibiogram", "pedmed", "cps"],
    sources: ["paeds-aom", "cfp-aom"]
  },

  "Otitis externa": {
    tab: "Eyes, ears, nose & mouth",
    words: "Swimmer's ear",
    spot: "Hurts when you pull the ear. Often after swimming",
    start: "Antibiotic drops × 7 days, such as ciprofloxacin with dexamethasone",
    or: "Mild: acetic acid 2% drops",
    refer: "Fever, spreading redness, severe or lasting pain, diabetes, or weak immune system",
    remember: "Hole in the eardrum: ciprofloxacin drops only. Keep it dry",
    drugs: [
      ["Mild", "Acetic acid 2%, 3 drops 4 to 6 times a day", "Stings"],
      ["Most", "Ciprofloxacin/dexamethasone, 4 drops twice a day × 7 days", "Steroid helps pain"],
      ["Over the counter", "Polymyxin B/gramicidin 1 to 2 drops four times a day", "Not with a hole in the eardrum"],
      ["Fungal", "Clean it, then clotrimazole 1% or clioquinol/flumethasone", "Itchy, black or white specks"]
    ],
    check: [
      "Pain better in 2 to 3 days",
      "Gone in 7 to 10 days"
    ],
    tell: [
      "Warm the bottle in your hand",
      "Lie on your side 5 minutes",
      "No swimming for 7 to 10 days"
    ],
    watch: [
      "Eardrum tubes or a hole: no tobramycin or acetic acid",
      "Older with diabetes and severe pain: could be in the bone",
      "Prevent: dry ears, no cotton swabs"
    ],
    links: ["bugs", "cps"],
    sources: ["cmaj-oe", "paeds-oe"]
  },

  "Impacted cerumen": {
    tab: "Eyes, ears, nose & mouth",
    words: "Ear wax",
    spot: "Full ear, muffled hearing, no fever",
    start: "Softening drops up to 4 days, such as oil or carbamide peroxide",
    or: "Then rinse gently with warm water",
    refer: "Pain, discharge, a hole in the eardrum, or ear tubes",
    remember: "No cotton swabs or ear candles",
    drugs: [
      ["Soften", "Carbamide peroxide 6.5%, 5 to 10 drops twice a day, up to 4 days", "Age 12 and up"],
      ["Or", "Olive, mineral or almond oil, 4 to 6 drops twice a day, up to 4 days", "No better after 4 days: see someone"],
      ["Rinse", "Body temperature water, bulb syringe", "Only if the eardrum is intact"]
    ],
    check: [
      "Better in 3 to 4 days, or see someone"
    ],
    tell: [
      "Tilt the head and wait a few minutes",
      "Cold water makes you dizzy",
      "Wax is normal"
    ],
    watch: [
      "Diabetes or weak immune system: don’t rinse at home",
      "Swabs and earbuds push it deeper",
      "Sudden hearing loss is urgent"
    ],
    links: ["cps", "dsr"],
    sources: ["cps"]
  },

  "Oral candidiasis": {
    tab: "Eyes, ears, nose & mouth",
    words: "Thrush",
    spot: "White patches that wipe off and leave red",
    start: "Nystatin swish and swallow four times a day × 7 to 14 days",
    or: "Moderate or keeps coming back: fluconazole",
    refer: "Hurts to swallow, or immunocompromised",
    remember: "Inhaled steroid: rinse and spit. Clean dentures",
    drugs: [
      ["Mild", "Nystatin 400 000 to 600 000 units (4 to 6 mL), swish and swallow four times a day × 7 to 14 days", "Hold it in the mouth"],
      ["Moderate", "Fluconazole 200 mg once, then 100 to 200 mg daily × 7 to 14 days", "Check interactions"],
      ["Baby", "Nystatin 100 000 units four times a day", "Treat mom’s nipples too"]
    ],
    check: [
      "Better in 3 to 5 days",
      "Clear in 2 weeks"
    ],
    tell: [
      "Keep going 2 days after it clears",
      "Take dentures out at night and soak them",
      "Replace the toothbrush"
    ],
    watch: [
      "Fluconazole raises warfarin and some statins. Not in pregnancy",
      "Thrush with no reason? Think diabetes or HIV",
      "Pain on swallowing could mean it has spread: refer"
    ],
    links: ["cps", "bugs", "medsask"],
    sources: ["cps", "hivgov-thrush"]
  },

/* ======== Lungs ======== */

  "Asthma": {
    tab: "Lungs",
    words: "Control, relievers, controllers",
    spot: "Wheeze, night cough, comes and goes",
    start: "Budesonide/formoterol, daily or as needed",
    or: "Daily inhaled steroid plus salbutamol as needed",
    refer: "Reliever often, or prednisone in the last year",
    remember: "Check technique before stepping up. Not salbutamol alone",
    drugs: [
      ["Reliever and controller in one", "Budesonide/formoterol 200/6 mcg. Mild: 1 puff as needed. Most days: 1 puff twice a day plus 1 as needed. Step up: 2 puffs twice a day plus 1 as needed", "Age 12 and up. At most 8 puffs a day"],
      ["Daily controller", "Low-dose inhaled steroid, plus salbutamol as needed", "First line for mild asthma in the Canadian guideline"],
      ["Step up", "Higher steroid dose, add a long-acting bronchodilator, then tiotropium or montelukast", "Check technique and use first"]
    ],
    check: [
      "Symptoms or reliever 2 days a week or less",
      "No night waking",
      "Look again in 1 to 3 months"
    ],
    tell: [
      "Rinse and spit after the steroid",
      "Written action plan",
      "Flu vaccine, no smoke"
    ],
    watch: [
      "More than 2 salbutamol inhalers a year means high risk",
      "Never a long-acting bronchodilator without a steroid",
      "Montelukast can change mood or sleep",
      "Beta blockers and NSAIDs can set it off"
    ],
    links: ["cps", "lexi", "pedmed"],
    sources: ["student-notes", "cts-asthma", "bc-asthma"]
  },

  "Asthma exacerbation": {
    tab: "Lungs",
    words: "How bad, what now",
    spot: "Can’t finish a sentence, reliever isn’t holding",
    start: "Salbutamol 4 to 8 puffs with a spacer, every 20 minutes × 3",
    or: "Prednisone 50 mg daily × 5 to 10 days",
    refer: "Can’t finish a sentence, blue lips, drowsy, or no relief: 911. Keep giving salbutamol",
    remember: "Afterwards: controller, technique, written action plan",
    drugs: [
      ["Right away", "Salbutamol 100 mcg, 4 to 8 puffs with a spacer, every 20 minutes × 3", "Then every 1 to 4 hours as needed"],
      ["Severe", "Add ipratropium 4 to 8 puffs and oxygen. Still severe: magnesium 2 g IV over 20 minutes", "Emergency department"],
      ["Steroid", "Prednisone 50 mg daily × 5 to 10 days", "No taper needed. Home action plans use 40 to 50 mg. BC: 30 to 50 mg × 5 to 7 days"]
    ],
    check: [
      "Breathing easier within 1 hour",
      "Reliever lasts 4 hours"
    ],
    tell: [
      "Finish the prednisone, take it in the morning with food",
      "Get rechecked in 2 to 4 weeks, sooner if not back to normal"
    ],
    watch: [
      "A quiet chest is worse than a loud wheeze",
      "Prednisone: poor sleep, mood, high sugars",
      "Don’t send them home without a controller"
    ],
    links: ["cps", "lexi", "pedmed"],
    sources: ["student-notes", "bc-asthma", "ecbc", "rxfiles-asthma"]
  },

  "COPD": {
    tab: "Lungs",
    words: "Inhalers by symptoms and flare-ups",
    spot: "Smoker over 40, breathless, daily cough",
    start: "Mild: tiotropium",
    or: "More symptoms: tiotropium/olodaterol or similar",
    refer: "Breathless at rest or confused",
    remember: "Frequent flare-ups: add an inhaled steroid, never use it alone",
    drugs: [
      ["Mild symptoms", "One long-acting inhaler, such as tiotropium, 18 mcg capsule or 5 mcg mist (2 puffs) daily", "Everyone also gets a rescue inhaler"],
      ["More breathless", "Two in one, such as tiotropium/olodaterol", "CAT score 10 or more"],
      ["Frequent flare-ups", "Three in one, adding an inhaled steroid", "2 moderate or 1 severe in the last year"],
      ["Flare-up", "Prednisone 40 mg daily × 5 days. Antibiotic if all 3: more breathless, more sputum, yellow or green sputum", "More salbutamol and ipratropium. CPS allows 2 of the 3 if one is the colour. Simple: amoxicillin or doxycycline. High risk: amoxicillin-clavulanate or levofloxacin"]
    ],
    check: [
      "Breathlessness and CAT score in 1 to 3 months",
      "Flare-ups each year, seen again 1 to 4 weeks after one"
    ],
    tell: [
      "Quitting smoking helps most",
      "Pulmonary rehab",
      "Flu, pneumococcal and COVID vaccines"
    ],
    watch: [
      "Oxygen in a flare-up: aim for 88 to 92%, more can do harm",
      "Blood eosinophils: an inhaled steroid helps more over 0.3, less under 0.1",
      "BC wants 6 months on two in one before three in one",
      "Inhaled steroid raises pneumonia risk",
      "Tiotropium: dry mouth, trouble peeing",
      "UBC’s Therapeutics Letter questions routine use of three in one"
    ],
    links: ["cps", "lexi"],
    sources: ["student-notes", "cts-copd", "bc-copd", "tl-153"]
  },

  "Smoking cessation": {
    tab: "Lungs",
    words: "NRT, varenicline, bupropion",
    spot: "Ask how many a day, and how soon after waking",
    start: "Nicotine patch plus gum or lozenge",
    or: "Varenicline 1 mg twice a day × 12 weeks, after a 1 week step-up",
    refer: "Recent heart attack, or pregnant",
    remember: "Bupropion: not with seizures or an eating disorder",
    drugs: [
      ["Patch", "More than 10 a day: 21 mg for 6 weeks, 14 mg for 2 weeks, 7 mg for 2 weeks. 10 or fewer: 14 mg for 6 weeks, 7 mg for 2 weeks", "New spot daily. CPS matches it closer: 3 to 5 a day 7 mg, 9 to 11 a day 14 mg, 18 to 20 a day 21 mg"],
      ["Fast relief", "Lozenge: 4 mg if they smoke within 30 minutes of waking, else 2 mg. Gum: 4 mg if over 25 a day, else 2 mg", "Park the gum, don’t chew it"],
      ["Varenicline", "0.5 mg daily × 3 days, 0.5 mg twice a day × 4 days, then 1 mg twice a day × 12 weeks", "Quit 7 to 14 days after starting. CrCl under 30: 0.5 mg daily"],
      ["Bupropion SR", "150 mg daily × 3 days, then twice a day × 7 to 12 weeks", "Start at least 1 week before quitting"]
    ],
    check: [
      "Call 1 week after the quit date",
      "Cravings, sleep, mood"
    ],
    tell: [
      "Vivid dreams on the patch? Take it off at night",
      "Slips happen, keep going",
      "BC pays for 12 weeks a year: nicotine products or one pill, not both"
    ],
    watch: [
      "Varenicline: nausea, take with food and water",
      "Bupropion: never with seizures, an eating disorder, pregnancy, heavy alcohol use, or an MAOI in the last 14 days",
      "Pregnant: counselling first. If that fails, gum or lozenge over the patch",
      "Clozapine and olanzapine levels rise after quitting, and caffeine hits harder"
    ],
    links: ["cps", "medsask", "lexi", "dsr"],
    sources: ["student-notes", "cps", "bc-tobacco", "bc-pharmacare-smoking"]
  },

/* ======== Heart ======== */

  "Hypertension": {
    tab: "Heart",
    words: "High blood pressure high blood pressure bp",
    spot: "130/80 or higher, confirmed outside the clinic",
    start: "Low-dose two-in-one pill, such as irbesartan/hydrochlorothiazide",
    or: "ACE inhibitor or ARB with amlodipine",
    refer: "180/110 or higher with chest pain, bad headache or vision change",
    remember: "Aim for a top number under 130. Never an ACE inhibitor with an ARB",
    drugs: [
      ["Step 1", "Half a tablet of irbesartan/hydrochlorothiazide 300/25 daily", "Or another ACE inhibitor or ARB with a diuretic"],
      ["Step 2", "Same pill, one full tablet", "Double before adding"],
      ["Step 3", "Add amlodipine 5 mg, then 10 mg", ""],
      ["Step 4", "Add spironolactone 12.5 mg, then 25 mg", "Only if potassium is under 4.5 and eGFR 45 or more"],
      ["When to treat", "140/90 or higher, or 130 to 139 if high heart risk", "High risk: heart disease, diabetes, kidney disease, 75 or older, or Framingham 20% or more"]
    ],
    check: [
      "Every 1 to 3 months until at target",
      "Potassium and creatinine 1 to 2 weeks after a start or dose change (BC says 2 to 4)"
    ],
    tell: [
      "Sit 5 minutes, back supported, arm at heart level",
      "Less salt, more walking, less alcohol",
      "You won’t feel it, so keep taking it"
    ],
    watch: [
      "Raises it: NSAIDs, decongestants, licorice, estrogen, stimulants",
      "Swollen ankles on amlodipine isn’t fluid, don’t add furosemide",
      "Pregnant: no ACE inhibitor or ARB. Use labetalol or nifedipine",
      "Check they take it before adding more"
    ],
    links: ["cps", "lexi"],
    sources: ["student-notes", "cps", "htn-canada", "htn-card"]
  },

  "High cholesterol": {
    tab: "Heart",
    words: "Who needs a statin dyslipidemia lipids ldl statin",
    spot: "No symptoms. LDL on blood work plus a risk score",
    start: "High risk: atorvastatin 40 to 80 mg daily",
    or: "Rosuvastatin 20 to 40 mg. LDL still high: add ezetimibe 10 mg",
    refer: "Severe muscle pain with dark urine, or LDL 5 or higher",
    remember: "Past heart attack or stroke: statin, whatever the LDL",
    drugs: [
      ["No score needed", "Past heart attack or stroke, aortic aneurysm, diabetes at 40 or older (30 if 15 years of it, or eye, nerve or kidney damage), kidney disease at 50 or older, LDL 5 or higher", "Start a statin"],
      ["Framingham 20% or more", "Start a statin", "High risk"],
      ["Framingham 10 to 19%", "Start if LDL is 3.5 or higher, or a man 50+ or woman 60+ with another risk factor", "Middle risk"],
      ["Still high", "Add ezetimibe 10 mg daily, then a PCSK9 injection", "LDL 1.8 or higher with heart disease, 2.5 or higher if it runs in the family. Canadian guideline: over 2 if high risk without heart disease"]
    ],
    check: [
      "Lipids 6 to 12 weeks after a change",
      "Expect LDL to drop by half on a high dose"
    ],
    tell: [
      "Any time of day is fine",
      "Report muscle pain, most aches aren’t the statin",
      "It’s for life"
    ],
    watch: [
      "Clarithromycin raises atorvastatin. Pause it",
      "Rosuvastatin: start at 5 mg with Asian ancestry or CrCl under 30, and never 40 mg in either. CrCl under 30: 10 mg at most",
      "Stop before and during pregnancy",
      "Store-bought fish oil doesn’t prevent heart attacks"
    ],
    links: ["cps", "lexi"],
    sources: ["student-notes", "cps", "ccs-lipids"]
  },

  "Heart failure": {
    tab: "Heart",
    words: "The four pills hfref chf ejection fraction",
    spot: "Breathless lying flat, swollen ankles, weight going up",
    start: "Four pills: sacubitril/valsartan, bisoprolol, spironolactone, empagliflozin",
    or: "Furosemide for swelling. ACE inhibitor or ARB if no sacubitril/valsartan",
    refer: "Up 1.5 kg in 2 days or 2.5 kg in a week, breathless at rest, or fainting",
    remember: "No NSAIDs, diltiazem or verapamil. No salt substitutes",
    drugs: [
      ["Sacubitril/valsartan", "Aim for 97/103 mg twice a day", "Wait 36 hours after an ACE inhibitor"],
      ["Bisoprolol", "Aim for 10 mg a day", "Or carvedilol. Not while flooded with fluid"],
      ["Spironolactone", "25 to 50 mg a day", "High potassium, breast pain. Don’t start if potassium is over 5.2 or eGFR under 30"],
      ["Empagliflozin or dapagliflozin", "10 mg a day", "No need to raise it. Yeast infections. Not in type 1 diabetes or eGFR under 20"],
      ["Furosemide", "Lowest dose that keeps them dry", "For symptoms, doesn’t add years"]
    ],
    check: [
      "Potassium and creatinine 1 to 2 weeks after each change",
      "Weight, blood pressure, dizziness"
    ],
    tell: [
      "Weigh every morning, same scale. Other guides call at 2 kg in 2 days (BC) or 3 days (CPS)",
      "Less salt",
      "Flu, COVID and pneumococcal vaccines"
    ],
    watch: [
      "These four are for an ejection fraction of 40% or less. Over 40%: an SGLT2 inhibitor plus spironolactone or finerenone, in either order",
      "Start all four early at low doses, then raise over 3 to 6 months",
      "Vomiting or not drinking: call. Spironolactone, SGLT2, sacubitril/valsartan and the diuretic often need a pause",
      "Glitazones and most calcium channel blockers make it worse. Amlodipine is OK"
    ],
    links: ["cps", "lexi"],
    sources: ["student-notes", "cps", "ccs-hf", "ccs-hf-over40", "bc-hf"]
  },

  "Atrial fibrillation": {
    tab: "Heart",
    words: "Prevent stroke, slow the heart afib af stroke anticoagulant",
    spot: "Irregular pulse, fluttering, tired",
    start: "Apixaban 5 mg twice a day if 65 or older or any stroke risk",
    or: "Bisoprolol to slow the heart",
    refer: "Face droop, weak arm, slurred speech, chest pain: 911",
    remember: "Apixaban 2.5 mg needs 2 of 3: 80 or older, 60 kg or less, creatinine 133 or more",
    drugs: [
      ["Who needs a blood thinner", "65 or older, or heart failure, high blood pressure, diabetes or a past stroke", "The CHADS-65 rule. Under 65 with only artery disease: ASA instead"],
      ["Other choice", "Rivaroxaban 20 mg daily with food", "15 mg if CrCl is 30 to 49"],
      ["Slow the heart", "Bisoprolol 2.5 to 10 mg, or diltiazem", "No diltiazem in a weak heart"],
      ["Fix the rhythm", "Flecainide, or amiodarone in a weak heart", "Specialist. No flecainide with heart failure or artery disease"]
    ],
    check: [
      "Resting heart rate under 100",
      "Kidneys and hemoglobin at least once a year, every 6 months if older or kidneys are weak"
    ],
    tell: [
      "Never skip or run out, a stroke can follow",
      "Black stools, blood in urine, hit to the head: get help",
      "Cut back alcohol, treat sleep apnea"
    ],
    watch: [
      "Mechanical valve or bad mitral stenosis: warfarin only",
      "ASA on top usually just adds bleeding",
      "Too low a dose is a common mistake",
      "CrCl under 15 or dialysis: not advised for stroke prevention",
      "Amiodarone: thyroid, lungs, liver, and it raises warfarin"
    ],
    links: ["cps", "lexi"],
    sources: ["student-notes", "bc-af", "bc-doac"]
  },

/* ======== Muscles, joints & pain ======== */

  "Low back pain": {
    tab: "Muscles, joints & pain",
    words: "Red flags, treatment by stage",
    spot: "Sore after lifting, no red flags",
    start: "Stay active and use heat",
    or: "Ibuprofen 400 mg three times a day, short term",
    refer: "Numb groin, leg weakness, bladder or bowel change, fever, cancer",
    remember: "Most are better in 6 weeks. No bed rest, no opioids",
    drugs: [
      ["First", "Heat, walking, normal activity", "Best treatment there is"],
      ["Pill", "Ibuprofen 400 mg three times a day, or naproxen 250 to 500 mg twice a day", "With food, up to 2 weeks"],
      ["Can’t take NSAIDs", "Acetaminophen, up to 4 g a day", "Weaker"],
      ["Over 12 weeks", "Exercise, talk therapy, duloxetine", "Physio"]
    ],
    check: [
      "Back to activities in about 10 days",
      "Still bad at 6 weeks: refer"
    ],
    tell: [
      "Hurt doesn’t mean harm",
      "Take breaks from sitting",
      "No bed rest"
    ],
    watch: [
      "Tylenol No. 3 doesn’t help",
      "Muscle relaxants: drowsy, avoid over 65",
      "NSAIDs: not with bad kidneys, ulcers, heart failure, blood thinners, or from 20 weeks of pregnancy"
    ],
    links: ["cps", "lexi", "lcardp"],
    sources: ["cps", "hc-nsaid"]
  },

  "Osteoarthritis": {
    tab: "Muscles, joints & pain",
    words: "Topical and oral options",
    spot: "Worse with use, stiff under 30 minutes",
    start: "Exercise, weight loss, diclofenac gel for knee or hand",
    or: "Oral NSAID, with a PPI if stomach risk",
    refer: "Hot swollen joint, or can’t do daily things",
    remember: "Check kidneys, heart and blood pressure before an NSAID",
    drugs: [
      ["Knee or hand", "Diclofenac gel 1.16% four times a day, or 2.32% twice a day", "Safest NSAID choice"],
      ["More joints", "Naproxen 250 to 500 mg twice a day", "Heart risk: naproxen. Stomach risk: celecoxib, or add a PPI"],
      ["Can’t take NSAIDs", "Acetaminophen up to 3 to 4 g a day, or duloxetine", "Modest effect"],
      ["Flare", "Steroid injection in the joint", "Lasts weeks"]
    ],
    check: [
      "Pain and walking in 2 to 4 weeks",
      "Blood pressure and kidneys on an NSAID"
    ],
    tell: [
      "Exercise is treatment, not harm",
      "Losing even 5% of weight helps knees",
      "Cane goes in the opposite hand"
    ],
    watch: [
      "NSAID plus ACE inhibitor plus diuretic hurts kidneys",
      "Avoid NSAIDs in heart failure and with blood thinners",
      "Opioids aren’t worth it for most"
    ],
    links: ["cps", "lexi", "natmed", "lcardp"],
    sources: ["cps"]
  },

  "Rheumatoid arthritis": {
    tab: "Muscles, joints & pain",
    words: "DMARDs",
    spot: "Both hands, swollen, stiff over 1 hour in the morning",
    start: "Methotrexate once a WEEK, with folic acid",
    or: "Add hydroxychloroquine and sulfasalazine, or a biologic",
    refer: "New symptoms: see a specialist early",
    remember: "Not in pregnancy. Avoid TMP-SMX. Watch CBC and liver",
    drugs: [
      ["First", "Methotrexate 15 to 25 mg once a WEEK", "Folic acid 5 mg weekly, on another day"],
      ["Bridge", "Low-dose prednisone, short term", "While methotrexate kicks in"],
      ["Not enough", "Add hydroxychloroquine and sulfasalazine, or a biologic", "After about 3 months"]
    ],
    check: [
      "Swollen joints at 6 to 12 weeks",
      "CBC, liver and creatinine every 2 to 4 weeks for 3 months, then every 2 to 3 months"
    ],
    tell: [
      "Pick one day of the week and stick to it",
      "Limit alcohol",
      "Use birth control"
    ],
    watch: [
      "Daily methotrexate can kill",
      "Never with TMP-SMX",
      "New cough or breathlessness: stop and call",
      "Hydroxychloroquine: yearly eye exams after 5 years",
      "No live vaccines on a biologic"
    ],
    links: ["cps", "lexi"],
    sources: ["cmaj-mtx", "mtx-ca"]
  },

  "Gout": {
    tab: "Muscles, joints & pain",
    words: "Flare vs prevention",
    spot: "Sudden hot, swollen big toe, often overnight",
    start: "Colchicine 1.2 mg, then 0.6 mg an hour later",
    or: "NSAID or prednisone",
    refer: "Fever with a hot joint: could be infected",
    remember: "Allopurinol: start at 100 mg, aim for urate under 360. Keep it going in a flare",
    drugs: [
      ["Flare", "Colchicine 1.2 mg, then 0.6 mg an hour later. Then 0.6 mg once or twice a day", "Start within 24 hours"],
      ["Or", "Naproxen 500 mg twice a day, or prednisone 30 to 40 mg daily × 5 days", "Prednisone if kidneys are poor"],
      ["Prevent", "Allopurinol 100 mg daily, raise every 2 to 5 weeks", "2 or more flares a year, tophi or kidney stones. Start at 50 mg in bad kidneys"],
      ["Cover", "Colchicine 0.6 mg daily for 3 to 6 months", "When starting allopurinol"]
    ],
    check: [
      "Flare better in 24 hours",
      "Urate every 2 to 5 weeks until under 360, or under 300 with tophi"
    ],
    tell: [
      "Rest and ice the joint",
      "Less beer, liquor, red meat and shellfish",
      "Take allopurinol for life"
    ],
    watch: [
      "Rash on allopurinol: stop and get seen",
      "Clarithromycin raises colchicine to toxic levels",
      "Thiazides and low-dose ASA raise urate",
      "Test HLA-B*5801 first with Han Chinese, Thai, Korean or Black ancestry"
    ],
    links: ["cps", "lexi", "lcardp"],
    sources: ["acr-gout", "bc-pad-gout"]
  },

  "Sports injury & sprains": {
    tab: "Muscles, joints & pain",
    words: "First days, when to refer",
    spot: "Twisted joint, swelling, can still walk",
    start: "Keep it moving gently, compress it, raise it",
    or: "Acetaminophen, ibuprofen or diclofenac gel",
    refer: "Can’t take 4 steps, bone is tender, bent or numb, or severe pain",
    remember: "Gentle movement beats strict rest. Ice is just for comfort",
    drugs: [
      ["Skin", "Diclofenac gel up to 4 times a day × 7 days", "Good relief, fewer side effects than pills"],
      ["Pills", "Ibuprofen 400 mg every 8 hours (1200 mg a day at most), or acetaminophen", "A few days. Both work about as well"],
      ["Ice", "15 to 20 minutes, several times a day", "Cloth between ice and skin"]
    ],
    check: [
      "Swelling down in 2 to 3 days",
      "Walking normally in 1 to 2 weeks"
    ],
    tell: [
      "Brace or wrap for 5 to 10 days, snug, not tight",
      "Move it early",
      "Balance exercises stop repeat sprains"
    ],
    watch: [
      "No heat or massage in the first 48 hours",
      "Numb, cold or blue foot: emergency",
      "Neck injury with tingling or numbness: emergency",
      "Joint or bone still sore after 2 weeks: get it looked at",
      "Warming up prevents pulled muscles. Stretching alone doesn’t"
    ],
    links: ["medsask", "cps", "lexi"],
    sources: ["aafp-ankle", "student-notes"]
  },

  "Chronic pain": {
    tab: "Muscles, joints & pain",
    words: "Function goals",
    spot: "Over 3 months. Ask what they can’t do",
    start: "Exercise, physio, sleep, talk therapy",
    or: "Nerve pain: gabapentin, duloxetine or nortriptyline",
    refer: "Red flags, or opioids not helping",
    remember: "Aim for function, not zero pain. Start low, go slow",
    drugs: [
      ["Nerve pain", "Nortriptyline 10 mg at night, duloxetine 30 mg, or gabapentin 100 to 300 mg", "Raise slowly"],
      ["Joints or back", "Exercise, topical NSAID, short NSAID course", "Duloxetine if it stays"],
      ["Opioid", "Last resort, lowest dose, clear goal", "Try to stay at 80 mg morphine a day or less. Stop if no real help in 2 months"]
    ],
    check: [
      "One goal, such as walking 10 minutes",
      "2 to 4 weeks at a good dose before you judge"
    ],
    tell: [
      "Pain may not go to zero",
      "Sleep, mood and pain feed each other",
      "Don’t stop these suddenly"
    ],
    watch: [
      "Don’t start opioids after a past overdose or with active alcohol use disorder. Best avoided with any past substance use disorder or mental illness",
      "Nortriptyline: caution in older adults and heart disease",
      "Gabapentin plus an opioid slows breathing",
      "Cut gabapentin in kidney disease"
    ],
    links: ["cps", "lexi", "lcardp"],
    sources: ["opioid-2024"]
  },

  "Opioid conversion & tapering": {
    tab: "Muscles, joints & pain",
    words: "Equianalgesic doses",
    spot: "Add up the total daily dose first",
    start: "Oral morphine 30 mg = oxycodone 20 mg = hydromorphone 6 mg",
    or: "Switching: cut the new dose by 25 to 50%",
    refer: "Mixed with benzodiazepines, or pregnant",
    remember: "Taper 5 to 10% every 2 to 4 weeks. Laxative and naloxone",
    drugs: [
      ["To morphine", "Oxycodone × 1.5. Hydromorphone × 5. Codeine × 0.1 (the Canadian guideline uses 0.15)", "All by mouth, total daily dose"],
      ["Switch", "Convert, then cut by 25 to 50%", "They aren’t fully used to the new one"],
      ["Breakthrough", "About 10% of the daily dose, as needed", "Same drug if possible"],
      ["Taper", "5 to 10% every 2 to 4 weeks", "Never forced. Pause if pain or function is worse for over a month"]
    ],
    check: [
      "Pain, function, sleepiness in 1 to 3 days",
      "Withdrawal: sweats, cramps, restless"
    ],
    tell: [
      "Laxative every day",
      "Naloxone kit at home",
      "Tolerance drops fast, so old doses can kill"
    ],
    watch: [
      "Example: hydromorphone 12 mg a day = 60 mg morphine",
      "Methadone and fentanyl patch need a specialist or their own chart",
      "Avoid tapering in pregnancy without a specialist"
    ],
    links: ["cps", "lexi", "dsr"],
    sources: ["student-notes", "opioid-2024", "opioid-manager"]
  },

/* ======== Blood & kidney ======== */

  "Iron deficiency anemia": {
    tab: "Blood & kidney",
    words: "Elemental iron, telling anemias apart",
    spot: "Tired and pale, small red cells, ferritin under 30",
    start: "Ferrous fumarate 300 mg every other day",
    or: "Can’t absorb or tolerate it: IV iron",
    refer: "Black stools, any man, or after menopause",
    remember: "Away from calcium, antacids, tea and coffee",
    drugs: [
      ["Ferrous fumarate 300 mg", "100 mg of iron", "Cheapest per dose"],
      ["Ferrous sulfate 300 mg", "60 mg of iron", "Gentler"],
      ["Ferrous gluconate 300 mg", "35 mg of iron", "Gentlest"],
      ["Polysaccharide iron", "150 mg of iron", "Costs more"]
    ],
    check: [
      "Hemoglobin rising by 2 to 4 weeks",
      "Ferritin 3 to 6 months after hemoglobin is normal. Aim over 100"
    ],
    tell: [
      "Every other day works and upsets the stomach less",
      "Black stools are normal",
      "Keep going until ferritin is back up, usually 3 to 6 months after hemoglobin is normal"
    ],
    watch: [
      "2 hours from calcium and antacids, 4 hours from levothyroxine. Quinolones and tetracyclines: 2 hours before iron, or 4 to 6 hours after",
      "PPIs block absorption",
      "Coated or slow-release iron absorbs poorly",
      "Always find the cause"
    ],
    links: ["cps", "lexi"],
    sources: ["cps", "bc-iron"]
  },

  "B12 & folate deficiency": {
    tab: "Blood & kidney",
    words: "Macrocytic anemia",
    spot: "Large red cells. Numb or tingling points to B12",
    start: "B12 1000 mcg by mouth every day",
    or: "Nerve symptoms, pregnancy, or feeling ill from anemia: B12 by injection",
    refer: "Numbness, balance or memory change",
    remember: "Never folic acid alone, it hides low B12. Metformin lowers B12",
    drugs: [
      ["Low B12", "1000 to 2000 mcg by mouth daily", "Works even with poor absorption"],
      ["Nerve symptoms, pregnancy, or symptoms of anemia", "1000 mcg injected every other day × 2 weeks, then monthly", "Don’t wait, nerve damage can be permanent"],
      ["Low folate", "Folic acid 1 to 5 mg daily", "Check B12 first"]
    ],
    check: [
      "Hemoglobin monthly until steady",
      "Recheck B12 after 2 months, not before",
      "Nerves can take 6 months"
    ],
    tell: [
      "May be for life",
      "Vegan? Take B12 every day"
    ],
    watch: [
      "Folic acid alone fixes the blood but can make the nerves worse",
      "Causes: metformin, long PPI use, stomach surgery, alcohol",
      "Phenytoin, methotrexate and TMP-SMX lower folate"
    ],
    links: ["cps", "lexi", "natmed"],
    sources: ["bc-b12"]
  },

  "CKD anemia": {
    tab: "Blood & kidney",
    words: "Iron and ESAs",
    spot: "Kidney disease with low hemoglobin",
    start: "Check and fix iron first",
    or: "Hemoglobin 90 to 100: epoetin or darbepoetin",
    refer: "New clot, stroke signs, or very high blood pressure",
    remember: "Don’t push hemoglobin to normal, it raises clot risk",
    drugs: [
      ["Iron first", "Iron by mouth, or IV if on dialysis", "Check ferritin and saturation"],
      ["Then", "Epoetin once a week, or darbepoetin every 2 weeks", "More often on hemodialysis"],
      ["Target", "Hemoglobin 95 to 115", "Start when it falls to 90 to 100. Don’t start above 100"]
    ],
    check: [
      "Hemoglobin every 4 to 6 weeks",
      "Blood pressure every visit"
    ],
    tell: [
      "Keep it in the fridge, don’t shake",
      "Rotate the spots",
      "Headache or vision change: call"
    ],
    watch: [
      "Too high raises stroke and clot risk",
      "Not working? Low iron, infection or bleeding",
      "Don’t start with uncontrolled blood pressure"
    ],
    links: ["cps", "lexi"],
    sources: ["kdigo-anemia", "student-notes"]
  },

  "Venous thromboembolism": {
    tab: "Blood & kidney",
    words: "DVT and PE",
    spot: "One swollen sore calf, or sudden breathlessness",
    start: "Apixaban 10 mg twice a day × 7 days, then 5 mg twice a day",
    or: "Rivaroxaban 15 mg twice a day × 21 days, then 20 mg daily with food",
    refer: "Suspected leg clot: seen the same day. Chest pain, breathless, or coughing blood: 911",
    remember: "At least 3 months. Pregnant: dalteparin or enoxaparin",
    drugs: [
      ["Most people", "Apixaban 10 mg twice a day × 7 days, then 5 mg twice a day", "No injections needed"],
      ["Or", "Rivaroxaban 15 mg twice a day × 21 days, then 20 mg daily", "Must be with food"],
      ["Pregnant", "Dalteparin or enoxaparin", "No pills"],
      ["Mechanical valve or antiphospholipid", "Warfarin", "Overlap injections at least 5 days, and until INR is 2 or more for 24 hours"]
    ],
    check: [
      "Leg pain and swelling over days to weeks",
      "CBC and kidneys at the start, then kidneys every 6 to 12 months"
    ],
    tell: [
      "Don’t miss doses, protection wears off in a day",
      "Walking is fine",
      "Soft toothbrush, carry a card"
    ],
    watch: [
      "3 months if there was a clear cause, longer if not",
      "No NSAIDs or ASA unless told to",
      "Rifampin, carbamazepine and phenytoin make these pills fail"
    ],
    links: ["cps", "lexi"],
    sources: ["bc-vte", "bc-doac", "ecbc"]
  },

  "VTE prophylaxis": {
    tab: "Blood & kidney",
    words: "Who needs it",
    spot: "In hospital and not moving, surgery, cancer, past clot",
    start: "Enoxaparin 40 mg or dalteparin 5000 units daily",
    or: "CrCl under 30: heparin 5000 units every 8 to 12 hours",
    refer: "Bleeding now, or platelets drop by half",
    remember: "High bleeding risk: compression devices instead",
    drugs: [
      ["Medical ward", "Enoxaparin 40 mg or dalteparin 5000 units under the skin daily", "While in hospital and not moving"],
      ["General surgery", "Enoxaparin 40 mg, or dalteparin 2500 units (5000 if high risk, such as cancer) daily", "10 to 14 days"],
      ["Hip or knee replacement", "Rivaroxaban 10 mg daily, or apixaban 2.5 mg twice a day", "Hip about 35 days, knee 14 days. Start rivaroxaban 6 to 10 hours after surgery, apixaban 12 to 24"],
      ["CrCl under 30", "Heparin 5000 units every 8 to 12 hours", ""],
      ["Bleeding", "Compression devices", "Switch when it’s safe"]
    ],
    check: [
      "Platelets and hemoglobin",
      "Leg swelling, breathlessness"
    ],
    tell: [
      "Walk as soon as you can",
      "Bruises at the injection site are common"
    ],
    watch: [
      "Platelets down by half on days 5 to 10: think heparin reaction",
      "Already on a blood thinner? They don’t need this too",
      "Low body weight may need less"
    ],
    links: ["cps", "lexi"],
    sources: ["cps", "island-vte"]
  },

  "Warfarin & INR": {
    tab: "Blood & kidney",
    words: "Dose changes, interactions",
    spot: "Target INR 2 to 3 for most",
    start: "High with no bleeding: skip a dose or cut the weekly dose, recheck",
    or: "Low: ask about missed doses, then adjust the weekly dose",
    refer: "Any serious bleed, or a hit to the head",
    remember: "TMP-SMX, metronidazole and fluconazole raise INR. Keep greens steady",
    drugs: [
      ["A bit off, once", "1.5 to 2, or up to 0.4 high: usually no change", "Find the cause, recheck"],
      ["Out of range", "Change the weekly dose by 10 to 20%", "Under 1.5: also a one-time extra 20% of the weekly dose"],
      ["INR 5 to 9, no bleeding", "Skip 1 to 2 doses, then restart 10 to 20% lower", "High bleeding risk: vitamin K 1 to 2 mg by mouth"],
      ["Over 9, no bleeding", "Hold, vitamin K 2 to 5 mg by mouth, recheck in 24 hours", "Restart 20% lower"],
      ["Any serious bleed", "Hold and go to hospital", ""]
    ],
    check: [
      "INR in 3 to 5 days after any new drug",
      "Every 4 weeks once steady, up to 12"
    ],
    tell: [
      "Same time every day",
      "Keep greens steady, don’t cut them",
      "Black stools or a bad headache: go in"
    ],
    watch: [
      "Raises INR: TMP-SMX, metronidazole, fluconazole, amiodarone, regular acetaminophen",
      "Lowers INR: rifampin, carbamazepine, St. John’s wort",
      "Usual target is 2 to 3. Some mechanical valves are 2.5 to 3.5",
      "Not in pregnancy"
    ],
    links: ["lexi", "cps", "natmed"],
    sources: ["bc-warfarin", "thrombosis-inr"]
  },

  "Sodium & water disorders": {
    tab: "Blood & kidney",
    words: "High and low sodium",
    spot: "Low is under 135: headache, confused, seizure",
    start: "Find the cause: dry, normal or overloaded",
    or: "Overloaded or SIADH: restrict fluids. Dry: saline",
    refer: "Seizure or very confused: emergency",
    remember: "Fix slowly: 8 to 12 a day, only 4 to 6 if high risk. Thiazides and SSRIs lower it",
    drugs: [
      ["Low and dry", "Normal saline, stop the diuretic", "Vomiting, thiazides"],
      ["Low, looks normal", "Restrict fluids to about 1 L a day", "SIADH: SSRIs, carbamazepine, lung or brain disease"],
      ["Low and swollen", "Restrict fluid and salt, furosemide", "Heart, liver or kidney failure"],
      ["Seizure or coma", "3% saline 100 mL over 10 minutes, can repeat twice", "Emergency. Aim for a rise of 4 to 6 at first"],
      ["High", "Saline first if dry, then water by mouth or D5W", "Lower by 12 a day at most"]
    ],
    check: [
      "Sodium every 4 to 6 hours when severe",
      "Then daily"
    ],
    tell: [
      "Don’t force water",
      "Headache or confusion: get checked"
    ],
    watch: [
      "Raise by 8 to 12 mmol/L a day. Too fast damages the brain. Many references stop at 8 to 10",
      "High risk, 4 to 6 a day: sodium under 105, alcohol use, low potassium, poor nutrition or liver disease",
      "Thiazides cause it far more than furosemide"
    ],
    links: ["lexi", "cps"],
    sources: ["student-notes", "sodium-reviews"]
  },

/* ======== Hormones & women's health ======== */

  "Diabetes": {
    tab: "Hormones & women's health",
    words: "Targets and drug choice",
    spot: "A1C 6.5% or higher. Target 7% or less for most",
    start: "Metformin, start low, with food",
    or: "Heart or kidney disease: add an SGLT2 inhibitor or GLP-1. Heart failure: SGLT2 inhibitor",
    refer: "Vomiting with belly pain, or very high sugars",
    remember: "Low sugar: 15 g of sugar, recheck in 15 minutes",
    drugs: [
      ["First", "Metformin 500 mg daily, raise to 1 g twice a day", "Half dose if eGFR 30 to 44, stop under 30"],
      ["Heart failure or kidney disease", "SGLT2 inhibitor, such as empagliflozin 10 mg", "Helps even if A1C is fine"],
      ["Heart disease or weight", "GLP-1, such as semaglutide weekly", "Start low, nausea fades"],
      ["Still high", "Basal insulin 10 units at bedtime", "Raise 1 unit a night until fasting is 4 to 7"]
    ],
    check: [
      "A1C every 3 months, then every 6",
      "Yearly: kidneys, urine albumin, eyes, feet"
    ],
    tell: [
      "Fasting 4 to 7, after meals 5 to 10",
      "Low sugar: 15 g, wait 15 minutes, repeat",
      "On insulin or a sulfonylurea: be above 5 before driving",
      "Check your feet daily"
    ],
    watch: [
      "Kidney disease too: ACE inhibitor or ARB, plus an SGLT2 inhibitor, a GLP-1 and finerenone",
      "Sick and not drinking: hold sulfonylurea, metformin, SGLT2, ACE inhibitor or ARB, diuretic and NSAID. Don’t stop basal insulin",
      "SGLT2: yeast infections, ketoacidosis even with normal sugars",
      "Most people 40 and over also need a statin"
    ],
    links: ["cps", "lexi"],
    sources: ["diabetes-canada", "bc-ckd"]
  },

  "Thyroid": {
    tab: "Hormones & women's health",
    words: "High and low",
    spot: "Low: tired, cold, weight up. High: racing heart, weight down",
    start: "Low: levothyroxine every morning, empty stomach",
    or: "High: methimazole",
    refer: "Chest pain. On methimazole: fever or sore throat",
    remember: "Recheck TSH in 6 to 8 weeks. 4 hours from calcium and iron",
    drugs: [
      ["Low", "Levothyroxine about 1.6 mcg/kg a day", "Over 60 or heart disease: start at 12.5 to 50 mcg"],
      ["High", "Methimazole 10 to 30 mg daily", "Propylthiouracil in the first trimester"],
      ["Racing heart", "Propranolol", "Until the thyroid settles. Not with asthma"]
    ],
    check: [
      "TSH 6 to 8 weeks after any change",
      "Then once a year"
    ],
    tell: [
      "Empty stomach, 30 to 60 minutes before breakfast",
      "4 hours from iron, calcium and antacids",
      "Stay on the same brand"
    ],
    watch: [
      "Pregnant: needs about 30% more levothyroxine, call right away",
      "Methimazole: fever or sore throat means urgent CBC",
      "Biotin can fake the lab result"
    ],
    links: ["cps", "lexi"],
    sources: ["aafp-thyroid", "ecbc"]
  },

  "Contraception": {
    tab: "Hormones & women's health",
    words: "Options and cautions",
    spot: "Ask about migraine with aura, clots, smoking, blood pressure",
    start: "Combined pill, patch or ring if no estrogen risks",
    or: "Can’t have estrogen: progestin pill, injection, implant or IUD",
    refer: "Leg swelling, chest pain, or worst headache",
    remember: "No estrogen if 35 or older and smoking, or migraine with aura",
    drugs: [
      ["Pill, patch, ring", "Start any day, back-up for 7 days", "Not with the risks below"],
      ["Progestin only", "Norethindrone at the same time daily, or drospirenone. Injection every 12 to 13 weeks", "Good if breastfeeding or no estrogen"],
      ["Set and forget", "Hormonal or copper IUD, implant", "Most effective"],
      ["Emergency", "Copper IUD up to 7 days, ulipristal or levonorgestrel up to 5 days", "Sooner is better"]
    ],
    check: [
      "Blood pressure before estrogen",
      "Follow up at 3 months"
    ],
    tell: [
      "Spotting settles in about 3 months",
      "Combined pill, one missed: take it now. In week 1, also condoms for 7 days",
      "Two or more missed: condoms for 7 days, ask about emergency contraception",
      "Norethindrone over 3 hours late: take it now, condoms for 48 hours"
    ],
    watch: [
      "No estrogen: migraine with aura, past clot, 35+ and smoking, high blood pressure, just had a baby",
      "Rifampin, carbamazepine and phenytoin make pills fail",
      "After ulipristal, wait 5 days to restart hormones",
      "Missed pills? Pick levonorgestrel over ulipristal",
      "Copper IUD works best at any weight. BMI 25 or more: ulipristal over levonorgestrel, but never refuse levonorgestrel"
    ],
    links: ["medsask", "cps", "lexi", "dsr"],
    sources: ["sogc-contra", "cpha-missed", "cmaj-ec", "student-notes"]
  },

  "Bacterial vaginosis": {
    tab: "Hormones & women's health",
    words: "Telling discharge apart",
    spot: "Thin grey discharge, fishy smell, little itch",
    start: "Metronidazole 500 mg twice a day × 7 days",
    or: "Metronidazole gel or clindamycin cream",
    refer: "Needs a prescriber, not on BC’s pharmacist list. Sooner if pregnant, fever or pelvic pain",
    remember: "Not a yeast infection. No douching",
    drugs: [
      ["Pills", "Metronidazole 500 mg twice a day × 7 days", "Take with food"],
      ["Gel", "Metronidazole 0.75% once a day × 5 days", "Less stomach upset"],
      ["Cream", "Clindamycin 2% at bedtime × 7 days", "Weakens latex condoms"]
    ],
    check: [
      "Better in 2 to 3 days",
      "Comes back often"
    ],
    tell: [
      "Finish it even if the smell goes", "Skip alcohol while on metronidazole",
      "No douching or scented washes",
      "Smoking raises the risk"
    ],
    watch: [
      "Metronidazole raises warfarin",
      "Smell plus frothy green discharge: test for trichomonas",
      "Vaginal pH is over 4.5. Yeast has a normal pH"
    ],
    links: ["bugs", "cps", "medsask"],
    sources: ["student-notes", "cmaj-bv", "sogc-vag"]
  },

  "Vulvovaginal candidiasis": {
    tab: "Hormones & women's health",
    words: "Yeast infection",
    spot: "Itch, thick white discharge, no smell",
    start: "Fluconazole 150 mg once",
    or: "Clotrimazole cream or insert",
    refer: "First time, pregnant, 4 or more a year, or a smell",
    remember: "Pregnant: cream for 7 days, no fluconazole",
    drugs: [
      ["Pill", "Fluconazole 150 mg once", "Works in 1 to 3 days"],
      ["Cream or insert", "Clotrimazole for 1, 3 or 6 days", "Same cure rate"],
      ["Pregnant", "Clotrimazole for 7 days", "No fluconazole"],
      ["4 or more a year", "Fluconazole every 3 days × 3, then weekly × 6 months", "See a prescriber"]
    ],
    check: [
      "Gone in 7 days, or refer"
    ],
    tell: [
      "Finish the cream even on your period",
      "Cotton underwear, skip scented products",
      "Partners don’t need treatment"
    ],
    watch: [
      "Creams weaken latex condoms",
      "Fluconazole raises warfarin",
      "Keeps coming back? Check for diabetes"
    ],
    links: ["cps", "medsask", "bugs", "dsr"],
    sources: ["sogc-vag", "uoft-vag"]
  },

  "Medical abortion": {
    tab: "Hormones & women's health",
    words: "Mifepristone, misoprostol",
    spot: "Up to 9 weeks on the label, 10 in guidelines",
    start: "Mifepristone 200 mg by mouth",
    or: "24 to 48 hours later: misoprostol 800 mcg in the cheeks",
    refer: "Soaking 2 pads an hour for 2 hours, fever over 6 hours, or feeling sick over 24 hours after misoprostol",
    remember: "Ibuprofen for cramps. Follow up in 1 to 2 weeks",
    drugs: [
      ["Day 1", "Mifepristone 200 mg by mouth", "Most people feel nothing"],
      ["24 to 48 hours later", "Misoprostol 800 mcg: 2 tablets in each cheek for 30 minutes, then swallow", "Bleeding starts within hours"],
      ["Pain", "Ibuprofen before the misoprostol, plus acetaminophen", "Heat helps"]
    ],
    check: [
      "Follow up at 7 to 14 days",
      "Ultrasound or blood hCG"
    ],
    tell: [
      "Heavier than a period, with clots",
      "Light bleeding can last weeks",
      "Can get pregnant again right away"
    ],
    watch: [
      "Not with an ectopic, an IUD in place, a bleeding disorder or on a blood thinner",
      "Not with long-term steroids or adrenal failure",
      "No bleeding 24 hours after misoprostol: call",
      "Any pharmacist can dispense it, and BC covers it"
    ],
    links: ["cps", "lexi"],
    sources: ["hlbc-mife", "cpha-ma", "sogc-ma"]
  },

/* ======== Safety ======== */

  "Deprescribing": {
    tab: "Safety",
    words: "What can stop",
    spot: "No reason for it, or harm beats benefit",
    start: "One drug at a time, lower slowly",
    or: "PPI: stop or step down after 4 to 8 weeks if healed",
    refer: "Withdrawal, or symptoms come back hard",
    remember: "Never stop suddenly: benzodiazepines, beta blockers, antidepressants, opioids, long-term prednisone",
    drugs: [
      ["PPI", "Halve the dose or stop, then use as needed", "After 4 to 8 weeks for simple reflux"],
      ["Sleeping pills", "Cut about 25% every 2 weeks, slower at the end", "Offer sleep therapy (CBT-I)"],
      ["Diabetes in older adults", "Stop glyburide and lower the insulin dose first", "Lows are the danger"],
      ["Antipsychotic for sleep", "Stop", "For dementia, taper after 3 months stable"]
    ],
    check: [
      "At 4 and 12 weeks",
      "Falls, sleep, symptoms"
    ],
    tell: [
      "We can always restart it",
      "After a PPI, mild heartburn for a week or two is normal"
    ],
    watch: [
      "Keep the PPI: Barrett’s, past bleeding ulcer, long-term NSAID with risk",
      "Look for a drug treating another drug’s side effect",
      "Taper slowly: benzodiazepines, beta blockers, antidepressants, opioids, long-term prednisone"
    ],
    links: ["cps", "lexi", "natmed"],
    sources: ["deprescribing"]
  },

  "Poisoning & overdose": {
    tab: "Safety",
    words: "First steps, who to call",
    spot: "What, how much, when, and anything else",
    start: "Call BC Poison Control: 1-800-567-8911",
    or: "Opioid: naloxone. Acetaminophen: acetylcysteine",
    refer: "Not breathing, seizing or unconscious: 911",
    remember: "Don’t make them vomit",
    drugs: [
      ["Opioid", "Naloxone 0.4 mg in the arm or thigh, or 4 mg in the nose. Repeat every 3 minutes", "Call 911, breathe for them: 1 breath every 5 seconds"],
      ["Acetaminophen", "Acetylcysteine", "Best within 8 hours. Level at 4 hours"],
      ["Benzodiazepine", "Support breathing", "Flumazenil is rarely used"],
      ["Swallowed recently", "Activated charcoal in hospital", "Not for alcohol, iron or lithium"]
    ],
    check: [
      "Breathing and alertness",
      "Stay with them, naloxone wears off"
    ],
    tell: [
      "Keep the bottle",
      "Poison control is free, 24 hours",
      "Lock medicines away"
    ],
    watch: [
      "Feeling fine after acetaminophen means nothing, the liver fails later",
      "No vomiting, no milk",
      "One pill can kill a toddler: sulfonylureas, calcium channel blockers, opioids"
    ],
    links: ["cps", "lexi"],
    sources: ["bccdc-naloxone"]
  },

  "QT prolongation": {
    tab: "Safety",
    words: "Risk factors and drugs",
    spot: "QTc over 500 is dangerous. Fainting is a red flag",
    start: "Call the prescriber to swap the drug causing it",
    or: "Fix low potassium and magnesium",
    refer: "Fainting or palpitations: emergency",
    remember: "Citalopram, azithromycin, ondansetron, methadone, fluconazole. Worse when stacked",
    drugs: [
      ["Drug", "Swap it with the prescriber. Never just stop methadone", "Doxycycline instead of azithromycin"],
      ["Electrolytes", "Potassium 4.5 to 5 if high risk, magnesium normal", "Vomiting, diarrhea, diuretics"],
      ["Torsades", "Magnesium 2 g IV over 15 minutes, even if the level is normal", "Emergency. CPS range is 2 to 5 g. Never amiodarone or sotalol"]
    ],
    check: [
      "ECG before and after starting",
      "Over 500, or up by 60: act"
    ],
    tell: [
      "Fainting or a racing heart: 911",
      "Tell every pharmacist"
    ],
    watch: [
      "Risks: female, older, slow heart rate, heart failure, past long QT",
      "Two QT drugs plus low potassium is the classic trap",
      "Citalopram: 20 mg a day at most from age 65"
    ],
    links: ["lexi", "cps"],
    sources: ["student-notes", "hc-citalopram"]
  }

};
