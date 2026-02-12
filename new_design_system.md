## Design System: BPMS Pro — Premium Edition

### Color Palette

| Role | Hex | Preview | Usage |
|------|-----|---------|-------|
| **Brand 500** | `#10B981` | 🟢 Emerald | Primary actions, active states |
| **Brand 400** | `#34D399` | 🟢 Light Emerald | Hover states, highlights |
| **Brand 600** | `#059669` | 🟢 Deep Emerald | Pressed states |
| **Accent 500** | `#F97316` | 🟠 Orange | Notifications, attention |
| **Violet** | `#8B5CF6` | 🟣 Violet | Secondary accent |
| **Blue** | `#3B82F6` | 🔵 Blue | Info, links |
| **Amber** | `#F59E0B` | 🟡 Amber | Warnings, progress |
| **Red** | `#EF4444` | 🔴 Red | Errors, danger |

### Neutral Palette (Surface)

| Role | Hex | Usage |
|------|-----|-------|
| Surface 50 | `#FAFBFC` | Body background |
| Surface 100 | `#F1F5F9` | Input backgrounds |
| Surface 200 | `#E2E8F0` | Borders, dividers |
| Surface 400 | `#94A3B8` | Muted text |
| Surface 500 | `#64748B` | Secondary text |
| Surface 800 | `#1E293B` | Primary text |
| Surface 900 | `#0F172A` | Sidebar / headings |
| Surface 950 | `#020617` | Sidebar gradient end |

### Typography

- **Primary Font:** Plus Jakarta Sans (`300–800`)
- **Monospace:** JetBrains Mono (`400–600`)
- **Google Fonts:** `https://fonts.google.com/share?selection.family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800|JetBrains+Mono:wght@400;500;600`

### Design Tokens

| Token | Value |
|-------|-------|
| Border Radius (Cards) | `16px` (rounded-2xl) |
| Border Radius (Buttons) | `12px` (rounded-xl) |
| Border Radius (Inputs) | `12px` (rounded-xl) |
| Shadow (Cards) | `0 1px 3px rgba(0,0,0,0.05)` |
| Sidebar Width | `260px` |
| Header Height | `64px` |
| Container Padding | `24px` |

### Key Effects

- Glassmorphism header (`backdrop-filter: blur(20px)`)
- Gradient border reveal on card hover
- Staggered fade-in animations
- Progress bar animated fill
- Pulsing live indicators (amber dot)
- Subtle card lift on hover (`translateY(-4px)`)

### Technology

- **CSS Framework:** Tailwind CSS (CDN)
- **Icons:** Font Awesome 6.5
- **Approach:** Utility-first, single-file HTML
