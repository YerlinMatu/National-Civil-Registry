# Registro y seguimiento de defectos

Este documento consolida los defectos identificados durante la construcción y validación del servicio `Registry API`. Cada hallazgo se describe con su escenario, impacto, causa y acción correctiva aplicada.

## Hallazgo 1 — Código HTTP inesperado al registrar una persona válida

| Campo | Descripción |
|-------|-------------|
| **Escenario** | Envío de una solicitud `POST /register` con datos válidos. |
| **Comportamiento esperado** | Respuesta `200 OK` con cuerpo `VALID`. |
| **Comportamiento observado** | Respuesta `201 Created` con cuerpo `VALID`. |
| **Impacto** | Las pruebas HTTP fallaban porque el contrato esperado del endpoint no coincidía con la respuesta real. |
| **Causa raíz** | NestJS responde por defecto con `201` en operaciones `POST` cuando no se define explícitamente otro código. |
| **Corrección aplicada** | Se agregó `@HttpCode(200)` en el método `register()` del controlador REST. |
| **Estado** | Cerrado. |

Evidencia del error antes del ajuste:

```text
expected 200 "OK", got 201 "Created"
```

Resultado después de la corrección:

```text
HTTP/1.1 200 OK
VALID
```

---

## Hallazgo 2 — Manejo insuficiente para valores de género no permitidos

| Campo | Descripción |
|-------|-------------|
| **Escenario** | Envío de una solicitud con `gender` diferente a los valores permitidos por el enum. |
| **Comportamiento esperado** | Respuesta `400 Bad Request` con mensaje claro para el consumidor del API. |
| **Comportamiento observado** | Error interno no controlado antes de implementar el filtro de excepciones. |
| **Impacto** | El cliente recibía una respuesta poco precisa y el servicio no exponía adecuadamente el error de validación. |
| **Causa raíz** | El parseo del enum generaba una excepción genérica sin traducción explícita a respuesta HTTP. |
| **Corrección aplicada** | Se creó `InvalidGenderException` y se centralizó el mapeo de errores en `RegistryExceptionFilter`. |
| **Estado** | Cerrado. |

Respuesta validada después del ajuste:

```text
HTTP/1.1 400 Bad Request
Género inválido: INVALIDO
```

---

## Criterio de cierre

Un defecto se considera cerrado cuando:

1. Existe una prueba automatizada que reproduce o cubre el escenario.
2. El comportamiento corregido coincide con el contrato esperado.
3. La ejecución del pipeline finaliza correctamente.
4. La evidencia queda documentada en este archivo o en el reporte de pruebas.
