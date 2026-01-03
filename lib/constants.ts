export const CONDITIONS_LIST = [
  // Cardiology (20)
  "Hypertension (HTN)", "Hyperlipidemia (HLD)", "Coronary Artery Disease (CAD)", "Congestive Heart Failure (CHF)",
  "Atrial Fibrillation (AFib)", "Valve Disease (e.g., Aortic Stenosis)", "Peripheral Arterial Disease (PAD)",
  "Deep Vein Thrombosis (DVT)", "Pulmonary Embolism (PE)", "Myocardial Infarction (MI) - Remote",
  "Angina", "Cardiomyopathy", "Pericarditis", "Endocarditis", "Ventricular Tachycardia (VT)",
  "Supraventricular Tachycardia (SVT)", "Bundle Branch Block", "Cardiac Arrest - Remote", "Syncope", "Orthostatic Hypotension",

  // Pulmonology (15)
  "Chronic Obstructive Pulmonary Disease (COPD)", "Asthma", "Pneumonia (Community Acquired)",
  "Pneumonia (Hospital Acquired)", "Pulmonary Hypertension", "Obstructive Sleep Apnea (OSA)",
  "Pleural Effusion", "Pneumothorax", "Cystic Fibrosis", "Bronchiectasis", "Acute Respiratory Distress Syndrome (ARDS)",
  "Chronic Hypoxia", "Tracheostomy", "Ventilator Dependent", "Interstitial Lung Disease",

  // Gastroenterology (15)
  "Gastroesophageal Reflux Disease (GERD)", "Gastritis", "Peptic Ulcer Disease", "Upper GI Bleed",
  "Lower GI Bleed", "Cirrhosis", "Hepatitis C", "Alcoholic Liver Disease", "Pancreatitis", "Cholecystitis",
  "Diverticulitis", "Ulcerative Colitis", "Crohn's Disease", "Irritable Bowel Syndrome (IBS)",
  "Clostridioides Difficile (C. Diff)",

  // Nephrology / Urology (10)
  "Acute Kidney Injury (AKI)", "Chronic Kidney Disease (CKD) Stage 3", "CKD Stage 4",
  "End-Stage Renal Disease (ESRD) on Dialysis", "Nephrolithiasis", "Urinary Tract Infection (UTI)",
  "Pyelonephritis", "Benign Prostatic Hyperplasia (BPH)", "Urinary Retention", "Neurogenic Bladder",

  // Endocrinology (10)
  "Diabetes Mellitus Type 1 (DM1)", "Diabetes Mellitus Type 2 (DM2)", "Diabetic Ketoacidosis (DKA)",
  "Hypothyroidism", "Hyperthyroidism", "Adrenal Insufficiency", "Cushing's Syndrome",
  "Osteoporosis", "Obesity", "Malnutrition",

  // Neurology / Psychiatry (20)
  "Ischemic Stroke - Remote", "Transient Ischemic Attack (TIA)", "Intracranial Hemorrhage - Remote",
  "Seizure Disorder", "Epilepsy", "Migraine", "Dementia (Alzheimer's Type)", "Vascular Dementia",
  "Delirium - Resolved", "Neuropathy (Diabetic)", "Parkinson's Disease", "Multiple Sclerosis",
  "Depression", "Generalized Anxiety Disorder (GAD)", "Bipolar Disorder", "Schizophrenia",
  "Alcohol Use Disorder", "Opioid Use Disorder", "Post-Traumatic Stress Disorder (PTSD)", "Insomnia",

  // Hematology / Oncology / Infectious Disease (10)
  "Anemia (Iron Deficiency)", "Anemia (Chronic Disease)", "Thrombocytopenia", "Leukemia", "Lymphoma",
  "Solid Tumor (e.g., Colon Cancer)", "Metastatic Cancer", "Sepsis - Remote", "Cellulitis", "Osteomyelitis - Remote"
].sort();


