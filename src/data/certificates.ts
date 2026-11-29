export type Certificate = {
  name: string;
  issuer: string;
  date: string;
  url: string;
};

export const certificates: Certificate[] = [
  {
    name: 'AI Coding with OpenCode',
    issuer: 'Boot.dev',
    date: 'Nov 2026',
    url: 'https://www.boot.dev/certificates/4049b137-b453-48c5-8a33-c349b0d579c7',
  },
  {
    name: 'The Good Parts of AWS: Cutting Through the Clutter',
    issuer: 'Educative',
    date: 'Sep 2026',
    url: 'https://www.educative.io/verify-certificate/IU6EWNGC26',
  },
  {
    name: 'MCP Fundamentals for Building AI Agents',
    issuer: 'Educative',
    date: 'Sep 2026',
    url: 'https://www.educative.io/verify-certificate/D16VRX9SZI',
  },
  {
    name: 'NCC Education Level 4 Diploma in Computing',
    issuer: 'NCC Education',
    date: 'Oct 2025',
    url: 'https://authentiqual.com/v/?AQ=9f0eea00-463b-47cd-8072-234cc44de5d7',
  },
];
