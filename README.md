# Sudoku + Chat (Spring Boot)

A minimal Spring Boot app that serves a static page with:
- A 9x9 Sudoku board (enter digits 1-9)
- A simple chat UI (local-only) with input and history on the right

Built with Spring Boot 3 and the Maven Wrapper.

## Requirements
- Java 17+ (JDK). On Windows, ensure JAVA_HOME points to your JDK.

## Run (Windows PowerShell)

```powershell
# From the project root
.\mvnw.cmd spring-boot:run
```
Then open http://localhost:8080/

## Build a Jar

```powershell
.\mvnw.cmd -DskipTests package
```
This produces `target/sudoku-0.0.1-SNAPSHOT.jar`.

Run it directly:
```powershell
java -jar .\target\sudoku-0.0.1-SNAPSHOT.jar
```

## Notes
- Chat is local-only (stored in browser localStorage). No backend chat service is implemented.
- Static assets are in `src/main/resources/static`.
