// All editable site content lives here.

export interface TeamMember {
  name: string;
  role: string;
}

export interface Project {
  file: string;
  kind: string;
  title: string;
  summary: string;
  link: { url: string; label: string };
}

export const site = {
  studio: 'Astrum Studios',

  team: [{ name: '537', role: 'Founder' }] satisfies TeamMember[],

  projects: [
    {
      file: 'File 01',
      kind: 'Pavlov Shack mod',
      title: 'Realism',
      summary:
        'Hardcore realism for Pavlov Shack. Hits to the legs and hands slow you down, bleeding can knock you out, and flashbangs leave you blind and deaf for a moment.',
      link: { url: 'https://mod.io/g/pavlov/m/realism', label: 'mod.io' },
    },
    {
      file: 'File 02',
      kind: 'Agent documentation',
      title: 'everything-pavlov',
      summary:
        'A knowledge base for the Pavlov Modkit, written for AI agents and people alike: the Modkit workflow, the Blueprint API, Quest performance limits, custom guns and items, and servers. It also ships as a Claude Code plugin with skills and sub-agents.',
      link: { url: 'https://github.com/fossisawesome/everything-pavlov', label: 'GitHub' },
    },
    {
      file: 'File 03',
      kind: 'AI coding harness',
      title: 'routee',
      summary:
        'A clean, minimal desktop harness for AI coding. It runs coding turns through Claude Code, Codex or opencode, or its own agent loop, with a router that picks the model and effort for each prompt.',
      link: { url: 'https://github.com/fossisawesome/routee', label: 'GitHub' },
    },
  ] satisfies Project[],
};
