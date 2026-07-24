---
layout: home

hero:
  name: Chiku
  text: Your Licensed Kubernetes Chef
  tagline: Kubernetes is deadly if you prepare it wrong, a delicacy when done right.
  actions:
    - theme: brand
      text: Getting Started
      link: /guide/getting-started
    - theme: alt
      text: GitHub
      link: https://github.com/chiku-sh/chiku

features:
  - icon: ⚡
    title: Fast and Minimal
    details: >
      One binary, one config file, one command to deploy. No YAML sprawl,
      no operator manuals — just Procfile-compatible conventions that ship.
  - icon: 🛡️
    title: Safe by Default
    details: >
      Health checks, rolling updates, and rollback are wired in from day
      one. Break production the hard way, not the accidental way.
  - icon: 🧑‍💻
    title: CLI First
    details: >
      Every capability is a scriptable command. No web console, no
      point-and-click. What works locally works in CI the same way.
---

<div class="chiku-terminal">
  <div class="chiku-terminal__chrome">
    <span class="chiku-terminal__dot chiku-terminal__dot--red"></span>
    <span class="chiku-terminal__dot chiku-terminal__dot--yellow"></span>
    <span class="chiku-terminal__dot chiku-terminal__dot--green"></span>
    <span class="chiku-terminal__title">~/my-app — chiku</span>
  </div>

<div class="chiku-terminal__body">

```bash
# Install the CLI (macOS, Linux, WSL)
curl -sSL https://chiku.sh/install.sh | sh

# Detect your project and generate chiku.toml
chiku init
# ✓ detected: nodejs (express)
# ✓ wrote chiku.toml

# Build, push, and deploy to any Kubernetes cluster
chiku deploy
# ✓ image ghcr.io/you/my-app:a1b2c3d pushed
# ✓ rollout complete
```

</div>
</div>

## Why Chiku?

Kubernetes gives you every knob. That's the problem. Chiku hides the ninety
you never touch and surfaces the ten you always do.

<div class="chiku-why">
  <div class="chiku-why__card">
    <div class="chiku-why__num">01</div>
    <h3>No YAML you didn't write</h3>
    <p>
      Deployments, Services, Ingress, HPAs, PVCs — Chiku generates them from
      a single <code>chiku.toml</code>. Your repo stays a source tree, not a
      manifest graveyard.
    </p>
  </div>
  <div class="chiku-why__card">
    <div class="chiku-why__num">02</div>
    <h3>Procfile-compatible</h3>
    <p>
      Coming from Heroku? Drop your Procfile in and go. <code>web:</code>,
      <code>worker:</code>, and <code>release:</code> processes all map
      cleanly to Kubernetes primitives.
    </p>
  </div>
  <div class="chiku-why__card">
    <div class="chiku-why__num">03</div>
    <h3>One CRD, batteries included</h3>
    <p>
      <code>ChikuApp</code>, <code>ChikuRelease</code>, and
      <code>ChikuDatabase</code> handle rollout history, rollback, and
      stateful services without another operator to babysit.
    </p>
  </div>
</div>

## How it works

<div class="chiku-steps">
  <div class="chiku-step">
    <div class="chiku-step__badge">1</div>
    <div>
      <h4>Describe once</h4>
      <p><code>chiku init</code> inspects your repo, writes a
        <code>chiku.toml</code> with sane defaults you can override later.</p>
    </div>
  </div>
  <div class="chiku-step">
    <div class="chiku-step__badge">2</div>
    <div>
      <h4>Deploy anywhere</h4>
      <p><code>chiku deploy</code> builds with Cloud Native Buildpacks,
        pushes the image, and applies a <code>ChikuApp</code> to your cluster.</p>
    </div>
  </div>
  <div class="chiku-step">
    <div class="chiku-step__badge">3</div>
    <div>
      <h4>Operate calmly</h4>
      <p><code>chiku logs</code>, <code>chiku scale</code>,
        <code>chiku rollback</code> — the twelve commands you actually reach
        for at 3am.</p>
    </div>
  </div>
</div>

## Community

<div class="chiku-community">
  <a class="chiku-community__link" href="https://github.com/chiku-sh/chiku">
    <strong>GitHub</strong>
    <span>Star the repo, file an issue, send a PR</span>
  </a>
  <a class="chiku-community__link" href="https://github.com/chiku-sh/chiku/discussions">
    <strong>Discussions</strong>
    <span>Ask questions, share what you shipped</span>
  </a>
  <a class="chiku-community__link" href="/guide/getting-started">
    <strong>Docs</strong>
    <span>Install, deploy, and reference</span>
  </a>
</div>

<style>
/*
  Landing-page-only styles. Scoped by class names prefixed with `chiku-`
  so nothing here bleeds into the docs pages. Colors follow the same green
  accent VitePress uses via --vp-c-brand-*, so dark-mode Just Works.
*/

/* --- Layout containers ---------------------------------------------------- */

