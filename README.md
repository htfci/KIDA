# Knowledge-Integrated Document Assistant (KIDA)

*Intelligent document processing prototype that pairs uploaded files with internal and external ground truth.*

## Demo (Work in Progress)

Early proof-of-concept demo of KIDA AI. This is just a basic initial version. Actual features are currently in development.

[![Watch KIDA AI Demo](https://img.youtube.com/vi/9vrYhkFgQRE/hqdefault.jpg)](https://youtu.be/9vrYhkFgQRE)

## Overview

The idea is to extract key details from files (such as IDs, personal info, or codes like license plates) and automatically pull matching records from internal and external sources.

Authorized users can then directly apply this information to process documents faster and without errors:
- **Validate:** Check if the document details match the internal database.

- **Enrich:** Automatically fetch and fill in missing information from internal and external sources.

- **Compare:** Spot differences or similarities against existing company records.

In short, KIDA automatically brings the right company knowledge to the user, based solely on the document in front of them.

## System Architecture

**Note:** This diagram represents the target architecture. Some components are not yet implemented.

```mermaid
flowchart TD
    UI["UI<br/><i>(Angular)</i>"]
    API["Orchestrator<br/><i>(Java, Spring Boot)</i>"]
    DB[("Internal knowledge<br/><i>(PostgreSQL)</i>")]
    AI["AI Service<br/><i>(Python, Hugging Face LLMs)</i>"]
    UI -.->|"HTTP / WebSocket<br/>"| AI

    UI <-->|"HTTP / Multipart Upload"| API
    API <-->|"SQL"| DB
    API <-->|"REST (HTTP / gRPC)"| AI
```
