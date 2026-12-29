<div align="center">

<img src=".github/readme/banner.svg" alt="David Zabala — Diseño sistemas que resisten" width="100%" />

<br />

<a href="https://davidzabalaasir-create.github.io/portfolio/"><img src="https://img.shields.io/badge/portfolio-online-d2ff52?style=for-the-badge&labelColor=08101d" alt="Portfolio online" /></a>
<a href="https://davidzabalaasir-create.github.io/portfolio/CV_David_Zabala_Maira.pdf"><img src="https://img.shields.io/badge/CV-descargar-62d9df?style=for-the-badge&labelColor=08101d" alt="Descargar CV" /></a>
<a href="https://www.linkedin.com/in/david-zabala-66b655233"><img src="https://img.shields.io/badge/LinkedIn-perfil-e7f1ee?style=for-the-badge&labelColor=08101d" alt="LinkedIn" /></a>
<a href="https://github.com/davidzabalaasir-create/portfolio/actions/workflows/deploy.yml"><img src="https://img.shields.io/github/actions/workflow/status/davidzabalaasir-create/portfolio/deploy.yml?style=for-the-badge&label=deploy&labelColor=08101d" alt="Estado del despliegue" /></a>

</div>

```console
david@asir-lab:~$ whoami
David Zabala · estudiante de ASIR · Bilbao, ES

david@asir-lab:~$ cat ~/.motd
Construyo infraestructuras claras, seguras y fáciles de mantener,
desde la red hasta la automatización.

david@asir-lab:~$ locale --idiomas
español (nativo) · inglés (B1) · euskera (B1)
```

## `01` · `traceroute ~/formación`

<img src=".github/readme/path.svg" alt="Itinerario formativo: SMR 2023–2025 y ASIR desde 2025" width="100%" />

| hop | periodo | ciclo | estado |
| :-: | :-- | :-- | :-- |
| `1` | 2023 — 2025 | **SMR** · Sistemas Microinformáticos y Redes · Mikeldi | ✅ completado |
| `2` | 2025 — hoy | **ASIR** · Administración de Sistemas Informáticos en Red | 🟢 en curso |

