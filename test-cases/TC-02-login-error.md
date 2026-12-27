# TC-02: Login negativo (credenciales inválidas y usuario bloqueado)

- **Módulo:** Autenticación / Login
- **Tipo:** Negativa / Regresión
- **Prioridad:** Alta
- **Precondiciones:** El usuario está en `https://www.saucedemo.com/`.

## Escenario A: Credenciales inválidas
1. Ingresar usuario `standard_user` y contraseña `wrong_password`.
2. Hacer clic en **Login**.
- **Resultado esperado:** Se muestra el error `Epic sadface: Username and password do not match any user in this service` y la URL sigue sin ser `/inventory.html`.

## Escenario B: Usuario bloqueado
1. Ingresar usuario `locked_out_user` y contraseña `secret_sauce`.
2. Hacer clic en **Login**.
- **Resultado esperado:** Se muestra el error `Epic sadface: Sorry, this user has been locked out.` y la URL sigue sin ser `/inventory.html`.
