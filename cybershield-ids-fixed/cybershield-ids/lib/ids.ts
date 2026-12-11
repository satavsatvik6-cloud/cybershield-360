export type SimInput={attackType:string;sourceIp:string;destinationIp:string;protocol:string;severity?:string};
const rules:Record<string,{reason:string;severity:'LOW'|'MEDIUM'|'HIGH'|'CRITICAL';risk:number;action:string}>= {
  'Port Scan Simulation':{reason:'Multiple synthetic connection attempts across destination ports in a short interval.',severity:'HIGH',risk:82,action:'Review the source in network logs and validate whether the activity is authorized.'},
  'Brute Force Simulation':{reason:'Repeated synthetic authentication failures from one source.',severity:'HIGH',risk:88,action:'Review authentication telemetry and apply account/IP protections if applicable.'},
  'Suspicious HTTP Simulation':{reason:'Synthetic HTTP event matched a suspicious request pattern.',severity:'MEDIUM',risk:61,action:'Inspect request metadata and application logs.'},
  'DoS Pattern Simulation':{reason:'Synthetic burst exceeded the configured request-rate threshold.',severity:'CRITICAL',risk:96,action:'Review traffic controls and service health; use rate limiting where appropriate.'},
  'Malware Communication Simulation':{reason:'Synthetic outbound event matched a demonstration command-and-control pattern.',severity:'CRITICAL',risk:94,action:'Investigate the endpoint and validate outbound network policy.'},
  'SQL Injection Pattern Simulation':{reason:'Synthetic request matched a predefined SQL-injection demonstration signature.',severity:'HIGH',risk:86,action:'Review application input validation and database query telemetry.'}
};
export function detect(input:SimInput){const r=rules[input.attackType]??{reason:'Synthetic event matched a generic IDS rule.',severity:'MEDIUM' as const,risk:50,action:'Review related telemetry.'};return {...r};}
