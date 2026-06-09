# Informe técnico — Proyecto integrador de pruebas de integración

## 1. Descripción general

El proyecto implementa un servicio REST de registro electoral llamado `Registry API`. La solución permite recibir la información de una persona, aplicar reglas de negocio y retornar un resultado de registro. El foco del trabajo está en comprobar la integración entre capas, automatizar pruebas y validar los cambios mediante un pipeline CI/CD.

## 2. Objetivo

Diseñar e implementar una estrategia de pruebas automatizadas que permita verificar el comportamiento del caso de uso principal, la integración con persistencia en memoria y el contrato HTTP expuesto por el servicio.

## 3. Alcance

El alcance incluye:

- Implementación del endpoint `POST /register`.
- Validación de reglas de negocio para registros válidos, duplicados, menores de edad, personas no activas e identificadores inválidos.
- Pruebas automatizadas con Jest y Supertest.
- Medición de cobertura de código.
- Pipeline CI/CD con GitHub Actions.
- Documentación de matriz de pruebas y defectos detectados.

## 4. Arquitectura

El código se organizó por responsabilidades:

- **Dominio:** contiene entidades, enumeraciones, constantes y excepciones.
- **Aplicación:** contiene el caso de uso y el puerto del repositorio.
- **Infraestructura:** implementa la persistencia en SQLite en memoria.
- **Entrega:** expone el controlador REST y traduce excepciones a respuestas HTTP.
- **Configuración:** registra dependencias necesarias para la ejecución del módulo.

Esta separación permite probar la lógica central sin depender directamente del framework o de una base de datos externa.

## 5. Estrategia de pruebas

Se implementaron pruebas en tres niveles:

1. **Pruebas de integración con base de datos en memoria:** validan reglas de negocio y persistencia usando SQLite.
2. **Pruebas con mocks:** aíslan el caso de uso para verificar interacciones y errores controlados.
3. **Pruebas e2e HTTP:** validan el contrato externo del endpoint `POST /register`.

La matriz completa se encuentra en `docs/matriz-pruebas.md`.

## 6. Pipeline CI/CD

El pipeline ejecuta de forma automática:

- Instalación de dependencias.
- Pruebas unitarias e integración con cobertura.
- Pruebas e2e.
- Publicación de resultados de pruebas.
- Resumen de cobertura.
- Validación con ESLint.
- Compilación del proyecto.

Este flujo permite detectar fallos antes de aceptar integraciones hacia las ramas principales.

## 7. Métricas de calidad

Se configuraron umbrales mínimos de cobertura global:

| Métrica | Umbral |
|---------|--------|
| Líneas | 80% |
| Sentencias | 80% |
| Funciones | 80% |
| Ramas | 70% |

Si estos valores no se cumplen, la verificación de pruebas falla y el cambio debe ser revisado.

## 8. Defectos gestionados

Durante la validación se identificaron dos ajustes relevantes:

- Código HTTP por defecto en peticiones `POST`, corregido con `@HttpCode(200)`.
- Manejo de género inválido, corregido con una excepción específica y filtro HTTP centralizado.

El detalle está documentado en `defectos.md`.

## 9. Conclusiones

El proyecto evidencia un flujo completo de aseguramiento de calidad para un backend NestJS. Las pruebas cubren reglas de negocio, persistencia y contrato HTTP, mientras que el pipeline CI/CD garantiza una validación automática antes de integrar cambios. La separación por capas facilita el mantenimiento y permite ampliar la solución con nuevos escenarios de prueba sin afectar la lógica existente.
