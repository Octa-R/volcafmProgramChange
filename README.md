# Volca FM2 Program Change

🇬🇧 **English** | 🇪🇸 **Español**

---

# 🇪🇸 Español

## Descripción

Volca FM2 Program Change es un dispositivo para Max for Live que amplía las capacidades MIDI del Korg Volca FM2.

El Volca FM2 no implementa mensajes MIDI Program Change. Este proyecto consiste en un dispositivo para Max for Live que permite utilizar los Program Changes enviados desde Ableton Live para seleccionar patches almacenados en un cartucho SysEx compatible con Yamaha DX7 (.syx) y transmitir automáticamente el patch seleccionado al edit buffer del Volca FM2 mediante SysEx, cargándolo temporalmente sin sobrescribir la memoria interna del sintetizador.

El objetivo es ofrecer un flujo de trabajo más cómodo para presentaciones en vivo, simulando el comportamiento de los Program Changes mediante la carga automática de patches.

---

## Funcionalidades actuales

* Carga de cartuchos DX7 compatibles (`.syx`)
* Parseo de los 32 patches del cartucho
* Lectura y visualización de los nombres de los patches
* Recepción de mensajes MIDI Program Change
* Asociación de cada Program Change con su patch correspondiente

Ejemplo:

| Program Change | Patch   |
| -------------: | ------- |
|              0 | PIANO 4 |
|              1 | PIANO 5 |
|              2 | E.PIANO |

---

## Hoja de ruta

* [x] Cargar cartuchos DX7
* [x] Parsear el contenido del cartucho
* [x] Leer los nombres de los patches
* [x] Procesar mensajes MIDI Program Change
* [ ] Mostrar el patch actual en la interfaz
* [ ] Construir mensajes DX7 Single Voice Dump
* [ ] Calcular el checksum Yamaha
* [ ] Enviar SysEx directamente al Volca FM2
* [ ] Soporte para múltiples bancos

---

## Funcionamiento

```text
Program Change
        │
        ▼
Dispositivo Max for Live
        │
        ▼
Buscar el patch dentro del cartucho .syx
        │
        ▼
(Construir un Single Voice Dump)
        │
        ▼
Enviar SysEx al Volca FM2
```

---

## Estado del proyecto

🚧 En desarrollo.

El parser del cartucho y la recepción de Program Changes ya funcionan correctamente. El envío de mensajes SysEx se encuentra actualmente en desarrollo.

---

## Licencia

MIT

# 🇬🇧 English

## Overview

Volca FM2 Program Change is a Max for Live device that extends the MIDI capabilities of the Korg Volca FM2.

The Volca FM2 does not implement MIDI Program Change messages. This project provides a Max for Live device that uses Program Change messages sent from Ableton Live to select patches stored in a Yamaha DX7-compatible SysEx cartridge (.syx) and automatically transmit the selected patch to the Volca FM2's edit buffer via SysEx, loading it temporarily without overwriting the synthesizer's internal memory.

The goal is to provide a more convenient workflow for live performances by emulating Program Change functionality through automatic patch loading.

---

## Current Features

* Load DX7-compatible cartridge files (`.syx`)
* Parse all 32 patches contained in the cartridge
* Read and display patch names
* Receive MIDI Program Change messages
* Match each Program Change to the corresponding patch

Example:

| Program Change | Patch   |
| -------------: | ------- |
|              0 | PIANO 4 |
|              1 | PIANO 5 |
|              2 | E.PIANO |

---

## Roadmap

* [x] Load DX7 cartridge
* [x] Parse cartridge data
* [x] Read patch names
* [x] Handle MIDI Program Changes
* [ ] Display current patch in the interface
* [ ] Build DX7 Single Voice Dump messages
* [ ] Calculate Yamaha checksum
* [ ] Send SysEx directly to the Volca FM2
* [ ] Support multiple cartridge banks

---

## How it Works

```text
Program Change
        │
        ▼
Max for Live Device
        │
        ▼
Find patch inside the loaded .syx cartridge
        │
        ▼
(Build Single Voice Dump)
        │
        ▼
Send SysEx to the Volca FM2
```

---

## Project Status

🚧 Early development.

The parser and Program Change handling are already working. SysEx transmission is currently under development.

---

## License

MIT

---

