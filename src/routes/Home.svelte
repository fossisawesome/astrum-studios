<script lang="ts">
  import { reveal, scramble } from '../lib/motion';
  import { site } from '../lib/site';

  const letters = 'ASTRUM'.split('');
</script>

<section class="hero" id="top">
  <div class="wrap hero-in">
    <h1 aria-label={site.studio}>
      <span class="word" aria-hidden="true">
        {#each letters as ch, i}<span class="ch" style="--i: {i}">{ch}</span>{/each}
      </span>
      <span class="sub" aria-hidden="true">Studios</span>
    </h1>

    <div class="hero-row label">
      <span class="signal">
        <span class="dot pulse" aria-hidden="true"></span>
        <span use:scramble={{ delay: 900 }}>Signal 01 / active</span>
      </span>
      <a class="open" href="#projects">
        View projects <span class="arrow" aria-hidden="true">&rarr;</span>
      </a>
    </div>
  </div>
</section>

<section class="section" id="projects">
  <div class="wrap projects">
    <span class="label" use:reveal>Projects</span>
    <ol class="list">
      {#each site.projects as project, i}
        <li class="project" use:reveal={{ delay: 80 + i * 90 }}>
          <div class="head">
            <span class="label">{project.file} / {project.kind}</span>
            <h2 class="title">{project.title}</h2>
          </div>
          <div class="body">
            <p class="summary">{project.summary}</p>
            <a class="ulink" href={project.link.url} target="_blank" rel="noopener noreferrer">
              {project.link.label} <span class="arrow" aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </li>
      {/each}
    </ol>
  </div>
</section>

<section class="section" id="studio">
  <div class="wrap studio">
    <div class="about">
      <span class="label" use:reveal>Studio</span>
      <p class="statement" use:reveal={{ delay: 80 }}>{site.studio} is a small game modding studio.</p>
    </div>
    <dl class="team">
      {#each site.team as member, i}
        <div class="member" use:reveal={{ delay: 120 + i * 90 }}>
          <dd>{member.name}</dd>
          <dt class="label">{member.role}</dt>
        </div>
      {/each}
    </dl>
  </div>
</section>

<style>
  /* Hero */

  .hero-in {
    display: flex;
    flex-direction: column;
    gap: 56px;
    padding-block: clamp(110px, 17vw, 200px) clamp(120px, 18vw, 220px);
  }

  h1 {
    display: flex;
    flex-direction: column;
    gap: 12px;
    font-weight: 400;
  }

  .word {
    display: block;
    font-family: var(--f-dot);
    font-weight: 900;
    font-size: clamp(72px, 19vw, 280px);
    line-height: 0.84;
    letter-spacing: -0.02em;
    white-space: nowrap;
  }

  .ch {
    display: inline-block;
    animation: rise 1.4s var(--ease) calc(var(--i) * 70ms + 120ms) both;
  }

  .sub {
    padding-left: 0.5em;
    font-family: var(--f-mono);
    font-size: clamp(12px, 1.4vw, 16px);
    letter-spacing: 1.1em;
    text-transform: uppercase;
    color: var(--mut);
    animation: track 1.8s var(--ease) 0.6s both;
  }

  .hero-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px 24px;
    animation: fade 1.4s var(--ease) 0.9s both;
  }

  .signal {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .pulse {
    animation: pulse 3.2s ease-in-out infinite;
  }

  .open {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 44px;
    color: var(--fg);
  }

  .open:hover {
    color: var(--acc);
  }

  /* The wordmark recedes as the page scrolls, where scroll-driven
     animations are supported. */
  @supports (animation-timeline: scroll()) {
    @media (prefers-reduced-motion: no-preference) {
      h1 {
        animation: recede linear both;
        animation-timeline: scroll(root);
        animation-range: 0 70vh;
      }
    }
  }

  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(0.18em);
      filter: blur(10px);
    }
  }

  @keyframes track {
    from {
      opacity: 0;
      letter-spacing: 0.5em;
    }
  }

  @keyframes fade {
    from {
      opacity: 0;
    }
  }

  @keyframes pulse {
    50% {
      opacity: 0.25;
    }
  }

  @keyframes recede {
    to {
      opacity: 0;
      transform: translateY(-48px) scale(0.96);
    }
  }

  /* Projects */

  .projects {
    display: flex;
    flex-direction: column;
    gap: 48px;
    padding-block: clamp(96px, 14vw, 160px);
  }

  .list {
    margin: 0;
    padding: 0;
    list-style: none;
    border-bottom: 1px solid var(--line);
  }

  .project {
    display: flex;
    flex-wrap: wrap;
    gap: 20px 64px;
    padding-block: 40px;
    border-top: 1px solid var(--line);
  }

  .head,
  .body {
    flex: 1 1 360px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .head {
    gap: 16px;
  }

  .body {
    gap: 24px;
  }

  .title {
    font-size: clamp(32px, 4.4vw, 60px);
    line-height: 1;
    font-weight: 400;
    letter-spacing: -0.03em;
    overflow-wrap: anywhere;
  }

  .summary {
    max-width: 520px;
    color: var(--mut);
  }

  /* Studio */

  .studio {
    display: flex;
    flex-wrap: wrap;
    gap: 64px;
    padding-block: clamp(96px, 14vw, 160px);
  }

  .about {
    flex: 1 1 360px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 32px;
  }

  .statement {
    max-width: 460px;
    font-size: clamp(24px, 2.6vw, 36px);
    line-height: 1.2;
    letter-spacing: -0.02em;
  }

  .team {
    flex: 1 1 360px;
    min-width: 0;
    align-self: flex-end;
    display: flex;
    flex-direction: column;
    border-bottom: 1px solid var(--line);
  }

  .member {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 4px 16px;
    padding-block: 20px;
    border-top: 1px solid var(--line);
  }

  .member dd {
    font-size: 20px;
  }
</style>
