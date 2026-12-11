import { isIP } from 'node:net';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { detect } from '@/lib/ids';

const allowedAttackTypes = new Set([
  'Port Scan Simulation',
  'Brute Force Simulation',
  'Suspicious HTTP Simulation',
  'DoS Pattern Simulation',
  'Malware Communication Simulation',
  'SQL Injection Pattern Simulation',
]);
const allowedProtocols = new Set(['TCP', 'UDP', 'HTTP', 'HTTPS', 'ICMP']);

function isPrivateIPv4(value: unknown): value is string {
  if (typeof value !== 'string' || isIP(value) !== 4) return false;
  const [a, b] = value.split('.').map(Number);
  return a === 10 || a === 127 || (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168);
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'A JSON object is required.' }, { status: 400 });
  }

  const input = body as Record<string, unknown>;
  if (typeof input.attackType !== 'string' || !allowedAttackTypes.has(input.attackType)) {
    return NextResponse.json({ error: 'Unsupported simulation type.' }, { status: 400 });
  }
  if (!isPrivateIPv4(input.sourceIp) || !isPrivateIPv4(input.destinationIp)) {
    return NextResponse.json({ error: 'Source and destination must be private IPv4 lab addresses.' }, { status: 400 });
  }
  if (typeof input.protocol !== 'string' || !allowedProtocols.has(input.protocol)) {
    return NextResponse.json({ error: 'Unsupported protocol.' }, { status: 400 });
  }

  const data = {
    attackType: input.attackType,
    sourceIp: input.sourceIp,
    destinationIp: input.destinationIp,
    protocol: input.protocol,
  };
  const detection = detect(data);

  try {
    const alert = await prisma.$transaction(async (tx) => {
      const createdAlert = await tx.alert.create({
        data: {
          ...data,
          severity: detection.severity,
          description: 'Controlled synthetic IDS event.',
          detectionReason: detection.reason,
          riskScore: detection.risk,
          status: 'NEW',
        },
      });

      await tx.attackEvent.create({
        data: {
          attackType: data.attackType,
          source: data.sourceIp,
          target: data.destinationIp,
          protocol: data.protocol,
          severity: detection.severity,
        },
      });
      await tx.log.create({
        data: {
          eventType: 'IDS_ALERT',
          message: detection.reason,
          sourceIp: data.sourceIp,
          severity: detection.severity,
          alertId: createdAlert.id,
        },
      });
      if (detection.severity === 'HIGH' || detection.severity === 'CRITICAL') {
        await tx.incident.create({
          data: { alertId: createdAlert.id, title: `${data.attackType} detected` },
        });
      }
      return createdAlert;
    });

    return NextResponse.json({ alert, detection }, { status: 201 });
  } catch (error) {
    console.error('Failed to persist synthetic IDS event:', error);
    return NextResponse.json(
      { error: 'Could not save the simulation. Check DATABASE_URL and apply the Prisma schema.' },
      { status: 503 },
    );
  }
}
