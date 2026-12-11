import { PrismaClient } from '@prisma/client';
const p = new PrismaClient();
async function main() {
  const devices = [
    { hostname: 'web-01', ipAddress: '10.10.20.10', deviceType: 'Web Server', status: 'ONLINE' },
    { hostname: 'db-01', ipAddress: '10.10.20.11', deviceType: 'Database', status: 'ONLINE' },
    { hostname: 'honeypot-01', ipAddress: '10.10.20.50', deviceType: 'Honeypot', status: 'ONLINE' },
  ];
  for (const device of devices) {
    const existing = await p.device.findFirst({ where: { hostname: device.hostname } });
    if (existing) await p.device.update({ where: { id: existing.id }, data: device });
    else await p.device.create({ data: device });
  }
  console.log('CyberShield seed complete.');
}
main().catch((e) => { console.error(e); process.exitCode = 1; }).finally(() => p.$disconnect());
