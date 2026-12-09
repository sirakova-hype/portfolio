---
title: Car Accessories App Redesign
tagline: Redesigning the companion app for a family of aftermarket car accessories — one place to control lighting, buttons, a second dashboard and 25+ car features.
category: Product
status: In development
order: 5
client: Confidential
industry: Automotive accessories
year: 2026
services: [UX audit, Product strategy, UX/UI redesign, Information architecture, In-car display design, Design system]
tools: [Figma]
cover: ./cover.jpg
results:
  - { value: "6", label: Connected devices in one app }
  - { value: "25+", label: Car features redesigned }
  - { value: "20+", label: User flows designed }
  - { value: "2", label: Surfaces — phone and in-car display }
overview: The client makes plug-in accessories that add new features to electric cars — an ambient light strip, physical buttons, a control knob, stalks, a second driver display and a hub that unlocks hidden car functions. All of them are set up and controlled from one companion app. The app had grown device by device, and it showed. We started with a discovery audit of the existing product and redesigned it end to end.
challenge: Every new device had added its own screens and patterns. The home screen tried to be a status dashboard and an action hub at once, with four visual layers competing equally. Helper text, colour pickers and toggles behaved differently from screen to screen, and important states — an update, a disconnected device, a locked feature — were easy to miss.
approach: We audited every key screen and flow and wrote down what to keep, fix and rethink. The redesign is an evolution, not a reinvention. A clear home screen separates live stats from quick actions. A devices tab shows every accessory with its status. Each feature follows one pattern — a short explainer video, then the settings — and alerts, empty states and errors share one system.
outcome: A complete redesign — onboarding and account migration, home, devices, 25+ feature screens, light effects, stats, profiles, updates, payments and alerts — plus a refreshed in-car display and a new design system. It is ready for development.
gallery:
  - title: Discovery audit
    text: Before designing anything, we reviewed the live app screen by screen. Each finding was numbered, explained and marked as a fix or an idea, so the client could see where the redesign was going and why.
    columns: 2
    items:
      - { image: ./audit_home.jpg, alt: "Audit of the old home screen with numbered findings" }
      - { image: ./audit_cmd.jpg, alt: "Audit of an old feature screen with numbered findings" }
  - title: Home, before and after
    text: The old home screen (left) mixed stats, actions and device links in one list. The new one leads with speed and drive mode, separates stats from quick actions, flags updates where they matter and changes when the car is parked.
    items:
      - { image: ./home.jpg, alt: "Old home screen next to the new home screen in driving and parked mode" }
  - title: Every device in one place
    text: A new devices tab shows every accessory and its status. Each device opens to the same structure — what it does, how it looks, and its settings — with a clear colour and segment picker for the light strip.
    items:
      - { image: ./devices.jpg, alt: "Devices tab, light strip settings, colour picker and knob settings" }
  - title: One pattern for every feature
    text: Over 25 car features now share one layout. A short video explains what the feature does, then the settings follow. Grouped rows, clear signifiers and consistent helper text replace the old one-off screens.
    items:
      - { image: ./features.jpg, alt: "Ambient light effects, turn signal settings, a feature detail and a Pro feature" }
      - { image: ./unlock.jpg, alt: "Locked feature, music mode and the stalks setup" }
  - title: Make it yours
    text: Owners can choose which quick actions live on the home screen, add actions from any device and switch between driver profiles.
    items:
      - { image: ./personal.jpg, alt: "Edit home, add an action and driver profiles" }
  - title: Live data and system states
    text: Battery, temperature and power stats are grouped in tabs. Safe mode, errors and sign-in follow the same system, so the app always tells the owner what is happening and what to do next.
    items:
      - { image: ./states.jpg, alt: "Battery and power stats, safe mode alert and email code sign-in" }
  - title: The in-car display
    text: The second driver display got an evolution, not a redesign. We fixed inconsistent type, made the dial labels readable and calmed the red and green ambient background. The old screen is on the left, the new one on the right.
    items:
      - { image: ./car.jpg, alt: "Old in-car display next to the redesigned one" }
      - { image: ./car_variants.jpg, alt: "Two more directions for the in-car display" }
  - title: Design system
    text: A new style guide — colours, status colours, typography and elevation — keeps every screen consistent and makes the handoff to development simple.
    items:
      - { image: ./styleguide.jpg, alt: "Style guide with colours, gradients, greys, status colours, typography and effects" }
---
