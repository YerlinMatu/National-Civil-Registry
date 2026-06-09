# Matriz de pruebas

La siguiente matriz relaciona los escenarios automatizados con el comportamiento esperado del sistema. Se incluyen pruebas de aplicación, integración con persistencia en memoria, interacción mediante mocks y validaciones HTTP/e2e.

| ID | Escenario validado | Datos de entrada | Resultado esperado | Nivel | Archivo / caso |
|----|--------------------|------------------|--------------------|-------|----------------|
| INT-01 | Registro exitoso de persona habilitada | `id=100`, `age=30`, `alive=true`, `gender=FEMALE` | Retorna `VALID` y persiste el registro | Integración con BD en memoria | `registry.spec.ts` / `registra una persona válida y confirma persistencia` |
| INT-02 | Detección de identificador duplicado | Dos registros con `id=100` | Primer registro `VALID`, segundo `DUPLICATED`; se conserva el registro inicial | Integración con BD en memoria | `registry.spec.ts` / `detecta duplicados usando persistencia real` |
| INT-03 | Rechazo por edad menor a la permitida | `age=17` | Retorna `UNDERAGE` y no guarda datos | Integración con BD en memoria | `registry.spec.ts` / `rechaza una persona menor de edad` |
| INT-04 | Rechazo por persona no activa | `alive=false` | Retorna `DEAD` y no guarda datos | Integración con BD en memoria | `registry.spec.ts` / `rechaza una persona no activa` |
| INT-05 | Rechazo de solicitud nula | `person=null` | Retorna `INVALID` | Caso de uso | `registry.spec.ts` / `retorna inválido ante persona nula` |
| INT-06 | Rechazo por ID inválido | `id=0` | Retorna `INVALID` y no guarda datos | Integración con BD en memoria | `registry.spec.ts` / `rechaza ID no válido sin persistir` |
| MOCK-01 | Repositorio informa ID existente | `existsById(7)=true` | Retorna `DUPLICATED` y no ejecuta `save()` | Unitario con mock | `registry-with-mock.spec.ts` / `evita guardar cuando el ID ya existe` |
| MOCK-02 | Registro válido con repositorio simulado | `existsById(200)=false` | Retorna `VALID` y ejecuta `save()` una vez | Unitario con mock | `registry-with-mock.spec.ts` / `guarda los datos cuando la persona es válida` |
| MOCK-03 | Error al persistir | `save()` lanza excepción | Propaga `RegistryPersistenceException` | Unitario con mock | `registry-with-mock.spec.ts` / `propaga error controlado ante fallo de persistencia` |
| HTTP-01 | Registro HTTP correcto | JSON válido por `POST /register` | HTTP `200`, cuerpo `VALID` | E2E HTTP | `registry.controller.e2e-spec.ts` / `responde VALID para solicitud HTTP válida` |
| HTTP-02 | Género inválido por HTTP | `gender=INVALIDO` | HTTP `400` y mensaje descriptivo | E2E HTTP | `registry.controller.e2e-spec.ts` / `responde 400 cuando el género no existe` |
| HTTP-03 | Falla de persistencia expuesta por HTTP | Repositorio simulado falla al guardar | HTTP `500` con mensaje de persistencia | E2E HTTP | `registry.controller.e2e-spec.ts` / `responde 500 ante fallo de persistencia` |

## Observaciones

- Los escenarios principales del caso de uso se validan con una base de datos SQLite en memoria para simular integración real sin depender de infraestructura externa.
- Los mocks se utilizan solo cuando se requiere verificar interacciones específicas o forzar errores difíciles de reproducir con persistencia real.
- Las pruebas HTTP verifican el contrato externo del servicio: código de estado, cuerpo de respuesta y manejo de excepciones.
