# ShareCar – Plataforma Descentralizada de Alquiler de Vehículos

## Descripción del Proyecto

ShareCar es una plataforma descentralizada de economía colaborativa orientada al alquiler de vehículos entre particulares. Su objetivo es permitir que los propietarios registren sus automóviles y los ofrezcan en renta, mientras que los usuarios pueden buscarlos, seleccionarlos y utilizarlos bajo un esquema transparente y sin intermediarios tradicionales.

A diferencia de las plataformas centralizadas, ShareCar utiliza tecnología blockchain para gestionar las operaciones críticas del sistema mediante contratos inteligentes. Esto garantiza que las transacciones sean verificables, seguras e inmutables, reduciendo riesgos de fraude y aumentando la confianza entre las partes involucradas.

El sistema se apoya en la red de pruebas de Stellar Testnet y emplea contratos inteligentes desarrollados con Soroban, lo que permite automatizar procesos como el registro de vehículos y la consulta de datos sin necesidad de un servidor central que controle la lógica de negocio.

---

## Características del Sistema

* Descentralización
  El sistema no depende de una entidad central para operar, ya que la lógica principal se ejecuta en la blockchain mediante contratos inteligentes.

* Transparencia
  Todas las transacciones quedan registradas públicamente y pueden ser verificadas en exploradores de blockchain.

* Seguridad
  Uso de criptografía y firmas digitales para garantizar la autenticidad de las transacciones.

* Automatización
  Los contratos inteligentes ejecutan funciones sin intervención humana, eliminando errores y reduciendo costos operativos.

* Trazabilidad
  Cada operación realizada queda registrada, permitiendo auditorías completas del sistema.

* API REST funcional
  Permite interactuar con la blockchain de forma sencilla mediante endpoints accesibles.

---

## Objetivos del Proyecto

### Objetivo General

Desarrollar una plataforma descentralizada que permita el alquiler de vehículos entre particulares utilizando tecnología blockchain para garantizar seguridad, transparencia y eliminación de intermediarios.

---

### Objetivos Específicos

* Implementar un contrato inteligente capaz de registrar y consultar vehículos en la blockchain.
* Desplegar el contrato en una red pública de pruebas para validar su funcionamiento real.
* Garantizar la seguridad de las transacciones mediante el uso de claves privadas y firmas digitales.
* Realizar pruebas de integración completas desde la API hasta la blockchain.

---

## Arquitectura del Proyecto

```id="arch1"
ShareCar/
│
├── sharecar-contrato/   → Smart Contract (Rust + Soroban)
└── sharecar-api/        → API Backend (Node.js)
```

### Smart Contract

* Lenguaje: Rust
* Función principal: gestión de datos en blockchain
* Operaciones:

  * Registro de vehículos
  * Consulta de vehículos

### API Backend

* Tecnología: Node.js con Express
* Función: intermediario entre cliente y blockchain
* Responsabilidades:

  * Envío de transacciones
  * Lectura de datos del contrato
  * Manejo de errores

---

## Instalación del Proyecto

### Clonar repositorio

```bash id="clone1"
git clone https://github.com/GerardoNR/ShareCar.git
cd ShareCar
```

---

### Compilar contrato

```bash id="build1"
cd sharecar-contrato
cargo build --target wasm32v1-none --release
```

---

### Desplegar contrato en TestNet

```bash id="deploy1"
soroban contract deploy \
--wasm target/wasm32v1-none/release/sharecar_contrato.wasm \
--source noe \
--network testnet
```

Contract ID generado:

```id="cid1"
CBRUTBC5BJRJBUREW7CAXQ4UZDU66NCFZYQRNEM4N4YWM2TIYWNZEAIY
```

---

### Configurar API

```bash id="api1"
cd ../sharecar-api
npm install
```

Archivo `.env`:

```env id="env1"
SECRET_KEY=TU_SECRET_KEY
CONTRACT_ID=CBRUTBC5BJRJBUREW7CAXQ4UZDU66NCFZYQRNEM4N4YWM2TIYWNZEAIY
```

---

### Ejecutar API

```bash id="run1"
node index.js
```

Servidor:

```id="server1"
http://localhost:3000
```

---

## Endpoints de la API

### Registrar vehículo

POST `/registrar`

```json id="post1"
{
  "nombre": "Nissan Versa"
}
```
<img width="1541" height="329" alt="image" src="https://github.com/user-attachments/assets/849601c1-fb92-4859-a309-127fe54815c7" />

Respuesta:

```json id="res1"
{
  "success": true,
  "hash": "6a62a0b89db63011abffa86863a30a0f0fb40d4c8b6889b20503c6c5ff0922bf"
}
```

---

### Obtener vehículos

GET `/autos`

Respuesta:

```json id="res2"
{
  "success": true,
  "autos": ["Nissan Versa"]
}
```
<img width="863" height="378" alt="image" src="https://github.com/user-attachments/assets/bd2b6a21-94ac-490d-aa59-fc6ca3699ecf" />

---

## Pruebas de Integración

Se realizaron pruebas completas verificando:

* Registro exitoso en blockchain
* Generación de hash de transacción
* Validación en explorador de blockchain

---

## Seguridad

* Uso de variables de entorno para proteger claves privadas
* No exposición de información sensible en el código

---

## Documentación del Código

El proyecto sigue buenas prácticas de desarrollo:

* Código modular
* Uso de asincronía (async/await)
* Manejo de errores con try/catch
* Separación de responsabilidades

---

## Conclusión

ShareCar representa una solución moderna basada en tecnologías Web3 que demuestra cómo los contratos inteligentes pueden transformar modelos tradicionales de negocio, eliminando intermediarios y fortaleciendo la confianza entre usuarios mediante sistemas descentralizados.

---