export const MEDS_LIST = [
  // CV (20)
  "Lisinopril 10mg PO Daily", "Lisinopril 20mg PO Daily", "Lisinopril 40mg PO Daily",
  "Losartan 50mg PO Daily", "Losartan 100mg PO Daily",
  "Amlodipine 5mg PO Daily", "Amlodipine 10mg PO Daily",
  "Metoprolol Tartrate 25mg PO BID", "Metoprolol Succinate 50mg PO Daily", "Carvedilol 12.5mg PO BID",
  "Furosemide 20mg PO Daily", "Furosemide 40mg IV BID", "Spironolactone 25mg PO Daily",
  "Atorvastatin 40mg PO Daily", "Atorvastatin 80mg PO Daily",
  "Aspirin 81mg PO Daily", "Clopidogrel 75mg PO Daily",
  "Apixaban 5mg PO BID", "Warfarin (Dosed per INR)", "Heparin Drip",

  // Endo (8)
  "Metformin 500mg PO BID", "Metformin 1000mg PO BID", "Glipizide 5mg PO Daily",
  "Insulin Glargine (Lantus)", "Insulin Lispro (Humalog)", "Sliding Scale Insulin",
  "Levothyroxine 50mcg PO Daily", "Levothyroxine 100mcg PO Daily",

  // GI (8)
  "Omeprazole 40mg PO Daily", "Pantoprazole 40mg PO Daily", "Famotidine 20mg PO BID",
  "Ondansetron 4mg IV PRN", "Polyethylene Glycol Daily", "Senna 8.6mg PO Nightly",
  "Docusate Sodium 100mg PO BID", "Lactulose 30ml PO TID",

  // Pain / Psych (10)
  "Acetaminophen 650mg PO Q6H", "Ibuprofen 400mg PO Q6H", "Celecoxib 200mg PO Daily",
  "Morphine 2mg IV PRN", "Hydromorphone 0.5mg IV PRN", "Gabapentin 300mg PO TID",
  "Sertraline 50mg PO Daily", "Escitalopram 10mg PO Daily", "Lorazepam 0.5mg PO PRN", "Quetiapine 25mg PO QHS",

  // Antibiotics (10)
  "Vancomycin (Pharmacy Dosing)", "Piperacillin/Tazobactam (Zosyn) 3.375g IV Q8H",
  "Cefepime 2g IV Q12H", "Ceftriaxone 1g IV Daily", "Azithromycin 500mg PO Daily",
  "Doxycycline 100mg PO BID", "Metronidazole 500mg PO TID", "Ciprofloxacin 500mg PO BID",
  "Levofloxacin 750mg PO Daily", "Linezolid 600mg PO BID",

  // Pulmonology (5)
  "Albuterol Inhaler PRN", "Ipratropium/Albuterol (DuoNeb)", "Fluticasone/Salmeterol (Advair)",
  "Prednisone 40mg PO Daily", "Oxygen 2L NC PRN",

  // Fluids (2)
  "Normal Saline (NS) @ 100ml/hr", "Lactated Ringer's (LR) @ 100ml/hr"
].sort();

// --- Lab Panels ---
export const LAB_PANELS = {
  BMP: [
    { key: 'na', label: 'Na' }, { key: 'k', label: 'K' },
    { key: 'cl', label: 'Cl' }, { key: 'co2', label: 'CO2' },
    { key: 'bun', label: 'BUN' }, { key: 'cr', label: 'Cr' },
    { key: 'glu', label: 'Glucose' },
  ],
  CMP_ADDITIONS: [ // CMP is BMP + these
    { key: 'tprot', label: 'Total Protein' }, { key: 'alb', label: 'Albumin' },
    { key: 'tbili', label: 'Total Bili' }, { key: 'alkp', label: 'Alk Phos' },
    { key: 'ast', label: 'AST' }, { key: 'alt', label: 'ALT' },
  ],
  CBC: [
    { key: 'wbc', label: 'WBC' }, { key: 'hgb', label: 'Hgb' },
    { key: 'hct', label: 'Hct' }, { key: 'plt', label: 'Plt' },
  ],
  THYROID: [
    { key: 'tsh', label: 'TSH' }, { key: 't4free', label: 'Free T4' },
  ],
  LIPID: [
    { key: 'tchol', label: 'Total Chol' }, { key: 'ldl', label: 'LDL' },
    { key: 'hdl', label: 'HDL' }, { key: 'trig', label: 'Trig' },
  ],
  IRON: [
    { key: 'iron', label: 'Iron' }, { key: 'tibc', label: 'TIBC' },
    { key: 'ferr', label: 'Ferritin' },
  ],
  DIABETES_SCREENING: [
    { key: 'a1c', label: 'HbA1c' },
  ],
  CARDIAC: [
    { key: 'trop', label: 'Troponin' }, { key: 'bnp', label: 'BNP' },
  ],
  RENAL_FUNCTION: [
    { key: 'gfr', label: 'GFR' },
  ]
};