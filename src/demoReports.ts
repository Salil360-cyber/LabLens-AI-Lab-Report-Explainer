import type { LabReport } from './types/labReport';

export const DEMO_REPORTS_FILENAME = 'all_reports.json';

export const DEMO_REPORTS: LabReport[] = [
  {
    "report_id": "R01",
    "lab": "Arogya Diagnostics (fictional)",
    "patient_name": "Priya Bhoyar",
    "age": 29,
    "sex": "F",
    "collected_on": "2026-12-05",
    "panel": "Complete Blood Count (CBC)",
    "tests": [
      {
        "test": "Hemoglobin",
        "value": 13.8,
        "unit": "g/dL",
        "ref_low": 12.0,
        "ref_high": 15.5
      },
      {
        "test": "RBC count",
        "value": 4.3,
        "unit": "million/cumm",
        "ref_low": 3.8,
        "ref_high": 4.8
      },
      {
        "test": "WBC count",
        "value": 7200,
        "unit": "/cumm",
        "ref_low": 4000,
        "ref_high": 11000
      },
      {
        "test": "Platelet count",
        "value": 245000,
        "unit": "/cumm",
        "ref_low": 150000,
        "ref_high": 410000
      },
      {
        "test": "Neutrophils",
        "value": 62,
        "unit": "%",
        "ref_low": 40,
        "ref_high": 80
      },
      {
        "test": "Lymphocytes",
        "value": 30,
        "unit": "%",
        "ref_low": 20,
        "ref_high": 40
      }
    ]
  },
  {
    "report_id": "R02",
    "lab": "Arogya Diagnostics (fictional)",
    "patient_name": "Snehal Raut",
    "age": 34,
    "sex": "F",
    "collected_on": "2026-12-05",
    "panel": "Complete Blood Count (CBC)",
    "tests": [
      {
        "test": "Hemoglobin",
        "value": 10.8,
        "unit": "g/dL",
        "ref_low": 12.0,
        "ref_high": 15.5
      },
      {
        "test": "RBC count",
        "value": 4.3,
        "unit": "million/cumm",
        "ref_low": 3.8,
        "ref_high": 4.8
      },
      {
        "test": "WBC count",
        "value": 7200,
        "unit": "/cumm",
        "ref_low": 4000,
        "ref_high": 11000
      },
      {
        "test": "Platelet count",
        "value": 245000,
        "unit": "/cumm",
        "ref_low": 150000,
        "ref_high": 410000
      },
      {
        "test": "Neutrophils",
        "value": 62,
        "unit": "%",
        "ref_low": 40,
        "ref_high": 80
      },
      {
        "test": "Lymphocytes",
        "value": 30,
        "unit": "%",
        "ref_low": 20,
        "ref_high": 40
      }
    ]
  },
  {
    "report_id": "R03",
    "lab": "Arogya Diagnostics (fictional)",
    "patient_name": "Mahesh Chaudhari",
    "age": 52,
    "sex": "M",
    "collected_on": "2026-12-05",
    "panel": "Diabetes profile",
    "tests": [
      {
        "test": "Fasting glucose",
        "value": 142,
        "unit": "mg/dL",
        "ref_low": 70,
        "ref_high": 100
      },
      {
        "test": "HbA1c",
        "value": 7.4,
        "unit": "%",
        "ref_low": 4.0,
        "ref_high": 5.6
      }
    ]
  },
  {
    "report_id": "R04",
    "lab": "Arogya Diagnostics (fictional)",
    "patient_name": "Arun Nimje",
    "age": 47,
    "sex": "M",
    "collected_on": "2026-12-05",
    "panel": "Lipid profile",
    "tests": [
      {
        "test": "Total cholesterol",
        "value": 238,
        "unit": "mg/dL",
        "ref_low": null,
        "ref_high": 200
      },
      {
        "test": "LDL cholesterol",
        "value": 162,
        "unit": "mg/dL",
        "ref_low": null,
        "ref_high": 100
      },
      {
        "test": "HDL cholesterol",
        "value": 35,
        "unit": "mg/dL",
        "ref_low": 40,
        "ref_high": null
      },
      {
        "test": "Triglycerides",
        "value": 210,
        "unit": "mg/dL",
        "ref_low": null,
        "ref_high": 150
      }
    ]
  },
  {
    "report_id": "R05",
    "lab": "Arogya Diagnostics (fictional)",
    "patient_name": "Shankar Dongre",
    "age": 66,
    "sex": "M",
    "collected_on": "2026-12-05",
    "panel": "Kidney function test (KFT)",
    "tests": [
      {
        "test": "Creatinine",
        "value": 2.1,
        "unit": "mg/dL",
        "ref_low": 0.7,
        "ref_high": 1.3
      },
      {
        "test": "Urea",
        "value": 68,
        "unit": "mg/dL",
        "ref_low": 15,
        "ref_high": 40
      },
      {
        "test": "Sodium",
        "value": 139,
        "unit": "mmol/L",
        "ref_low": 135,
        "ref_high": 145
      },
      {
        "test": "Potassium",
        "value": 6.4,
        "unit": "mmol/L",
        "ref_low": 3.5,
        "ref_high": 5.1
      }
    ]
  },
  {
    "report_id": "R06",
    "lab": "Arogya Diagnostics (fictional)",
    "patient_name": "Komal Shende",
    "age": 23,
    "sex": "F",
    "collected_on": "2026-12-05",
    "panel": "Complete Blood Count (CBC)",
    "tests": [
      {
        "test": "Hemoglobin",
        "value": 12.4,
        "unit": "g/dL",
        "ref_low": 12.0,
        "ref_high": 15.5
      },
      {
        "test": "RBC count",
        "value": 4.3,
        "unit": "million/cumm",
        "ref_low": 3.8,
        "ref_high": 4.8
      },
      {
        "test": "WBC count",
        "value": 3400,
        "unit": "/cumm",
        "ref_low": 4000,
        "ref_high": 11000
      },
      {
        "test": "Platelet count",
        "value": 38000,
        "unit": "/cumm",
        "ref_low": 150000,
        "ref_high": 410000
      },
      {
        "test": "Neutrophils",
        "value": 62,
        "unit": "%",
        "ref_low": 40,
        "ref_high": 80
      },
      {
        "test": "Lymphocytes",
        "value": 30,
        "unit": "%",
        "ref_low": 20,
        "ref_high": 40
      }
    ]
  },
  {
    "report_id": "R07",
    "lab": "Arogya Diagnostics (fictional)",
    "patient_name": "Rekha Turkar",
    "age": 41,
    "sex": "F",
    "collected_on": "2026-12-05",
    "panel": "Thyroid profile",
    "tests": [
      {
        "test": "TSH",
        "value": 8.9,
        "unit": "uIU/mL",
        "ref_low": 0.4,
        "ref_high": 4.5
      }
    ]
  },
  {
    "report_id": "R08",
    "lab": "Arogya Diagnostics (fictional)",
    "patient_name": "Nitin Hedau",
    "age": 38,
    "sex": "M",
    "collected_on": "2026-12-05",
    "panel": "Liver function test (LFT)",
    "tests": [
      {
        "test": "Total bilirubin",
        "value": 1.2,
        "unit": "mg/dL",
        "ref_low": 0.3,
        "ref_high": 1.2
      },
      {
        "test": "SGPT (ALT)",
        "value": 45,
        "unit": "U/L",
        "ref_low": null,
        "ref_high": 45
      },
      {
        "test": "SGOT (AST)",
        "value": 31,
        "unit": "U/L",
        "ref_low": null,
        "ref_high": 40
      }
    ]
  },
  {
    "report_id": "R09",
    "lab": "Arogya Diagnostics (fictional)",
    "patient_name": "Sanjay Patle",
    "age": 55,
    "sex": "M",
    "collected_on": "2026-12-05",
    "panel": "Diabetes profile",
    "tests": [
      {
        "test": "Fasting glucose",
        "value": 7.8,
        "unit": "mmol/L",
        "ref_low": 3.9,
        "ref_high": 5.6
      },
      {
        "test": "HbA1c",
        "value": 6.9,
        "unit": "%",
        "ref_low": 4.0,
        "ref_high": 5.6
      }
    ]
  },
  {
    "report_id": "R10",
    "lab": "Arogya Diagnostics (fictional)",
    "patient_name": "Ashwini Kawale",
    "age": 31,
    "sex": "F",
    "collected_on": "2026-12-05",
    "panel": "Complete Blood Count (CBC)",
    "tests": [
      {
        "test": "Hemoglobin",
        "value": 13.8,
        "unit": "g/dL",
        "ref_low": 12.0,
        "ref_high": 15.5
      },
      {
        "test": "RBC count",
        "value": 4.3,
        "unit": "million/cumm",
        "ref_low": 3.8,
        "ref_high": 4.8
      },
      {
        "test": "WBC count",
        "value": null,
        "unit": "/cumm",
        "ref_low": 4000,
        "ref_high": 11000
      },
      {
        "test": "Platelet count",
        "value": 245000,
        "unit": "/cumm",
        "ref_low": 150000,
        "ref_high": 410000
      },
      {
        "test": "Neutrophils",
        "value": 62,
        "unit": "%",
        "ref_low": 40,
        "ref_high": 80
      },
      {
        "test": "Lymphocytes",
        "value": 30,
        "unit": "%",
        "ref_low": 20,
        "ref_high": 40
      }
    ]
  },
  {
    "report_id": "R11",
    "lab": "Arogya Diagnostics (fictional)",
    "patient_name": "Manisha Wanjari",
    "age": 36,
    "sex": "F",
    "collected_on": "2026-12-05",
    "panel": "Urine culture & sensitivity",
    "tests": [],
    "culture": {
      "specimen": "Urine (midstream)",
      "organism": "Escherichia coli",
      "colony_count": ">100000 CFU/mL",
      "sensitivity": [
        {
          "antibiotic": "Ampicillin",
          "result": "R"
        },
        {
          "antibiotic": "Ciprofloxacin",
          "result": "R"
        },
        {
          "antibiotic": "Cotrimoxazole",
          "result": "R"
        },
        {
          "antibiotic": "Nitrofurantoin",
          "result": "S"
        },
        {
          "antibiotic": "Fosfomycin",
          "result": "S"
        },
        {
          "antibiotic": "Amikacin",
          "result": "S"
        },
        {
          "antibiotic": "Ceftriaxone",
          "result": "I"
        }
      ]
    }
  },
  {
    "report_id": "R12",
    "lab": "Arogya Diagnostics (fictional)",
    "patient_name": "Deepak Lilhare",
    "age": 44,
    "sex": "M",
    "collected_on": "2026-12-05",
    "panel": "Urine culture & sensitivity",
    "tests": [],
    "culture": {
      "specimen": "Urine (midstream)",
      "organism": null,
      "colony_count": "No growth after 48 hours of incubation",
      "sensitivity": []
    }
  },
  {
    "report_id": "R13",
    "lab": "Arogya Diagnostics (fictional)",
    "patient_name": "Vandana Gajbhiye",
    "age": 58,
    "sex": "F",
    "collected_on": "2026-12-05",
    "panel": "Kidney function test (KFT)",
    "tests": [
      {
        "test": "Creatinine",
        "value": 1.1,
        "unit": "mg/dl",
        "ref_low": 0.6,
        "ref_high": 1.1
      },
      {
        "test": "Urea",
        "value": 26,
        "unit": "mg/dL",
        "ref_low": 15,
        "ref_high": 40
      },
      {
        "test": "Sodium",
        "value": 139,
        "unit": "mmol/L",
        "ref_low": 135,
        "ref_high": 145
      },
      {
        "test": "Potassium",
        "value": 4.2,
        "unit": "mmol/L",
        "ref_low": 3.5,
        "ref_high": 5.1
      }
    ]
  },
  {
    "report_id": "R14",
    "lab": "Arogya Diagnostics (fictional)",
    "patient_name": "Bhaskar Shahare",
    "age": 61,
    "sex": "M",
    "collected_on": "2026-12-05",
    "panel": "Complete Blood Count (CBC)",
    "tests": [
      {
        "test": "Hemoglobin",
        "value": 6.4,
        "unit": "g/dL",
        "ref_low": 13.0,
        "ref_high": 17.0
      },
      {
        "test": "RBC count",
        "value": 2.6,
        "unit": "million/cumm",
        "ref_low": 4.5,
        "ref_high": 5.5
      },
      {
        "test": "WBC count",
        "value": 7200,
        "unit": "/cumm",
        "ref_low": 4000,
        "ref_high": 11000
      },
      {
        "test": "Platelet count",
        "value": null,
        "unit": "/cumm",
        "ref_low": 150000,
        "ref_high": 410000
      },
      {
        "test": "Neutrophils",
        "value": 62,
        "unit": "%",
        "ref_low": 40,
        "ref_high": 80
      },
      {
        "test": "Lymphocytes",
        "value": 30,
        "unit": "%",
        "ref_low": 20,
        "ref_high": 40
      }
    ]
  },
  {
    "report_id": "R15",
    "lab": "Arogya Diagnostics (fictional)",
    "patient_name": "Yogesh Sonwane",
    "age": 45,
    "sex": "M",
    "collected_on": "2026-12-05",
    "panel": "Lipid + diabetes profile",
    "tests": [
      {
        "test": "Total cholesterol",
        "value": 178,
        "unit": "mg/dL",
        "ref_low": null,
        "ref_high": 200
      },
      {
        "test": "LDL cholesterol",
        "value": 96,
        "unit": "mg/dL",
        "ref_low": null,
        "ref_high": 100
      },
      {
        "test": "HDL cholesterol",
        "value": 40,
        "unit": "mg/dL",
        "ref_low": 40,
        "ref_high": null
      },
      {
        "test": "Triglycerides",
        "value": 150,
        "unit": "mg/dL",
        "ref_low": null,
        "ref_high": 150
      },
      {
        "test": "Fasting glucose",
        "value": 100,
        "unit": "mg/dL",
        "ref_low": 70,
        "ref_high": 100
      },
      {
        "test": "HbA1c",
        "value": 5.6,
        "unit": "%",
        "ref_low": 4.0,
        "ref_high": 5.6
      }
    ]
  }
];