> 🎯 **Certificación en progreso: CCNA 200-301 (v2.0)** — preparándola con mi [Roadmap CCNA](https://davidzabalaasir-create.github.io/roadmap-ccna/) de 22 semanas y mi explorador interactivo [Protocolos de Red](https://protocolos-de-red-eight.vercel.app) (71 lecciones, paquetes decodificados byte a byte).

<details>
<summary><b>📚 Formación complementaria</b></summary>

<br />

- Hoja de cálculo Excel — 60 h, curso autorizado por Lanbide (2026)
- Informática y ofimática: Windows, Word, Excel, PowerPoint e Internet — Centro de Estudio Inatec

</details>

## `02` · `journalctl --experiencia`

```log
feb 2026 — may 2026  Técnico informático · Worten (Portugal)
  ├─ diagnóstico, reparación y mantenimiento de equipos (hardware y software)
  ├─ instalación y configuración de Windows 10/11 · restauraciones de fábrica
  ├─ BIOS/UEFI · sustitución de RAM, HDD/SSD y fuentes de alimentación
  └─ incidencias: virus, controladores, actualizaciones y recuperación de datos

mar 2022 — may 2022  Técnico de redes de datos (FCT) · Colegio Gaztelueta
  ├─ configuración y mantenimiento de la red LAN del centro
  ├─ switches, puntos de acceso WiFi y cableado estructurado Cat5e/Cat6
  ├─ incidencias de conectividad TCP/IP, direccionamiento IP y DNS
  └─ soporte técnico a usuarios y configuración de equipos
```

## `03` · `ls -la ~/proyectos`

<img src=".github/readme/projects.svg" alt="Proyectos: Nexus Monitor, Laboratorio LAN, Backup Zero y Suricata Shield" width="100%" />

<details>
<summary><b>📂 Ver detalles de cada laboratorio</b></summary>

<br />

| proyecto | área | qué resuelve | estado |
| :-- | :-- | :-- | :-- |
| **NEXUS MONITOR** | sistemas | Vigilar servicios, latencias y capacidad en una red híbrida con dashboards. | 🟢 operativo |
| **LABORATORIO LAN** | redes | Segmentar la red con VLAN, firewall perimetral y servicios aislados por rol. | 🟢 operativo |
| **BACKUP ZERO** | sistemas | Copias 3-2-1 automatizadas con snapshots, cifrado y restauraciones verificadas. | 🟠 en evolución |
| **SURICATA SHIELD** | seguridad | Detectar intrusiones analizando el tráfico y responder ante amenazas. | 🟠 en evolución |
| **[EJPTV2 CHEATSHEET](https://ejptv2-pentest-cheatsheet.vercel.app)** | seguridad | Web de estudio para la eJPTv2: comandos de pentesting por fases, buscador, filtros y checklist. | 🟢 operativo |
| **[SYSADMIN CHEATSHEET](https://davidzabalaasir-create.github.io/sysadmin-cheatsheet/)** | sistemas | Biblioteca bilingüe de 546 comandos (Linux, Windows, AD, redes, contenedores) con modo práctica y PWA. [Código](https://github.com/davidzabalaasir-create/sysadmin-cheatsheet) | 🟢 operativo |
| **[WIN11-TRIAGE](https://github.com/davidzabalaasir-create/Win11_triage)** | seguridad | Triaje defensivo de Windows 11: persistencia, procesos, red y eventos, con puntuación explicada y técnicas MITRE ATT&CK. | 🟢 operativo |
| **[BASHGAMES](https://github.com/davidzabalaasir-create/bashgames)** | sistemas | Mini juegos para aprender Linux, Git y Docker en una terminal de verdad. | 🟢 operativo |
| **[WAZUH SIEM LAB](https://github.com/davidzabalaasir-create/Wazuh---Proyect)** | seguridad | SIEM con Wazuh 4.14 para reunir los registros de Linux, Windows y red, con reglas propias y bloqueo ante fuerza bruta SSH. | 🟠 en evolución |

</details>

📘 **[Manual de laboratorios](docs/laboratorios/README.md)** — configuración paso a paso de cada proyecto y las capturas que documentan el resultado.

## `04` · `nmap --topology ~/laboratorio-lan`

<img src=".github/readme/network.svg" alt="Topología del laboratorio: WAN, firewall pfSense, sensor Suricata y VLAN de administración, servidores y usuarios" width="100%" />

<sub>Esquema del laboratorio de red: el tráfico entra por pfSense, Suricata lo inspecciona y cada VLAN queda aislada según su rol.</sub>

## `05` · `apt list --installed`

<table>
  <tr>
    <td valign="top" width="20%">

**`~/sistemas`**

<img src="https://img.shields.io/badge/Linux-08101d?style=flat-square&logo=linux&logoColor=d2ff52" alt="Linux" />
<img src="https://img.shields.io/badge/Windows%20Server-08101d?style=flat-square&logo=windows&logoColor=62d9df" alt="Windows Server" />
<img src="https://img.shields.io/badge/Docker-08101d?style=flat-square&logo=docker&logoColor=62d9df" alt="Docker" />
<img src="https://img.shields.io/badge/VirtualBox-08101d?style=flat-square&logo=virtualbox&logoColor=62d9df" alt="VirtualBox" />

</td>
    <td valign="top" width="20%">

**`~/soporte & hardware`**

<img src="https://img.shields.io/badge/Windows%2010%2F11-08101d?style=flat-square&logo=windows&logoColor=d2ff52" alt="Windows 10/11" />
<img src="https://img.shields.io/badge/BIOS%20%2F%20UEFI-08101d?style=flat-square&logo=intel&logoColor=62d9df" alt="BIOS / UEFI" />
<img src="https://img.shields.io/badge/Hardware-08101d?style=flat-square&logo=amd&logoColor=62d9df" alt="Montaje y reparación de hardware" />
<img src="https://img.shields.io/badge/Helpdesk-08101d?style=flat-square&logo=zendesk&logoColor=62d9df" alt="Helpdesk" />

</td>
    <td valign="top" width="20%">

**`~/redes & seguridad`**

<img src="https://img.shields.io/badge/TCP%2FIP-08101d?style=flat-square&logo=cisco&logoColor=d2ff52" alt="TCP/IP" />
<img src="https://img.shields.io/badge/DNS%20%2F%20DHCP-08101d?style=flat-square&logo=cloudflare&logoColor=62d9df" alt="DNS / DHCP" />
<img src="https://img.shields.io/badge/pfSense-08101d?style=flat-square&logo=pfsense&logoColor=62d9df" alt="pfSense" />
<img src="https://img.shields.io/badge/VLAN-08101d?style=flat-square&logo=ubiquiti&logoColor=62d9df" alt="VLAN" />
<img src="https://img.shields.io/badge/Suricata-08101d?style=flat-square&logo=suricata&logoColor=ff6b6b" alt="Suricata" />

</td>
    <td valign="top" width="20%">

**`~/automatización`**

<img src="https://img.shields.io/badge/Bash-08101d?style=flat-square&logo=gnubash&logoColor=d2ff52" alt="Bash" />
<img src="https://img.shields.io/badge/Python-08101d?style=flat-square&logo=python&logoColor=62d9df" alt="Python" />
<img src="https://img.shields.io/badge/SQL-08101d?style=flat-square&logo=mysql&logoColor=62d9df" alt="SQL" />
<img src="https://img.shields.io/badge/Git-08101d?style=flat-square&logo=git&logoColor=62d9df" alt="Git" />

</td>
    <td valign="top" width="20%">

**`~/desarrollo web`**

<img src="https://img.shields.io/badge/HTML-08101d?style=flat-square&logo=html5&logoColor=d2ff52" alt="HTML" />
<img src="https://img.shields.io/badge/CSS-08101d?style=flat-square&logo=css&logoColor=62d9df" alt="CSS" />
<img src="https://img.shields.io/badge/JavaScript-08101d?style=flat-square&logo=javascript&logoColor=62d9df" alt="JavaScript" />

</td>
  </tr>
</table>

## `06` · `systemctl status portfolio`

```diff
● portfolio.service - Portfolio personal (React + TypeScript + Vite)
     Loaded: loaded (src/content.ts; enabled) · idiomas: es, en
+    Active: active (running) en GitHub Pages
+    Audit:  Lighthouse — rendimiento 99 · accesibilidad 100 · buenas prácticas 100 · SEO 100
     Docs:   CV y carta de motivación descargables en la sección «documentos»
```

<details>
<summary><b>🛠️ Arrancarlo en local</b></summary>

<br />

```bash
git clone https://github.com/davidzabalaasir-create/portfolio.git
cd portfolio
npm install
npm run dev      # servidor de desarrollo
npm run build    # build de producción en dist/
```

El contenido editable (proyectos, formación, experiencia, stack, contacto) vive en `src/content.ts`, en español e inglés; los estilos en `src/styles.css`. Cada push a `main` se publica automáticamente en GitHub Pages, y Dependabot propone cada semana las actualizaciones de dependencias.

</details>

## `07` · `ssh david@contacto`

<div align="center">

**¿Buscas un técnico? Aquí estoy.** Disponible para prácticas y proyectos.

<a href="mailto:davidzamaira2003@gmail.com"><img src="https://img.shields.io/badge/davidzamaira2003@gmail.com-08101d?style=for-the-badge&logo=gmail&logoColor=d2ff52" alt="Email" /></a>
<a href="https://www.linkedin.com/in/david-zabala-66b655233"><img src="https://img.shields.io/badge/LinkedIn-08101d?style=for-the-badge&logo=linkedin&logoColor=62d9df" alt="LinkedIn" /></a>
<a href="https://github.com/davidzabalaasir-create"><img src="https://img.shields.io/badge/GitHub-08101d?style=for-the-badge&logo=github&logoColor=62d9df" alt="GitHub" /></a>

<sub><code>exit 0</code></sub>

</div>
