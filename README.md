# CODADEMO — TodoMVC

Eine vollstaendige TodoMVC-Anwendung mit **Angular 21** Frontend und **Spring Boot 3.2** Backend im Atruvia-Branding.

## Was macht die App?

Eine klassische Todo-Liste: Todos erstellen, bearbeiten (Doppelklick), abhaken, loeschen, filtern (Alle/Aktive/Erledigte) und erledigte auf einmal entfernen. Todos werden alphabetisch sortiert und bei jeder Aktion sofort in der UI aktualisiert (Optimistic Updates mit Rollback bei Fehlern).

## Techstack

| Schicht | Technologie |
|---------|-------------|
| **Frontend** | Angular 21, TypeScript strict, RxJS, Standalone Components |
| **Backend** | Spring Boot 3.2, Java 17, Maven, In-Memory-Storage |
| **Styling** | TodoMVC-CSS mit Atruvia-Farben (Navy #000064, Polar #F2FAFC, Chambray #325688) |
| **Deployment** | Single JAR — Angular-Build wird in Spring Boot eingebettet |

## Starten

```bash
# 1. Backend (Port 8080)
cd todo-backend
mvn spring-boot:run

# 2. Frontend (Port 4200, Proxy auf Backend)
cd todo-frontend
npm install
ng serve
```

Dann im Browser: **http://localhost:4200**

## Projektstruktur

```
CODADEMO/
  todo-backend/          Spring Boot REST API
  todo-frontend/         Angular SPA
  specs/                 16 Feature-Spezifikationen (framework-neutral)
  resources/             Arbeitsweise, Projekt-Doku, CSS, Screenshots
```

## API

| Methode | Endpoint | Beschreibung |
|---------|----------|--------------|
| GET | `/api/todos` | Alle Todos |
| POST | `/api/todos` | Todo erstellen |
| PUT | `/api/todos/{id}` | Todo aktualisieren |
| PUT | `/api/todos/{id}/toggle` | Status umschalten |
| PUT | `/api/todos/toggle-all` | Alle umschalten |
| DELETE | `/api/todos/{id}` | Todo loeschen |
| DELETE | `/api/todos/completed` | Erledigte loeschen |

## Production Build

```bash
cd todo-frontend && ng build --configuration production
cd ../todo-backend && mvn clean package -Pprod
java -jar target/todo-backend-1.0.0.jar
# App laeuft auf http://localhost:8080
```
