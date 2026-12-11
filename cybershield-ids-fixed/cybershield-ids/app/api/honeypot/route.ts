import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST() {
  const event = {
    service: 'SSH',
    sourceIp: '10.10.20.25',
    eventType: 'SIMULATED_LOGIN_ATTEMPTS',
    sessionDuration: 42,
    attackClassification: 'Credential Abuse Pattern',
    severity: 'HIGH' as const,
  };

  try {
    const session = await prisma.$transaction(async (tx) => {
      const created = await tx.honeypotSession.create({ data: event });
      await tx.log.create({
        data: {
          eventType: 'HONEYPOT',
          message: 'Controlled honeypot interaction recorded.',
          sourceIp: event.sourceIp,
          severity: event.severity,
        },
      });
      return created;
    });
    return NextResponse.json({ event: session }, { status: 201 });
  } catch (error) {
    console.error('Failed to record simulated honeypot event:', error);
    return NextResponse.json(
      { error: 'Could not record the event. Check DATABASE_URL and apply the Prisma schema.' },
      { status: 503 },
    );
  }
}
