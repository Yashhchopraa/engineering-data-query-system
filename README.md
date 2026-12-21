# Engineering Data Query and Spatial Visualization System

[![Python](https://img.shields.io/badge/Python-3.10%2B-blue.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100%2B-009688.svg)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-19-61DAFB.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF.svg)](https://vitejs.dev/)

An end-to-end academic prototype for processing, querying, and visually exploring heterogeneous engineering component data using an **Entity-Attribute-Value (EAV)** schema transformed into a **Canonical Analytical Model**.

---

## 📌 Project Overview

Engineering systems frequently manage highly dynamic, domain-specific attributes that suit an **EAV storage pattern**. However, querying and visualizing EAV structures at scale introduces performance and data-quality challenges. 

This project bridges that gap by providing a full pipeline:
1. **Generating & Profiling** synthetic EAV engineering datasets to detect schema pollution and anomalies.
2. **Transforming** semi-structured EAV data into a structured **Canonical Model**.
3. **Exposing** performant querying endpoints through a **FastAPI** backend.
4. **Visualizing & Inspecting** components interactively via an SVG-based 2D spatial viewer in **React**.

> **Academic Disclaimer:** This independent project uses **100% synthetically generated data**. It contains no proprietary, corporate, or confidential datasets, models, or internal tooling.

---

## 🏗️ Architecture & Core Workflow

```text
┌─────────────────────────┐
│ Synthetic EAV Data Gen  │
└───────────┬─────────────┘
            │
            v
┌─────────────────────────┐
│   SQLite / EAV Storage  │
└───────────┬─────────────┘
            │
            v
┌─────────────────────────┐
│ Profiling & Quality     │ ──► (Detect Schema Pollution & Anomalies)
└───────────┬─────────────┘
            │
            v
┌─────────────────────────┐
│ Canonical Data Model    │ ──► [Component ID | Type | Discipline | Zone | Geometry | Attributes]
└───────────┬─────────────┘
            │
            v
┌─────────────────────────┐
│ Backend REST API        │ ──► FastAPI Services (Query & Intelligence/Recommendation Engine)
└───────────┬─────────────┘
            │
            v
┌─────────────────────────┐
│ Interactive React UI    │ ──► Query Builder + 2D SVG Spatial Viewer & Component Inspector
└─────────────────────────┘

```

---

## 🛠️ Tech Stack

| Layer | Technologies |
| --- | --- |
| **Backend API** | Python 3.x, FastAPI, Pydantic, Uvicorn |
| **Database & Analytics** | SQLite, Pandas, NumPy |
| **Frontend UI** | React 19, TypeScript 6, Vite 8, SVG, Lucide React |
| **Testing & Scripting** | `unittest`, FastAPI TestClient, Matplotlib, PowerShell Automation |

---

## 📂 Project Structure

```text
engineering-data-query-system/
├── backend/                  # FastAPI Application Layer
│   ├── app/
│   │   ├── models/           # Pydantic schemas & canonical models
│   │   ├── repositories/     # SQLite / EAV abstraction layer
│   │   ├── services/         # Query execution & recommendation engine
│   │   ├── storage/          # Local database storage handler
│   │   ├── engine.py         # Query execution logic
│   │   ├── main.py           # API routes & server initialization
│   │   └── profiler.py       # Data quality & schema profiling
│   └── tests/                # Unit and service-level integration tests
├── frontend/                 # React + TypeScript Frontend
│   └── src/
│       ├── components/       # UI Components (EngineeringViewer.tsx, etc.)
│       ├── App.tsx           # Main application state & layout
│       └── main.tsx          # Application entry point
├── data/                     # Data directory (benchmarks, canonical, generated)
├── results/                  # Generated figures, tables, and benchmark reports
├── scripts/                  # Data transformation, generation, and profiling tools
├── requirements.txt          # Python dependencies
├── requirements-dev.txt      # API test dependencies
├── package.json              # Node.js dependencies
└── run.ps1                   # Unified PowerShell control script

```

---

## 🚀 Quick Start Guide

The repository includes a synthetic canonical dataset, so the demo does not need an Azure account, API key, or data-generation step.

### 1. Install dependencies

Use Python 3.10 or newer and Node.js 24 LTS with npm.

```sh
git clone https://github.com/Yashhchopraa/engineering-data-query-system.git
cd engineering-data-query-system
python -m venv .venv
```

Activate the virtual environment:

- Windows PowerShell: `.\.venv\Scripts\Activate.ps1`
- macOS or Linux: `source .venv/bin/activate`

```sh
python -m pip install -r requirements.txt
npm --prefix frontend ci
```

### 2. Start the API and frontend

From the repository root, run the following in separate terminals. Activate the virtual environment in the first terminal if needed.

```sh
python -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000
```

```sh
npm --prefix frontend run dev -- --strictPort
```

- **Frontend:** http://localhost:5173
- **Interactive API docs:** http://127.0.0.1:8000/docs
- **Example query:** http://127.0.0.1:8000/api/query?discipline=Piping&component_type=Valve

If the frontend cannot connect, verify that the API is running on port 8000 and that Vite is using port 5173. On Windows, `.\run.ps1 start` is an optional shortcut after installation.

### 3. Try a 60-second demo

1. Open the **Explorer** at http://localhost:5173 and choose **Piping** under **Discipline**.
2. Enter **Valve** as the component type and click **Search Components**. The bundled dataset returns 53 matching valves and highlights them in the 2D viewer.
3. In **Results**, click **Export CSV**. The download, `engineering-query-results.csv`, contains the same 53 rows, with the component ID, type, discipline, and zone. Click any result card to inspect it in the viewer.

![Engineering Data Explorer showing 53 Piping valve matches, highlighted on the map, and the Export CSV button](docs/query-export-demo.webp)

### 4. Verify the build

```sh
python -m pip install -r requirements-dev.txt
python -m unittest backend.tests.test_api -v
npm --prefix frontend test
npm --prefix frontend run build
```

The API smoke tests cover startup, a filtered query against the bundled data, and a missing component. The frontend tests check CSV formatting, row order, and spreadsheet formula handling.

---

## ⚡ PowerShell Command Reference

The `run.ps1` script provides convenient commands to manage the system life cycle:

| Command | Action |
| --- | --- |
| `.\run.ps1 start` | Launches FastAPI backend and Vite frontend server simultaneously |
| `.\run.ps1 generate` | Triggers synthetic EAV component data generation |
| `.\run.ps1 benchmark` | Runs performance and execution time benchmarks |
| `.\run.ps1 tree` | Displays clean project directory topology |

---

## 🎯 Key Features & Capabilities

* **EAV Data Profiling:** Automatically flags missing attributes, duplicate records, non-standard unit types, and schema drift.
* **Canonical Model Transformation:** Converts EAV structures into standardized JSON/Relational structures for performant downstream analytical processing.
* **2D Spatial Viewer:** Interactive SVG canvas supporting pan, zoom, fit-to-view, full-screen, and dynamic spatial component highlighting.
* **Attribute & Discipline Filtering:** Real-time component filtering by engineering domain (e.g., Mechanical, Electrical, Structural) and specific custom parameters.
* **Backend Intelligence Layer:** Built-in recommendation service built on top of component attributes to identify matching and replacement parts (backend capability).

---

## 📈 Future Scope

* [ ] Extend recommendation engine integration directly into the React UI.
* [ ] Add 3D model visualization support (e.g., via Three.js / WebGL).
* [ ] Support Industry Foundation Classes (IFC) and CAD file format ingestion.
* [ ] Implement advanced cross-discipline multi-attribute queries.

---

## 📜 License & Acknowledgments

Distributed under the **MIT License**. Developed as an independent academic prototype exploring EAV query optimization and spatial data handling.

```

```