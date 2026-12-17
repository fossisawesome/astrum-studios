<script lang="ts">
  import { site } from './site';

  const year = new Date().getFullYear();
</script>

<footer class="section">
  <div class="wrap inner">
    <div class="row label">
      <span>&copy; {year} {site.studio}</span>
      <a href="#projects">Projects</a>
    </div>
    <p>Realism and everything-pavlov are fan-made and are not affiliated with Vankrupt Games.</p>
  </div>
</footer>

<style>
  .inner {
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding-block: 40px 48px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px 24px;
    min-height: 44px;
  }

  .row a {
    display: flex;
    align-items: center;
    min-height: 44px;
  }

  p {
    max-width: 760px;
    font-size: 12px;
    line-height: 1.6;
    color: var(--mut);
  }
</style>
