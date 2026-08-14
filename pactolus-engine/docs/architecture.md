# Pactolus Engine AI Architecture

## Overview

Pactolus Engine AI is designed for enterprise-grade credit decisions and risk monitoring for microenterprise and informal-economy segments in the Dominican Republic. The system combines structured alternative-transaction data, geospatial indicators, and modeling pipelines to generate explainable and auditable decision support.

## System Layers

1. API Layer
   - FastAPI application exposing REST endpoints for credit assessments, loan sizing, and monitoring tasks.
2. Domain Engine Layer
   - Credit scoring, spatial profiling, micro-loan sizing, and anomaly detection modules.
3. Data & Storage Layer
   - PostgreSQL with PostGIS for relational and geospatial state, Redis for queue and cache use.
4. ML & Governance Layer
   - XGBoost, LightGBM, SHAP, and explainability governance artifacts.

## Key Principles

- Explainability by default for decisioning.
- Strict schema validation with Pydantic v2.
- Async-safe service architecture with Celery-ready design patterns.
- Database and model separation for future MLOps pipeline evolution.
