# National Civil Registry API — Servicio de registro electoral - Actividad U4

<img width="120" height="67" alt="image" src="https://github.com/user-attachments/assets/9ab50188-6712-4a50-ab1f-4dc684d6704a" /><br/>
Maestría en Arquitectura de Software <br/>
Hecho por: **Yerlinson Maturana Serna** <br/>

Servicio REST construido con **NestJS** y **TypeScript** para validar y registrar personas dentro de un flujo básico de registro electoral. El proyecto aplica separación por capas, pruebas automatizadas y validación continua mediante GitHub Actions.

## Propósito del proyecto

El objetivo es demostrar una estrategia de pruebas de integración sobre un servicio backend realista, verificando tanto la lógica de negocio como la exposición HTTP del endpoint principal. Además, se incluye un pipeline CI/CD que ejecuta pruebas automáticamente antes de integrar cambios al repositorio.

## Funcionalidad principal

El sistema expone el endpoint `POST /register`, recibe los datos de una persona y retorna el resultado del proceso de registro en texto plano.

| Resultado | Descripción |
|-----------|-------------|
| `VALID` | La persona cumple las reglas y queda registrada. |
| `DUPLICATED` | El identificador ya se encuentra registrado. |
| `UNDERAGE` | La persona no cumple la edad mínima requerida. |
| `DEAD` | La persona aparece como no activa para el registro. |
| `INVALID` | La solicitud no cumple condiciones mínimas de validez. |

## Tecnologías utilizadas

- **Node.js** y **TypeScript**
- **NestJS** para la capa REST y la inyección de dependencias
- **SQLite en memoria** mediante `better-sqlite3`
- **Jest** para pruebas unitarias, integración y cobertura
- **Supertest** para pruebas HTTP/e2e
- **GitHub Actions** para CI/CD
- **ESLint** para validación estática

## Organización del código

```text
src/
├── domain/           # Entidades, enums, constantes y excepciones de negocio
├── application/      # Caso de uso principal y puertos de salida
├── infrastructure/   # Implementación de persistencia en SQLite
├── delivery/         # Controlador REST y filtro de excepciones
└── config/           # Configuración de providers

test/
└── delivery/rest/    # Escenarios e2e sobre el endpoint HTTP
```

La estructura mantiene la lógica de negocio separada de los detalles técnicos. Esto facilita probar el caso de uso con repositorio real en memoria y también con mocks controlados.

## Instalación y ejecución local

```bash
npm install
npm run start:dev
```

Ejemplo de consumo:

```bash
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Ana","id":100,"age":30,"gender":"FEMALE","alive":true}'
```

Respuesta esperada:

```text
VALID
```

## Comandos disponibles

```bash
# Compilar el proyecto
npm run build

# Ejecutar pruebas unitarias e integración
npm test

# Ejecutar pruebas e2e
npm run test:e2e

# Generar reporte de cobertura
npm run test:cov

# Verificación completa local
npm run verify

# Validación de lint
npm run lint:ci
```

## Estrategia de pruebas

La solución cubre tres niveles principales:

1. **Pruebas del caso de uso con persistencia real en memoria**: validan reglas como registro exitoso, duplicado, menor de edad, persona no activa e ID inválido.
2. **Pruebas con mocks del repositorio**: aíslan la lógica de aplicación para comprobar interacciones esperadas, como evitar persistencia cuando el ID ya existe o propagar errores de guardado.
3. **Pruebas HTTP/e2e**: verifican el comportamiento del endpoint `POST /register`, incluyendo códigos de respuesta, cuerpo de la respuesta y manejo de errores.

La matriz completa se encuentra en [`docs/matriz-pruebas.md`](./docs/matriz-pruebas.md).

## Pipeline CI/CD

El workflow de GitHub Actions ejecuta automáticamente las siguientes etapas en `push` y `pull_request` hacia `main` o `master`:

1. Instalación limpia de dependencias con `npm ci`.
2. Ejecución de pruebas unitarias e integración con cobertura.
3. Ejecución de pruebas e2e.
4. Publicación de resultados de Jest.
5. Generación del resumen de cobertura.
6. Publicación del reporte HTML de cobertura como artifact.
7. Validación estática con ESLint.
8. Compilación del proyecto.

Workflow: [`.github/workflows/ci.yml`](./.github/workflows/ci.yml)
<img width="917" height="321" alt="image" src="https://github.com/user-attachments/assets/93be1304-36e0-493a-942e-a9d756b09703" />


## Control de calidad

El proyecto define umbrales mínimos de cobertura global:

| Métrica | Umbral mínimo |
|---------|---------------|
| Líneas | 80% |
| Sentencias | 80% |
| Funciones | 80% |
| Ramas | 70% |

Estos umbrales permiten que el pipeline actúe como restricción de integración: si las pruebas o la cobertura fallan, el cambio no debe aprobarse para merge.

## Evidencias y documentación

| Archivo | Contenido |
|---------|-----------|
| [`docs/matriz-pruebas.md`](./docs/matriz-pruebas.md) | Casos de prueba, entradas, resultados esperados y nivel de prueba. |
| [`defectos.md`](./defectos.md) | Registro de defectos encontrados y acciones correctivas. |
| [`informe-tecnico.md`](./informe-tecnico.md) | Resumen técnico del proyecto integrador. |
| [`integrantes.txt`](./integrantes.txt) | Integrantes del equipo. |

## Conclusión

El proyecto implementa una base funcional para validar integración continua en un backend NestJS. La combinación de pruebas de aplicación, persistencia en memoria, pruebas HTTP y pipeline automatizado permite evidenciar un flujo completo de calidad antes de integrar cambios al código principal.