.VPHome .vp-doc {
  max-width: 960px;
  margin: 0 auto;
  padding: 0 24px 96px;
}

.VPHome .vp-doc h2 {
  font-size: 32px;
  letter-spacing: -0.02em;
  text-align: center;
  margin-top: 88px;
  margin-bottom: 8px;
  border: 0;
  padding: 0;
}

.VPHome .vp-doc h2 + p {
  text-align: center;
  color: var(--vp-c-text-2);
  max-width: 640px;
  margin: 0 auto 40px;
  font-size: 17px;
  line-height: 1.6;
}

/* --- Terminal ------------------------------------------------------------- */

.chiku-terminal {
  max-width: 780px;
  margin: 48px auto 0;
  border-radius: 12px;
  overflow: hidden;
  background: #0d1117;
  border: 1px solid #1e293b;
  box-shadow:
    0 10px 32px rgba(15, 23, 42, 0.18),
    0 2px 6px rgba(15, 23, 42, 0.08);
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

.chiku-terminal__chrome {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: linear-gradient(to bottom, #161b22, #0d1117);
  border-bottom: 1px solid #1e293b;
  position: relative;
}

.chiku-terminal__dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  display: inline-block;
}
.chiku-terminal__dot--red    { background: #ff5f57; }
.chiku-terminal__dot--yellow { background: #febc2e; }
.chiku-terminal__dot--green  { background: #28c840; }

.chiku-terminal__title {
  position: absolute;
  left: 0;
  right: 0;
  text-align: center;
  color: #8b949e;
  font-size: 12px;
  letter-spacing: 0.02em;
  pointer-events: none;
}

.chiku-terminal__body {
  background: transparent;
}

/* Kill the default VitePress code-block chrome inside the terminal so
   only our outer .chiku-terminal styling shows. */
.chiku-terminal__body div[class*='language-'] {
  background: transparent !important;
  margin: 0 !important;
  border-radius: 0 !important;
}

.chiku-terminal__body div[class*='language-'] pre {
  padding: 20px 24px 24px !important;
  background: transparent !important;
  font-size: 14px !important;
  line-height: 1.75 !important;
}

/* Add a green `$ ` prompt marker to each command line — makes the block
   read as a live terminal, not a snippet. Comments (#) get dimmed instead. */
.chiku-terminal__body div[class*='language-'] .line:not(:empty)::before {
  content: '$ ';
  color: #22c55e;
  user-select: none;
}

/* Hide copy button + language label from the terminal — the chrome above
   already tells you it's a terminal. */
.chiku-terminal__body div[class*='language-'] .copy,
.chiku-terminal__body div[class*='language-'] .lang {
  display: none !important;
}

/* --- Why Chiku? ---------------------------------------------------------- */

.chiku-why {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
  margin-top: 8px;
}

.chiku-why__card {
  padding: 28px 24px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: var(--vp-c-bg);
  transition: border-color 0.2s ease, transform 0.2s ease;
}
.dark .chiku-why__card { border-color: #1e293b; }

.chiku-why__card:hover {
  border-color: var(--vp-c-brand-2, #22c55e);
  transform: translateY(-2px);
}

.chiku-why__num {
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 13px;
  color: var(--vp-c-brand-2, #22c55e);
  letter-spacing: 0.1em;
  margin-bottom: 12px;
}

.chiku-why__card h3 {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin: 0 0 8px;
  border: 0;
  padding: 0;
}

.chiku-why__card p {
  color: var(--vp-c-text-2);
  font-size: 15px;
  line-height: 1.6;
  margin: 0;
}

.chiku-why__card code {
  background: var(--vp-c-bg-alt);
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 13px;
}

/* --- How it works -------------------------------------------------------- */

.chiku-steps {
  max-width: 720px;
  margin: 8px auto 0;
  display: grid;
  gap: 20px;
}

.chiku-step {
  display: flex;
  gap: 20px;
  align-items: flex-start;
  padding: 24px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: var(--vp-c-bg);
}
.dark .chiku-step { border-color: #1e293b; }

.chiku-step__badge {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--vp-c-brand-2, #22c55e);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 15px;
}

.chiku-step h4 {
  margin: 0 0 4px;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.chiku-step p {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 15px;
  line-height: 1.6;
}

.chiku-step code {
  background: var(--vp-c-bg-alt);
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 13px;
}

/* --- Community links ----------------------------------------------------- */

.chiku-community {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin-top: 8px;
}

.chiku-community__link {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 24px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  text-decoration: none !important;
  color: var(--vp-c-text-1);
  transition: border-color 0.2s ease, transform 0.2s ease;
}
.dark .chiku-community__link { border-color: #1e293b; }

.chiku-community__link:hover {
  border-color: var(--vp-c-brand-2, #22c55e);
  transform: translateY(-2px);
}

.chiku-community__link strong {
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.chiku-community__link span {
  font-size: 14px;
  color: var(--vp-c-text-2);
}
</style>
